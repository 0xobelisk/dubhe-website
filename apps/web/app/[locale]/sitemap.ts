import type { MetadataRoute } from 'next'
import { localizedAlternates } from '@/i18n/metadata'
import { routing } from '@/i18n/routing'

const catalogPaths = [
  '',
  '/engine',
  '/channel',
  '/os',
  '/token',
  '/foundation',
  '/labs',
  '/grants',
  '/incubation',
  '/proposal',
  '/ambassador',
  '/moderators',
  '/events',
  '/privacy',
  '/terms',
  '/contact',
  '/wallet',
  '/media-kit',
]

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://dubhe.obelisk.build'
  const absoluteUrl = (path: string) => new URL(path, baseUrl).href

  return catalogPaths.flatMap(path => {
    const { languages } = localizedAlternates(routing.defaultLocale, path)
    const alternates = {
      languages: Object.fromEntries(
        Object.entries(languages).map(([language, href]) => [language, absoluteUrl(href)])
      ),
    }

    return routing.locales.map(locale => ({
      url: absoluteUrl(languages[locale]!),
      alternates,
    }))
  })
}
