import { Metadata } from 'next'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Foundation Grants - Open Source Funding Program',
  description: 'Explore Dubhe ecosystem development tracks and contact the team about grant enquiries.',
  keywords: [
    'Dubhe Foundation grants',
    'open source funding',
    'Move blockchain grants',
    'non-repayable grants',
    'blockchain development funding',
    'Web3 grants',
    'smart contract funding',
    'DeFi project grants'
  ],
  openGraph: {
    title: 'Dubhe Foundation Grants - Open Source Funding',
    description: 'Explore Dubhe ecosystem development tracks and contact the team about grant enquiries.',
    url: '/grants',
    type: 'website',
    images: [
      {
        url: '/mediakit/dubhe/png/a.png',
        width: 3821,
        height: 906,
        alt: 'Dubhe Foundation Grants Program',
      },
    ],
  },
  twitter: {
    title: 'Dubhe Foundation Grants - Open Source Funding',
    description: 'Explore Dubhe ecosystem development tracks and contact the team about grant enquiries.',
    images: ['/mediakit/dubhe/png/a.png'],
  },
  alternates: {
    canonical: '/grants',
  },
}

export default function GrantsLayout({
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
