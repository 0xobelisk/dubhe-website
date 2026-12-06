import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { localizedAlternates } from '@/i18n/metadata'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'privacy' })
  const title = t('hero.title') + ' ' + t('hero.titleHighlight')
  const description = t('hero.subtitle')
  const alternates = localizedAlternates(locale, '/privacy')
  return {
    title,
    description,
    keywords: [
      'privacy policy',
      'data protection',
      'security',
      'GDPR compliance',
      'personal information',
      'blockchain privacy',
      'data security',
      'user rights'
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
          alt: 'Dubhe Privacy Policy',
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

export default function PrivacyLayout({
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
            "@type": "WebPage",
            "name": "Privacy Policy",
            "description": "Dubhe Foundation privacy policy and data protection practices",
            "url": "https://dubhe.obelisk.build/privacy",
            "isPartOf": {
              "@type": "WebSite",
              "name": "Dubhe",
              "url": "https://dubhe.obelisk.build"
            },
            "about": {
              "@type": "Thing",
              "name": "Data Privacy and Protection"
            },
            "dateModified": "2025-01-01",
            "inLanguage": "en-US"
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
