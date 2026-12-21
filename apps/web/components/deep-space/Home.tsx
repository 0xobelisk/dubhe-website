import { useSpaceCopy } from './copy'
import { Sky, Controls, type SpaceProps } from './Shared'
export default function Home({ locale, page, children }: SpaceProps) {
  const copy = useSpaceCopy()
  return (
    <>
      <section className="hero" aria-labelledby="hero-title" data-rec="hero.section">
        <Sky />
        <div className="intro">
          <button className="film-open" data-film="">
            <i data-icon="play" />
            <span>{copy.home.watchFilm}</span>
            <time dateTime="PT35S">0:35</time>
          </button>
          <h1 id="hero-title">
            <span>{copy.home.title}</span> <br />
            <span className="shine">{copy.home.accent}</span>
          </h1>
          <p>{copy.home.description}</p>
          <div className="actions">
            <a
              className="btn main"
              target="_blank"
              rel="noopener noreferrer"
              href="https://dubhe.mintlify.app/quickstart"
            >
              <span>{copy.home.start}</span>
              <i data-icon="arrow" />
            </a>
            <a
              className="btn second"
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/0xobelisk/dubhe/tree/main/examples"
            >
              <i data-icon="git" />
              <span>{copy.home.examples}</span>
            </a>
          </div>
        </div>
        <Controls locale={locale} page={page} />
      </section>
      <section className="section inner two" id="developers">
        <div>
          <div className="tag">{copy.shared.developers}</div>
          <h2>
            <span>{copy.home.schema}</span>
            <br />
            <span className="muted">{copy.home.languages}</span>
          </h2>
          <p>{copy.home.model}</p>
          <div className="command">
            <code dir="ltr">
              <b>$</b> pnpm create dubhe
            </code>
            <button aria-label={copy.demo.copyCommand} data-copy="pnpm create dubhe">
              <i data-icon="copy" />
            </button>
          </div>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://dubhe.mintlify.app/quickstart"
            className="text"
          >
            <span>{copy.home.guide}</span>
            <i data-icon="up" />
          </a>
        </div>
        <div className="editor">
          <div className="tabs" aria-label={copy.demo.codeExample}>
            <button aria-pressed="true">Schema</button>
            <button aria-pressed="false">Move</button>
            <button aria-pressed="false">TypeScript</button>
          </div>
          <pre dir="ltr" aria-live="polite" tabIndex={0} />
          <div className="editor-bottom">
            <span>{copy.home.player}</span>
            <button id="step">
              <span />
              <i data-icon="arrow" />
            </button>
          </div>
        </div>
      </section>
      <section className="section inner" id="products">
        <div className="tag">{copy.shared.products}</div>
        <h2>{copy.home.stack}</h2>
        <div className="two stack">
          <div className="art">
            <svg id="layers" aria-hidden="true" viewBox="0 0 520 410" />
          </div>
          <div id="list">
            <article id="engine">
              <button aria-expanded="true">
                <i data-icon="layers" />
                Dubhe Engine
                <i data-icon="plus" />
              </button>
              <div>
                <p>{copy.home.engine}</p>
                <a href={'/' + locale + '/engine'} className="text">
                  <span>{copy.home.exploreEngine}</span>
                  <i data-icon="arrow" />
                </a>
              </div>
            </article>
            <article id="channel">
              <button aria-expanded="false">
                <i data-icon="wave" />
                Dubhe Channel
                <i data-icon="plus" />
              </button>
              <div hidden>
                <p>{copy.home.channel}</p>
                <a href={'/' + locale + '/channel'} className="text">
                  <span>{copy.home.exploreChannel}</span>
                  <i data-icon="arrow" />
                </a>
              </div>
            </article>
            <article id="os">
              <button aria-expanded="false">
                <i data-icon="orbit" />
                Dubhe OS
                <i data-icon="plus" />
              </button>
              <div hidden>
                <p>{copy.home.os}</p>
                <a href={'/' + locale + '/os'} className="text">
                  <span>{copy.home.exploreOs}</span>
                  <i data-icon="arrow" />
                </a>
              </div>
            </article>
            <article id="wallet">
              <button aria-expanded="false">
                <i data-icon="wallet" />
                Dubhe Wallet
                <i data-icon="plus" />
              </button>
              <div hidden>
                <p>{copy.home.wallet}</p>
                <a href={'/' + locale + '/wallet'} className="text">
                  <span>{copy.home.exploreWallet}</span>
                  <i data-icon="arrow" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section inner" id="ecosystem">
        <div className="tag">{copy.shared.ecosystem}</div>
        <h2>{copy.home.builtWith}</h2>
        <div className="cases">
          <a target="_blank" rel="noopener noreferrer" href="https://numeron.world/">
            <div className="scene">
              <img loading="lazy" src="/space/numeron.webp" alt="Rift Canyon" />
            </div>
            <h3>
              Numeron World
              <i data-icon="up" />
            </h3>
            <p>{copy.home.numeron}</p>
          </a>
          <a target="_blank" rel="noopener noreferrer" href="https://merak-testnet.obelisk.build/">
            <div className="scene merak">
              <svg id="ripple" viewBox="0 0 640 300" preserveAspectRatio="none" aria-hidden="true" />
              <img loading="lazy" src="/space/merak.svg" alt="Merak" />
            </div>
            <h3>
              Merak
              <i data-icon="up" />
            </h3>
            <p>{copy.home.merak}</p>
          </a>
        </div>
      </section>
      {children}
      <section id="community" className="section">
        <div className="inner">
          <div className="tag">{copy.shared.community}</div>
          <h2>{copy.home.join}</h2>
          <div className="actions">
            <a
              className="btn main"
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/0xobelisk/dubhe"
            >
              <i data-icon="git" />
              GitHub
            </a>
            <a
              className="btn second"
              target="_blank"
              rel="noopener noreferrer"
              href="https://discord.gg/J76zPyGWau"
            >
              Discord
              <i data-icon="up" />
            </a>
            <a
              className="btn second"
              target="_blank"
              rel="noopener noreferrer"
              href="https://t.me/dubheengine"
            >
              Telegram
              <i data-icon="up" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
