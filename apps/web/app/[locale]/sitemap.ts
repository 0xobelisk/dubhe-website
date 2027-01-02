import { MetadataRoute } from 'next'
import { routing } from '../../i18n/routing'

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dubhe.obelisk.build'
  
  // Static pages (active public deep-space routes only)
  const staticPages = [
    '',
    '/engine',
    '/channel',
    '/wallet',
    '/media-kit',
    '/privacy',
    '/terms',
    '/contact'
  ]

  const sitemap: MetadataRoute.Sitemap = staticPages.map((route) => ({
    url: `${baseUrl}${route}`,
    alternates: { languages: Object.fromEntries(routing.locales.map(locale => [locale, `${baseUrl}/${locale}${route}`])) },
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : ['/engine', '/channel', '/wallet'].includes(route) ? 0.9 : 0.7,
  }))

  return sitemap
}
