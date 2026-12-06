import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { localizedAlternates } from '@/i18n/metadata'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'contact' })
  const title = t('hero.title1') + ' ' + t('hero.title2')
  const description = t('hero.subtitle')
  const alternates = localizedAlternates(locale, '/contact')
  return {
    title,
    description,
    keywords: [
      'contact Dubhe',
      'Dubhe support',
      'business inquiries',
      'partnership',
      'technical support',
      'grant applications',
      'investor relations',
      'media inquiries'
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
          alt: 'Contact Dubhe Foundation',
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

export default function ContactLayout({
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
            "@type": "ContactPage",
            "name": "Contact Dubhe Foundation",
            "description": "Contact the Dubhe team about technical support, ecosystem programs and general inquiries.",
            "url": "https://dubhe.obelisk.build/contact",
            "mainEntity": {
              "@type": "Organization",
              "name": "Dubhe Foundation",
              "email": "hello@dubhe.network",
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "contactType": "Customer Service",
                  "email": "hello@obelisk.build",
                  "availableLanguage": ["English"]
                },
                {
                  "@type": "ContactPoint", 
                  "contactType": "Business Development",
                  "email": "dubhe@obelisk.build",
                  "availableLanguage": ["English"]
                }
              ]
            }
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
