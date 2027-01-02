import { Metadata } from 'next'
import { SpaceShell, isSpaceLocale } from '@/components/deep-space/SpacePage'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Privacy Policy | Dubhe & Obelisk Labs',
  description: 'Learn how Obelisk Labs and Dubhe protect your privacy and handle data transparently across our websites, developer tools, and applications.',
  keywords: [
    'privacy policy',
    'data protection',
    'Obelisk Labs',
    'Dubhe privacy',
    'security',
  ],
  openGraph: {
    title: 'Dubhe Privacy Policy | Obelisk Labs',
    description: 'Transparent data practices and privacy protection for Dubhe Engine, Channel, and Wallet.',
    url: '/privacy',
    type: 'website',
    images: [
      {
        url: '/og-card.png',
        width: 1200,
        height: 630,
        alt: 'Dubhe Privacy Policy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Dubhe Privacy Policy | Obelisk Labs',
    description: 'Transparent data practices and privacy protection for Dubhe Engine, Channel, and Wallet.',
    images: ['/og-card.png'],
  },
  alternates: {
    canonical: '/privacy',
  },
}

export default async function PrivacyLayout({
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
            "name": "Privacy Policy",
            "description": "Obelisk Labs and Dubhe privacy policy and data protection practices",
            "url": "https://dubhe.obelisk.build/privacy",
            "isPartOf": {
              "@type": "WebSite",
              "name": "Dubhe Engine",
              "url": "https://dubhe.obelisk.build"
            },
            "about": {
              "@type": "Thing",
              "name": "Data Privacy and Protection"
            },
            "dateModified": "2027-01-03",
            "inLanguage": locale
          })
        }}
      />
      {isSpaceLocale(locale) ? (
        <SpaceShell locale={locale} routePath="privacy">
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
