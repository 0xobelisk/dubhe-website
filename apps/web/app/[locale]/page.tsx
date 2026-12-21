import type { Metadata, ResolvingMetadata } from 'next'
import { getTranslations } from 'next-intl/server'
import NewHomePage from '@/components/NewHomePage'
import ProductOverview from '@/components/home/ProductOverview'
import { SpacePage, isSpaceLocale } from '@/components/deep-space/SpacePage'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props, parent: ResolvingMetadata): Promise<Metadata> {
  const { locale } = await params
  const t = await getTranslations({ locale, namespace: 'space.home' })
  const description = t('description')
  const title =
    locale === 'en'
      ? 'Dubhe Engine | Real-Time Move Engine for AI Agents'
      : `Dubhe Engine | ${t('title')} ${t('accent')}`
  const inherited = await parent
  return {
    title: { absolute: title },
    description,
    openGraph: {
      ...inherited.openGraph,
      title,
      description,
      locale: locale.replace('-', '_'),
      url: '/' + locale,
    },
    twitter: { ...inherited.twitter, title, description },
  }
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  if (isSpaceLocale(locale))
    return (
      <SpacePage locale={locale} page="home">
        <ProductOverview space />
      </SpacePage>
    )
  return <NewHomePage />
}
