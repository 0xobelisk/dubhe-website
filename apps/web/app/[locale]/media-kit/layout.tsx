import type { Metadata } from 'next'
import { SpaceShell, isSpaceLocale } from '@/components/deep-space/SpacePage'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Media Kit | Dubhe Engine & Obelisk Labs',
  description: 'Official Dubhe brand assets, logos, color palette, typography, and usage guidelines.',
  openGraph: {
    title: 'Dubhe Media Kit | Obelisk Labs',
    description: 'Official Dubhe brand assets, logos, color palette, typography, and usage guidelines.',
    url: '/media-kit',
    type: 'website',
    images: [
      {
        url: '/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Dubhe Media Kit',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dubhe Media Kit | Obelisk Labs',
    description: 'Official Dubhe brand assets, logos, color palette, typography, and usage guidelines.',
    images: ['/og-card.png'],
  },
  alternates: {
    canonical: '/media-kit',
  },
}

export default async function MediaKitLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return isSpaceLocale(locale) ? (
    <SpaceShell locale={locale} routePath="media-kit">
      {children}
    </SpaceShell>
  ) : (
    <>
      <Navigation />
      <main className="pt-16">{children}</main>
      <Footer />
    </>
  )
}
