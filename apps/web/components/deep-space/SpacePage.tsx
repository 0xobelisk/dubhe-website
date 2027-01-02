import { useSpaceCopy } from './copy'
import { Header, Footer, type SpaceProps } from './Shared'
import { Interactions } from './Interactions'
import Engine from './Engine'
import Channel from './Channel'
import Home from './Home'
import Wallet from './Wallet'
export { isSpaceLocale } from './locales'

const screens = { home: Home, engine: Engine, channel: Channel, wallet: Wallet }

export function SpacePage({ locale, page, children }: SpaceProps) {
  const copy = useSpaceCopy()
  const Screen = page === 'subpage' ? Home : screens[page]
  return (
    <div id="home" data-space="" data-page={page === 'home' ? undefined : page}>
      <link rel="stylesheet" href="/space/site.css" precedence="space" />
      <a className="skip" href={page === 'home' ? '#developers' : '#demo'}>
        {copy.shared.skip}
      </a>
      <Header locale={locale} page={page} />
      <main>
        <Screen locale={locale} page={page}>
          {children && <div className="space-extra">{children}</div>}
        </Screen>
      </main>
      <Footer locale={locale} page={page} />
      <Interactions page={page} locale={locale} />
    </div>
  )
}

export function SpaceShell({
  locale,
  routePath,
  children,
}: {
  locale: string
  routePath: string
  children: React.ReactNode
}) {
  return (
    <div id="home" data-space="" data-page="subpage">
      <link rel="stylesheet" href="/space/site.css" precedence="space" />
      <Header locale={locale} page="subpage" routePath={routePath} />
      <main className="space-extra pt-24">{children}</main>
      <Footer locale={locale} page="subpage" routePath={routePath} />
      <Interactions page="subpage" locale={locale} />
    </div>
  )
}
