import { Metadata } from 'next'
import { SpaceShell, isSpaceLocale } from '@/components/deep-space/SpacePage'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Terms of Service | Dubhe & Obelisk Labs',
  description: 'Read the Terms of Service governing the use of Dubhe Engine, Dubhe Channel, Dubhe Wallet, and Obelisk Labs web services.',
  keywords: [
    'terms of service',
    'legal terms',
    'Obelisk Labs',
    'Dubhe terms',
    'user agreement',
  ],
  openGraph: {
    title: 'Dubhe Terms of Service | Obelisk Labs',
    description: 'Terms and conditions governing the use of Dubhe websites, open-source developer tools, and applications.',
    url: '/terms',
    type: 'website',
    images: [
      {
        url: '/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Dubhe Terms of Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dubhe Terms of Service | Obelisk Labs',
    description: 'Terms and conditions governing the use of Dubhe websites, open-source developer tools, and applications.',
    images: ['/og-card.png'],
  },
  alternates: {
    canonical: '/terms',
  },
}

export default async function TermsLayout({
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
            "@type": "WebPage",
            "name": "Terms of Service",
            "description": "Obelisk Labs and Dubhe terms of service and legal agreements",
            "url": "https://dubhe.obelisk.build/terms",
            "isPartOf": {
              "@type": "WebSite",
              "name": "Dubhe Engine",
              "url": "https://dubhe.obelisk.build"
            },
            "about": {
              "@type": "Thing",
              "name": "Legal Terms and Service Agreements"
            },
            "dateModified": "2027-01-03",
            "inLanguage": locale
          })
        }}
      />
      {isSpaceLocale(locale) ? (
        <SpaceShell locale={locale} routePath="terms">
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
