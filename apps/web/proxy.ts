import { NextRequest, NextResponse } from 'next/server'
import createMiddleware from 'next-intl/middleware'
import { routing } from './i18n/routing'

// Rate limiting storage (in production, use Redis or similar)
const rateLimitMap = new Map<string, { count: number; resetTime: number }>()

// Security headers configuration
const securityHeaders = {
  'X-Frame-Options': 'DENY',
  'X-Content-Type-Options': 'nosniff',
  'X-XSS-Protection': '1; mode=block',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains; preload',
  'Content-Security-Policy': `
    default-src 'self';
    script-src 'self' 'unsafe-eval' 'unsafe-inline' *.sentry.io *.vercel-insights.com;
    style-src 'self' 'unsafe-inline' fonts.googleapis.com;
    img-src 'self' data: blob: *.vercel.app *.obelisk.build;
    media-src 'self' https://cdn.prod.website-files.com;
    font-src 'self' fonts.gstatic.com;
    connect-src 'self' *.sentry.io *.vercel-insights.com vitals.vercel-insights.com;
    frame-ancestors 'none';
    form-action 'self';
    base-uri 'self';
  `.replace(/\s+/g, ' ').trim()
}

const intlProxy = createMiddleware(routing)
const unprefixedIntlProxy = createMiddleware({
  ...routing,
  localePrefix: 'as-needed',
  alternateLinks: false,
})

function hasLocalePrefix(pathname: string): boolean {
  let normalizedPathname: string
  try {
    normalizedPathname = decodeURI(pathname).toLowerCase()
  } catch {
    return false
  }

  return routing.locales.some((locale) => {
    const prefix = `/${locale.toLowerCase()}`
    return normalizedPathname === prefix || normalizedPathname.startsWith(`${prefix}/`)
  })
}

const RATE_LIMIT_WINDOW = 15 * 60 * 1000
const RATE_LIMIT_MAX_REQUESTS = 100

function getRateLimitKey(request: NextRequest): string {
  const forwarded = request.headers.get('x-forwarded-for')
  const ip = forwarded ? forwarded.split(',')[0] : request.headers.get('x-real-ip') || 'unknown'

  return `rate_limit:${ip}`
}

function checkRateLimit(key: string): { allowed: boolean; remaining: number } {
  const now = Date.now()

  for (const [storedKey, data] of rateLimitMap.entries()) {
    if (data.resetTime < now) {
      rateLimitMap.delete(storedKey)
    }
  }

  const current = rateLimitMap.get(key)

  if (!current || current.resetTime < now) {
    rateLimitMap.set(key, {
      count: 1,
      resetTime: now + RATE_LIMIT_WINDOW
    })
    return { allowed: true, remaining: RATE_LIMIT_MAX_REQUESTS - 1 }
  }

  if (current.count >= RATE_LIMIT_MAX_REQUESTS) {
    return { allowed: false, remaining: 0 }
  }

  current.count++
  return { allowed: true, remaining: RATE_LIMIT_MAX_REQUESTS - current.count }
}

export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isPreview = process.env.NEXT_CONFIG_ENV === 'preview'
  if (isPreview && (pathname === '/api/debug-env' || !['GET', 'HEAD'].includes(request.method))) {
    return new NextResponse(null, { status: 404, headers: { 'X-Robots-Tag': 'noindex, nofollow' } })
  }
  const isApiRoute = pathname.startsWith('/api/')
  const isCrawlerMetadata = pathname === '/robots.txt' || pathname === '/sitemap.xml'
  const useUnprefixedRouting =
    (request.method === 'GET' || request.method === 'HEAD') &&
    !pathname.includes('.') &&
    !hasLocalePrefix(pathname)

  const response = isApiRoute || isCrawlerMetadata
    ? NextResponse.next()
    : ((useUnprefixedRouting ? unprefixedIntlProxy : intlProxy)(request) || NextResponse.next())

  if (isPreview) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }

  Object.entries(securityHeaders).forEach(([key, value]) => {
    response.headers.set(key, value)
  })

  const isFormSubmission = request.method === 'POST' && pathname.includes('contact')

  if (isApiRoute || isFormSubmission) {
    const rateLimitKey = getRateLimitKey(request)
    const { allowed, remaining } = checkRateLimit(rateLimitKey)

    response.headers.set('X-RateLimit-Limit', RATE_LIMIT_MAX_REQUESTS.toString())
    response.headers.set('X-RateLimit-Remaining', remaining.toString())
    response.headers.set(
      'X-RateLimit-Reset',
      new Date(Date.now() + RATE_LIMIT_WINDOW).toISOString()
    )

    if (!allowed) {
      return new NextResponse(
        JSON.stringify({
          success: false,
          error: 'Too many requests. Please try again later.',
          retryAfter: Math.ceil(RATE_LIMIT_WINDOW / 1000)
        }),
        {
          status: 429,
          headers: {
            'Content-Type': 'application/json',
            'Retry-After': Math.ceil(RATE_LIMIT_WINDOW / 1000).toString(),
            ...Object.fromEntries(Object.entries(securityHeaders).map(([key, value]) => [key, value]))
          }
        }
      )
    }
  }

  if (pathname.includes('/admin') || pathname.includes('/api/internal')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow, noarchive, nosnippet')
  }

  if (isApiRoute) {
    const origin = request.headers.get('origin')
    const allowedOrigins = [
      'https://dubhe.obelisk.build',
      'https://www.dubhe.obelisk.build',
      process.env.NODE_ENV === 'development' ? 'http://localhost:3001' : '',
      process.env.NODE_ENV === 'development' ? 'http://localhost:3002' : '',
    ].filter(Boolean)

    if (origin && allowedOrigins.includes(origin)) {
      response.headers.set('Access-Control-Allow-Origin', origin)
      response.headers.set('Access-Control-Allow-Credentials', 'true')
    }

    if (request.method === 'OPTIONS') {
      response.headers.set('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
      response.headers.set('Access-Control-Allow-Headers', 'Content-Type, Authorization, X-Requested-With')
      response.headers.set('Access-Control-Max-Age', '86400')
      return new NextResponse(null, { status: 200, headers: response.headers })
    }
  }

  const sensitivePatterns = [
    /\.(env|log|bak|backup|sql|dump)$/,
    /^\.well-known\/security/,
    /package(-lock)?\.json$/,
    /tsconfig\.json$/,
    /next\.config\./
  ]

  if (sensitivePatterns.some((pattern) => pattern.test(pathname))) {
    return new NextResponse('Not Found', { status: 404 })
  }

  response.headers.set('X-DNS-Prefetch-Control', 'on')

  if (pathname.match(/\.(js|css|png|jpg|jpeg|gif|svg|ico|woff|woff2)$/)) {
    response.headers.set('Cache-Control', 'public, max-age=31536000, immutable')
  }

  return response
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon(?:-black|-white)?\\.ico$|sw-cache\\.js$|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)'
  ]
}
