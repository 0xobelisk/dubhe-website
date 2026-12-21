import { Sky, Controls, type SpaceProps } from './Shared'
export default function Home({ locale, page, children }: SpaceProps) {
  const zh = locale === 'zh-CN'
  return (
    <>
      <section className="hero" aria-labelledby="hero-title" data-rec="hero.section">
        <Sky />
        <div className="intro">
          <button className="film-open" data-film="">
            <i data-icon="play" />
            <span>{zh ? '观看 Dubhe Wallet 短片' : 'Watch the Dubhe Wallet film'}</span>
            <time dateTime="PT35S">0:35</time>
          </button>
          <h1 id="hero-title">
            <span>{zh ? '构建链上应用。' : 'Build onchain.'}</span>
            <br />
            <span className="shine">{zh ? '从 Move 开始。' : 'Make it Move.'}</span>
          </h1>
          <p>
            {zh
              ? 'Dubhe 是一套开源 Move 开发工具，帮你构建可验证的应用和全链游戏。'
              : 'Dubhe is an open-source toolkit for building verifiable apps and fully onchain games with Move.'}
          </p>
          <div className="actions">
            <a
              className="btn main"
              target="_blank"
              rel="noopener noreferrer"
              href="https://dubhe.mintlify.app/quickstart"
            >
              <span>{zh ? '快速入门' : 'Start building'}</span>
              <i data-icon="arrow" />
            </a>
            <a
              className="btn second"
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/0xobelisk/dubhe/tree/main/examples"
            >
              <i data-icon="git" />
              <span>{zh ? '查看示例' : 'View examples'}</span>
            </a>
          </div>
        </div>
        <Controls locale={locale} page={page} />
      </section>
      <section className="section inner two" id="developers">
        <div>
          <div className="tag">{zh ? '开发者' : 'Developers'}</div>
          <h2>
            <span>{zh ? '一份定义，' : 'One schema.'}</span>
            <br />
            <span className="muted">{zh ? '两种语言。' : 'Two languages.'}</span>
          </h2>
          <p>
            {zh
              ? '只需定义一次玩家的等级和生命值。Dubhe 会根据同一份数据结构生成 Move 合约和 TypeScript 类型。'
              : 'Define a player’s level and health once. Dubhe generates Move contracts and TypeScript types from the same schema.'}
          </p>
          <div className="command">
            <code>
              <b>$</b> pnpm create dubhe
            </code>
            <button aria-label="Copy command" data-copy="pnpm create dubhe">
              <i data-icon="copy" />
            </button>
          </div>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://dubhe.mintlify.app/quickstart"
            className="text"
          >
            <span>{zh ? '阅读开发指南' : 'Read the guide'}</span>
            <i data-icon="up" />
          </a>
        </div>
        <div className="editor">
          <div className="tabs" aria-label="Code example">
            <button aria-pressed="true">Schema</button>
            <button aria-pressed="false">Move</button>
            <button aria-pressed="false">TypeScript</button>
          </div>
          <pre aria-live="polite" tabIndex={0} />
          <div className="editor-bottom">
            <span>{zh ? '玩家数据示例' : 'Player model example'}</span>
            <button id="step">
              <span />
              <i data-icon="arrow" />
            </button>
          </div>
        </div>
      </section>
      <section className="section inner" id="products">
        <div className="tag">{zh ? '产品' : 'Products'}</div>
        <h2>{zh ? 'Dubhe 产品栈' : 'The Dubhe stack.'}</h2>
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
                <p>
                  {zh
                    ? '从数据模型开始，生成合约和客户端类型，再用 Move 编写应用逻辑。'
                    : 'Start with a data model, generate contracts and client types, then write your app logic in Move.'}
                </p>
                <a href={'/' + locale + '/engine'} className="text">
                  <span>{zh ? '探索 Dubhe Engine' : 'Explore Dubhe Engine'}</span>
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
                <p>
                  {zh
                    ? '通过点对点通道在客户端之间同步状态，让多人应用能及时响应每次操作。'
                    : 'Sync state between clients through peer-to-peer channels, so players can see each other’s actions as they happen.'}
                </p>
                <a href={'/' + locale + '/channel'} className="text">
                  <span>{zh ? '探索 Dubhe Channel' : 'Explore Dubhe Channel'}</span>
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
                <p>
                  {zh
                    ? '了解 Dubhe OS 如何用统一接口访问多个 Move 网络，分别读取各自的应用状态。'
                    : 'Explore a common interface for reading independent app state across Move networks.'}
                </p>
                <a href={'/' + locale + '/os'} className="text">
                  <span>{zh ? '探索 Dubhe OS' : 'Explore Dubhe OS'}</span>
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
                <p>
                  {zh
                    ? '用 Dubhe Wallet 连接 Sui 应用，查看授权并确认交易。'
                    : 'Connect to Sui apps, review permissions and approve transactions with Dubhe Wallet.'}
                </p>
                <a href={'/' + locale + '/wallet'} className="text">
                  <span>{zh ? '探索 Dubhe Wallet' : 'Explore Dubhe Wallet'}</span>
                  <i data-icon="arrow" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="section inner" id="ecosystem">
        <div className="tag">{zh ? '生态' : 'Ecosystem'}</div>
        <h2>{zh ? '基于 Dubhe 构建' : 'Built with Dubhe.'}</h2>
        <div className="cases">
          <a target="_blank" rel="noopener noreferrer" href="https://numeron.world/">
            <div className="scene">
              <img loading="lazy" src="/space/numeron.webp" alt="Rift Canyon" />
            </div>
            <h3>
              Numeron World
              <i data-icon="up" />
            </h3>
            <p>
              {zh
                ? '在同一个故事世界里玩游戏、看短片、读小说。'
                : 'Games, short films and fiction set in a shared world.'}
            </p>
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
            <p>
              {zh
                ? '比较做市商报价，在 Sui 测试网体验代币兑换。'
                : 'Compare quotes and try swaps on the Sui testnet.'}
            </p>
          </a>
        </div>
      </section>
      {children}
      <section id="community" className="section">
        <div className="inner">
          <div className="tag">{zh ? '社区' : 'Community'}</div>
          <h2>{zh ? '一起构建 Dubhe' : 'Build with us.'}</h2>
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
            <a className="btn second" target="_blank" rel="noopener noreferrer" href="https://t.me/dubheengine">
              Telegram
              <i data-icon="up" />
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
