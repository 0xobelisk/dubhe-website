import { Metadata } from 'next'
import { SpaceShell, isSpaceLocale } from '@/components/deep-space/SpacePage'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Contact Us | Dubhe Engine & Obelisk Labs',
  description: 'Contact the Obelisk Labs & Dubhe team about technical support, commercial licensing, partnerships, and general inquiries.',
  keywords: [
    'contact Dubhe',
    'Obelisk Labs support',
    'business inquiries',
    'partnership',
    'technical support',
    'media inquiries'
  ],
  openGraph: {
    title: 'Contact Dubhe & Obelisk Labs',
    description: 'Contact the Obelisk Labs & Dubhe team about technical support, partnerships, and general inquiries.',
    url: '/contact',
    type: 'website',
    images: [
      {
        url: '/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Contact Dubhe & Obelisk Labs',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Dubhe & Obelisk Labs',
    description: 'Contact the Obelisk Labs & Dubhe team about technical support, partnerships, and general inquiries.',
    images: ['/og-card.png'],
  },
  alternates: {
    canonical: '/contact',
  },
}

export default async function ContactLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ContactPage",
            "name": "Contact Dubhe & Obelisk Labs",
            "description": "Contact the Obelisk Labs & Dubhe team about technical support, partnerships, and general inquiries.",
            "url": "https://dubhe.obelisk.build/contact",
            "mainEntity": {
              "@type": "Organization",
              "name": "Obelisk Labs",
              "url": "https://obelisk.build",
              "email": "hello@obelisk.build",
              "contactPoint": [
                {
                  "@type": "ContactPoint",
                  "contactType": "Customer Service",
                  "email": "hello@obelisk.build",
                  "availableLanguage": ["English", "Chinese"]
                },
                {
                  "@type": "ContactPoint",
                  "contactType": "Business Development",
                  "email": "dubhe@obelisk.build",
                  "availableLanguage": ["English", "Chinese"]
                }
              ]
            }
          })
        }}
      />
      {isSpaceLocale(locale) ? (
        <SpaceShell locale={locale} routePath="contact">
          {children}
        </SpaceShell>
      ) : (
        <>
          <Navigation />
          <main className="pt-16">{children}</main>
          <Footer />
        </>
      )}
    </>
  )
}
