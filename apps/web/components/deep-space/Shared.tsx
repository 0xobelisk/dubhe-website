import { localeNames } from '@/i18n/routing'
export const products = [
  ['engine', 'Engine', 'layers'],
  ['channel', 'Channel', 'wave'],
  ['os', 'OS', 'orbit'],
  ['wallet', 'Wallet', 'wallet'],
] as const
export type SpacePage = 'home' | (typeof products)[number][0]
export type SpaceProps = { locale: string; page: SpacePage; children?: React.ReactNode }

export function Header({ locale, page }: SpaceProps) {
  const zh = locale === 'zh-CN',
    home = '/' + locale,
    suffix = page === 'home' ? '' : '/' + page
  return (
    <header>
      <nav className="wide" data-rec="nav.bar" aria-label={zh ? '主导航' : 'Main'}>
        <a href={home} className="brand" data-rec="nav.brand">
          <img src="/space/logo.png" alt="Dubhe" />
        </a>
        <div className="navlinks" id="navlinks">
          <div className="dropdown">
            <button aria-expanded="false" aria-controls="product-menu">
              <span>{zh ? '产品' : 'Products'}</span>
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
          <a href={home + '#developers'}>{zh ? '开发者' : 'Developers'}</a>
          <a href={home + '#ecosystem'}>{zh ? '生态' : 'Ecosystem'}</a>
          <a href={home + '#community'}>{zh ? '社区' : 'Community'}</a>
          <a href="https://dubhe.mintlify.app/" target="_blank" rel="noopener noreferrer">
            <span>{zh ? '文档' : 'Docs'}</span>
            <i data-icon="up" />
          </a>
        </div>
        <div className="right">
          <details data-language-selector="">
            <summary id="lang" aria-label={zh ? '切换语言' : 'Language'}>
              <i data-icon="globe" />
              <span>{zh ? '中文' : 'EN'}</span>
            </summary>
            <div>
              {Object.entries(localeNames).map(([code, name]) => (
                <a
                  key={code}
                  lang={code}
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
              {zh ? '打开钱包' : 'Open wallet'}
              <i data-icon="up" />
            </a>
          ) : (
            <a className="launch" href={home + '/wallet'}>
              Dubhe Wallet
              <i data-icon="arrow" />
            </a>
          )}
          <button id="menu" aria-expanded="false" aria-controls="navlinks" aria-label={zh ? '菜单' : 'Menu'}>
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
  const zh = locale === 'zh-CN'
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
              <circle key={x} cx={x} cy={y} r={i === 6 ? 3.4 : 1.9} className={i === 6 ? 'north' : undefined} />
            ))}
          </g>
        </svg>
        <span>α URSAE MAJORIS</span>
      </div>
      {page === 'home' ? (
        <a className="scroll" href="#developers" aria-label={zh ? '探索 Dubhe' : 'Explore Dubhe'}>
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
        <button id="pause" aria-label={zh ? '暂停背景' : 'Pause background'}>
          <i data-icon="pause" />
        </button>
        <button id="ambient" aria-label={zh ? '只看星云' : 'View nebula'}>
          <i data-icon="expand" />
        </button>
      </div>
    </div>
  )
}
export function NextProduct({ locale, page }: SpaceProps) {
  const [slug, name] = products[(1 + products.findIndex((p) => p[0] === page)) % products.length]!
  return (
    <div className="next">
      <a className="inner" href={'/' + locale + '/' + slug}>
        <div>
          <div className="tag">{locale === 'zh-CN' ? '下一款产品' : 'Next product'}</div>
          <strong>Dubhe {name}</strong>
        </div>
        <i data-icon="arrow" />
      </a>
    </div>
  )
}
export function Footer({ locale }: SpaceProps) {
  const zh = locale === 'zh-CN'
  return (
    <>
      <footer className="wide">
        <a href={'/' + locale} className="brand">
          <img src="/space/logo.png" alt="Dubhe" />
        </a>
        <div>
          <a href="https://dubhe.mintlify.app/">{zh ? '文档' : 'Docs'}</a>
          <a href={'/' + locale + '/media-kit'}>{zh ? '媒体资料' : 'Media kit'}</a>
          <a href={'/' + locale + '/contact'}>{zh ? '联系我们' : 'Contact'}</a>
          <a href={'/' + locale + '/privacy'}>{zh ? '隐私' : 'Privacy'}</a>
          <a href={'/' + locale + '/terms'}>{zh ? '条款' : 'Terms'}</a>
          <a href="https://github.com/0xobelisk/dubhe/blob/main/LICENSE">{zh ? '许可协议' : 'License'}</a>
          <a href="https://x.com/DubheEngine">X</a>
          <a href="#home">{zh ? '回到顶部' : 'Back to top'} ↑</a>
        </div>
      </footer>
      <dialog id="cinema" aria-label="Dubhe Wallet">
        <div>
          <b>Dubhe Wallet</b>
          <button aria-label={zh ? '关闭短片' : 'Close film'}>
            <i data-icon="x" />
          </button>
        </div>
        <video id="film" playsInline controls preload="none" src="/space/film.mp4" />
      </dialog>
      <div role="status" id="notice" />
    </>
  )
}
