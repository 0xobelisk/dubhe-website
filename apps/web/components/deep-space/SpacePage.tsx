import { useSpaceCopy } from './copy'
import { Header, Footer, type SpaceProps } from './Shared'
import { Interactions } from './Interactions'
import Engine from './Engine'
import Channel from './Channel'
import OS from './Os'
import Home from './Home'
import Wallet from './Wallet'
export { isSpaceLocale } from './locales'

const screens = { home: Home, engine: Engine, channel: Channel, os: OS, wallet: Wallet }

export function SpacePage({ locale, page, children }: SpaceProps) {
  const copy = useSpaceCopy()
  const Screen = screens[page]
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
