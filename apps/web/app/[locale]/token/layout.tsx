import { Metadata } from 'next'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'DUBHE Token - Governance & Utility Token',
  description: 'DUBHE and STARS information and links to Dubhe documentation.',
  keywords: [
    'DUBHE token',
    'governance token',
    'utility token',
    'staking rewards',
    'blockchain governance',
    'DeFi token',
    'voting rights',
    'tokenomics'
  ],
  openGraph: {
    title: 'DUBHE Token - Governance & Utility Token',
    description: 'DUBHE and STARS information and links to Dubhe documentation.',
    url: '/token',
    type: 'website',
    images: [
      {
        url: '/mediakit/dubhe/png/a.png',
        width: 3821,
        height: 906,
        alt: 'DUBHE Token - Governance & Utility',
      },
    ],
  },
  twitter: {
    title: 'DUBHE Token - Governance & Utility Token',
    description: 'DUBHE and STARS information and links to Dubhe documentation.',
    images: ['/mediakit/dubhe/png/a.png'],
  },
  alternates: {
    canonical: '/token',
  },
}

export default function TokenLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navigation />
      <main className="pt-16">
        {children}
      </main>
      <Footer />
    </>
  )
}
