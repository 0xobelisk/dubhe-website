import { useSpaceCopy } from './copy'
import { localeNames } from '@/i18n/routing'
export const products = [
  ['engine', 'Engine', 'layers'],
  ['channel', 'Channel', 'wave'],
  ['wallet', 'Wallet', 'wallet'],
] as const
export type SpacePage = 'home' | (typeof products)[number][0] | 'subpage'
export type SpaceProps = {
  locale: string
  page: SpacePage
  routePath?: string
  children?: React.ReactNode
}

export function Header({ locale, page, routePath }: SpaceProps) {
  const copy = useSpaceCopy()
  const home = '/' + locale,
    suffix = page === 'home' ? '' : page === 'subpage' ? (routePath ? '/' + routePath : '') : '/' + page
  return (
    <header>
      <nav className="wide" data-rec="nav.bar" aria-label={copy.shared.main}>
        <a href={home} className="brand" data-rec="nav.brand">
          <img src="/space/logo.png" alt="Dubhe" />
        </a>
        <div className="navlinks" id="navlinks">
          <div className="dropdown">
            <button aria-expanded="false" aria-controls="product-menu">
              <span>{copy.shared.products}</span>
              <i data-icon="chev" />
            </button>
            <div className="pop" id="product-menu" hidden>
              {products.map(([slug, name, icon]) => (
                <a key={slug} href={home + '/' + slug} aria-current={page === slug ? 'page' : undefined}>
                  <i data-icon={icon} />
                  Dubhe {name}
                </a>
              ))}
            </div>
          </div>
          <a href={home + '#developers'}>{copy.shared.developers}</a>
          <a href={home + '#ecosystem'}>{copy.shared.ecosystem}</a>
          <a href={home + '#community'}>{copy.shared.community}</a>
          <a href="https://dubhe.mintlify.app/" target="_blank" rel="noopener noreferrer">
            <span>{copy.shared.docs}</span>
            <i data-icon="up" />
          </a>
        </div>
        <div className="right">
          <details data-language-selector="">
            <summary id="lang" aria-label={copy.shared.language}>
              <i data-icon="globe" />
              <span>{locale === 'zh-CN' ? '中文' : locale === 'zh-TW' ? '繁中' : locale.toUpperCase()}</span>
            </summary>
            <div>
              <input
                hidden
                type="search"
                aria-label={copy.shared.language}
                placeholder={copy.shared.language}
              />
              {Object.entries(localeNames).map(([code, name]) => (
                <a
                  key={code}
                  lang={code}
                  dir="auto"
                  hrefLang={code}
                  href={'/' + code + suffix}
                  aria-current={locale === code ? 'page' : undefined}
                >
                  {name}
                </a>
              ))}
            </div>
          </details>
          {page === 'wallet' ? (
            <a
              className="launch"
              href="https://wallet.dubhe.obelisk.build/"
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.shared.openWallet}
              <i data-icon="up" />
            </a>
          ) : (
            <a className="launch" href={home + '/wallet'}>
              Dubhe Wallet
              <i data-icon="arrow" />
            </a>
          )}
          <button id="menu" aria-expanded="false" aria-controls="navlinks" aria-label={copy.shared.menu}>
            <i data-icon="menu" />
          </button>
        </div>
      </nav>
    </header>
  )
}

export function Sky() {
  return (
    <div className="sky" aria-hidden="true">
      <video
        id="space"
        muted
        loop
        playsInline
        preload="metadata"
        poster="/space/nebula.jpg"
        src="/space/sky.mp4"
      />
      <canvas id="stars" />
    </div>
  )
}
export function Controls({ page, locale }: SpaceProps) {
  const copy = useSpaceCopy()
  return (
    <div className="baseline wide">
      <div className="constellation" data-rec="hero.constellation" aria-hidden="true">
        <svg viewBox="0 0 88 46" fill="none">
          <path d="M4 14L17 8L31 14L43 20L54 36L74 32L82 9L43 20" stroke="#b8c8ff" opacity=".6" />
          <g fill="#eeeefd">
            {[
              [4, 14],
              [17, 8],
              [31, 14],
              [43, 20],
              [54, 36],
              [74, 32],
              [82, 9],
            ].map(([x, y], i) => (
              <circle
                key={x}
                cx={x}
                cy={y}
                r={i === 6 ? 3.4 : 1.9}
                className={i === 6 ? 'north' : undefined}
              />
            ))}
          </g>
        </svg>
        <span>α URSAE MAJORIS</span>
      </div>
      {page === 'home' ? (
        <a className="scroll" href="#developers" aria-label={copy.shared.explore}>
          <i data-icon="down" />
        </a>
      ) : (
        <div className="switcher">
          {products.map(([slug, name, icon]) => (
            <a key={slug} href={'/' + locale + '/' + slug} aria-current={page === slug ? 'page' : undefined}>
              <i data-icon={icon} />
              {name}
            </a>
          ))}
        </div>
      )}
      <div className="controls">
        <button id="pause" aria-label={copy.shared.pauseBackground}>
          <i data-icon="pause" />
        </button>
        <button id="ambient" aria-label={copy.shared.viewNebula}>
          <i data-icon="expand" />
        </button>
      </div>
    </div>
  )
}
export function NextProduct({ locale, page }: SpaceProps) {
  const copy = useSpaceCopy()
  const [slug, name] = products[(1 + products.findIndex((p) => p[0] === page)) % products.length]!
  return (
    <div className="next">
      <a className="inner" href={'/' + locale + '/' + slug}>
        <div>
          <div className="tag">{copy.shared.nextProduct}</div>
          <strong>Dubhe {name}</strong>
        </div>
        <i data-icon="arrow" />
      </a>
    </div>
  )
}
export function Footer({ locale, page }: SpaceProps) {
  const copy = useSpaceCopy()
  return (
    <>
      <footer className="wide">
        <a href={'/' + locale} className="brand">
          <img src="/space/logo.png" alt="Dubhe" />
        </a>
        <div>
          <a href="https://dubhe.mintlify.app/">{copy.shared.docs}</a>
          <a href={'/' + locale + '/media-kit'}>{copy.shared.mediaKit}</a>
          <a href={'/' + locale + '/contact'}>{copy.shared.contact}</a>
          <a href={'/' + locale + '/privacy'}>{copy.shared.privacy}</a>
          <a href={'/' + locale + '/terms'}>{copy.shared.terms}</a>
          <a href="https://github.com/0xobelisk/dubhe/blob/main/LICENSE">{copy.shared.license}</a>
          <a href="https://x.com/DubheEngine">X</a>
          <a href="#home">{copy.shared.backToTop} ↑</a>
        </div>
      </footer>
      {page !== 'subpage' && (
        <dialog id="cinema" aria-label="Dubhe Wallet">
          <div>
            <b>Dubhe Wallet</b>
            <button aria-label={copy.shared.closeFilm}>
              <i data-icon="x" />
            </button>
          </div>
          <video id="film" playsInline controls preload="none" src="/space/film.mp4" />
        </dialog>
      )}
      <div role="status" id="notice" />
    </>
  )
}
