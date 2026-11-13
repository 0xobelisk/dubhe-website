import { Metadata } from 'next'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Startup Incubation - Collaborative Ecosystem Program',
  description: 'Contact the Dubhe team about ecosystem collaboration and incubation enquiries.',
  keywords: [
    'startup incubation',
    'Dubhe Foundation incubation',
    'Obelisk Mesh partnership',
    'Move startup accelerator',
    'blockchain startup funding',
    'Web3 incubator',
    'cryptocurrency startup',
    'DeFi startup incubation'
  ],
  openGraph: {
    title: 'Dubhe Foundation Incubation - Collaborative Startup Ecosystem',
    description: 'Contact the Dubhe team about ecosystem collaboration and incubation enquiries.',
    url: '/incubation',
    type: 'website',
    images: [
      {
        url: '/mediakit/dubhe/png/a.png',
        width: 3821,
        height: 906,
        alt: 'Dubhe Foundation Incubation Program',
      },
    ],
  },
  twitter: {
    title: 'Dubhe Foundation Incubation - Collaborative Startup Ecosystem',
    description: 'Contact the Dubhe team about ecosystem collaboration and incubation enquiries.',
    images: ['/mediakit/dubhe/png/a.png'],
  },
  alternates: {
    canonical: '/incubation',
  },
}

export default function IncubationLayout({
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
