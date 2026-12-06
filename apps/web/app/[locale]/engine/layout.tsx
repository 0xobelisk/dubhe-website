import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { localizedAlternates } from '@/i18n/metadata'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'engine' })
  const title = t('hero.title1') + ' ' + t('hero.title2')
  const description = t('hero.subtitle')
  const alternates = localizedAlternates(locale, '/engine')
  return {
    title,
    description,
    keywords: [
      'Dubhe Engine',
      'Move virtual machine',
      'smart contract execution',
      'blockchain VM',
      'Move VM optimization',
      'parallel processing',
      'high-performance blockchain',
      'Move smart contracts'
    ],
    openGraph: {
      title,
      description,
      url: alternates.canonical,
      type: 'website',
      images: [
        {
          url: '/mediakit/dubhe/png/a.png',
          width: 3821,
          height: 906,
          alt: 'Dubhe Engine - Move Virtual Machine',
        },
      ],
    },
    twitter: {
      title,
      description,
      images: ['/mediakit/dubhe/png/a.png'],
    },
    alternates,
  }
}

export default function EngineLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": "Dubhe Engine",
            "description": "Dubhe Engine provides schema-based Move development tooling, code generation and application libraries.",
            "url": "https://dubhe.obelisk.build/engine",
            "applicationCategory": "Blockchain Infrastructure",
            "operatingSystem": "Cross-platform",
            "provider": {
              "@type": "Organization",
              "name": "Dubhe Foundation"
            },
            "featureList": [
              "Move VM execution",
              "Parallel processing",
              "Gas optimization",
              "Developer tools",
              "Security auditing"
            ]
          })
        }}
      />
      <Navigation />
      <main className="pt-16">
        {children}
      </main>
      <Footer />
    </>
  )
}
