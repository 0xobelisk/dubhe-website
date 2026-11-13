import { Metadata } from 'next'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Dubhe Proposals - Decentralized Governance System',
  description: 'Explore Dubhe governance concepts and access the DubheOS devnet explorer.',
  keywords: [
    'Dubhe proposals',
    'decentralized governance',
    'treasury proposals',
    'Polkadot GOV2',
    'DubheOS governance',
    'blockchain voting',
    'governance participation',
    'referendum system'
  ],
  openGraph: {
    title: 'Dubhe Proposals - Decentralized Governance System',
    description: 'Explore Dubhe governance concepts and access the DubheOS devnet explorer.',
    url: '/proposal',
    type: 'website',
    images: [
      {
        url: '/mediakit/dubhe/png/a.png',
        width: 3821,
        height: 906,
        alt: 'Dubhe Proposals - Decentralized Governance',
      },
    ],
  },
  twitter: {
    title: 'Dubhe Proposals - Decentralized Governance System',
    description: 'Explore Dubhe governance concepts and access the DubheOS devnet explorer.',
    images: ['/mediakit/dubhe/png/a.png'],
  },
  alternates: {
    canonical: '/proposal',
  },
}

export default function ProposalLayout({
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
