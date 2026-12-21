import { NextResponse } from 'next/server'

export async function GET() {
  if (process.env.NODE_ENV !== 'development') {
    return NextResponse.json({ error: 'Not found' }, { status: 404 })
  }

  return NextResponse.json({
    environment: {
      NODE_ENV: process.env.NODE_ENV,
      VERCEL_ENV: process.env.VERCEL_ENV,
    },
    resend: {
      hasApiKey: !!process.env.RESEND_API_KEY,
      apiKeyValid: process.env.RESEND_API_KEY?.startsWith('re_'),
    },
    timestamp: new Date().toISOString()
  })
}
