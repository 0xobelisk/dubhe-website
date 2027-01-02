import type { Metadata } from 'next'
import { permanentRedirect } from 'next/navigation'

export const metadata: Metadata = {
  title: 'Dubhe Engine | Obelisk Labs',
  description: 'Dubhe OS has been consolidated into Dubhe Engine and Dubhe Channel.',
  robots: { index: false, follow: false },
  alternates: {
    canonical: '/engine',
  },
}

export default async function OSLayout({
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  permanentRedirect(`/${locale}/engine`)
}
