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
  const t = await getTranslations({ locale, namespace: 'space.engine' })
  const title =
    locale === 'en'
      ? 'Dubhe Engine | Schema-Driven Move Engine'
      : `Dubhe Engine | ${t('title')} ${t('accent')}`
  const description = t('description')
  return {
    title,
    description,
    keywords: [
      'Dubhe Engine',
      'Sui Move',
      'Move code generation',
      'TypeScript SDK',
      'ECS framework',
      'Sui indexer',
      'programmable worlds',
    ],
    openGraph: {
      title,
      description,
      url: '/engine',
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
      canonical: '/engine',
    },
  }
}

export default async function EngineLayout({ children, params }: Props) {
  const { locale } = await params
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "Dubhe Engine",
            "description": "Schema-driven Move code generator, contract scaffolding, ECS libraries, and TypeScript client SDK for Sui and Obelisk.",
            "url": "https://dubhe.obelisk.build/engine",
            "applicationCategory": "DeveloperApplication",
            "operatingSystem": "Cross-platform",
            "provider": {
              "@type": "Organization",
              "name": "Obelisk Labs",
              "url": "https://obelisk.build"
            },
            "featureList": [
              "Schema-driven Move contract generation",
              "Type-safe TypeScript & React SDKs",
              "Three-tier storage & ECS world client",
              "Session keys for delegated signing",
              "GraphQL & gRPC event indexer"
            ]
          })
        }}
      />
      {isSpaceLocale(locale) ? (<SpacePage locale={locale} page="engine" />) : (<>
      <Navigation />
      <main className="pt-16">
        {children}
      </main>
      <Footer />
      </>)}
    </>
  )
}
