import NewHomePage from '@/components/NewHomePage'
import ProductOverview from '@/components/home/ProductOverview'
import { SpacePage, isSpaceLocale } from '@/components/deep-space/SpacePage'

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (isSpaceLocale(locale))
    return (
      <SpacePage locale={locale} page="home">
        <ProductOverview space />
      </SpacePage>
    )
  return <NewHomePage />
}
