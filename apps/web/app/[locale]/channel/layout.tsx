import { SpacePage, isSpaceLocale } from "@/components/deep-space/SpacePage"
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export async function generateMetadata({ params }: Pick<Props, 'params'>): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'space.channel' })
  const title =
    locale === 'en'
      ? 'Dubhe Channel | Ephemeral Move Execution Channel (Preview)'
      : `Dubhe Channel | ${t('title')} ${t('accent')}`
  const description = t('description')
  return {
    title,
    description,
    keywords: [
      'Dubhe Channel',
      'ephemeral Move execution',
      'Sui ephemeral rollup',
      'real-time Move rooms',
      'AI agent execution channel',
      'Obelisk Chain',
      'deterministic settlement receipts',
    ],
    openGraph: {
      title,
      description,
      url: '/channel',
      type: 'website',
      images: [
        {
          url: '/og-card.png',
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og-card.png'],
    },
    alternates: {
      canonical: '/channel',
    },
  }
}

export default async function ChannelLayout({ children, params }: Props) {
  const { locale } = await params
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "Dubhe Channel",
            "description": "Ephemeral Move execution channel (Architecture Preview) for low-latency multiplayer rooms and AI agent loops with deterministic settlement to Sui and Obelisk Chain.",
            "url": "https://dubhe.obelisk.build/channel",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "Cross-platform",
            "provider": {
              "@type": "Organization",
              "name": "Obelisk Labs",
              "url": "https://obelisk.build"
            },
            "featureList": [
              "Allowlisted Sui Move VM sandbox execution",
              "Session-key authorized low-latency room steps",
              "Deterministic state root & settlement receipts",
              "Dual settlement compatibility: Sui & Obelisk Chain"
            ]
          })
        }}
      />
      {isSpaceLocale(locale) ? (<SpacePage locale={locale} page="channel" />) : (<>
      <Navigation />
      <main className="pt-16">
        {children}
      </main>
      <Footer />
      </>)}
    </>
  )
}
