import { Metadata } from 'next'
import Navigation from '@/components/navigation'
import Footer from '@/components/footer'

export const metadata: Metadata = {
  title: 'Developer Portal - Tools & Resources',
  description: 'Dubhe portal and links to developer documentation.',
  keywords: [
    'Dubhe portal',
    'developer tools',
    'Move development',
    'blockchain portal',
    'developer resources',
    'Web3 tools'
  ],
  openGraph: {
    title: 'Dubhe Developer Portal - Tools & Resources',
    description: 'Dubhe portal and links to developer documentation.',
    url: '/portal',
    type: 'website',
  },
  alternates: {
    canonical: '/portal',
  },
}

export default function PortalLayout({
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
