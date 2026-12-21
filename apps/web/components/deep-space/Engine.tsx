import { Sky, Controls, NextProduct, type SpaceProps } from './Shared'
export default function Engine({ locale, page, children }: SpaceProps) {
  const zh = locale === 'zh-CN'
  return (
    <>
      <section className="hero" aria-labelledby="hero-title" data-rec="hero.section">
        <Sky />
        <div className="product-stage wide">
          <div className="hero-copy">
            <div className="product-id">
              <i data-icon="layers" />
              Dubhe Engine
            </div>
            <h1 id="hero-title">
              <span>{zh ? '定义一份模型，' : 'One schema.'}</span>
              <br />
              <span className="shine">{zh ? '生成两种代码。' : 'Two languages.'}</span>
            </h1>
            <p>
              {zh
                ? '用一份数据模型描述你的应用。Dubhe Engine 会据此生成 Move 合约和 TypeScript 类型。'
                : 'Define your app’s data once. Dubhe Engine generates Move contracts and TypeScript types from the same schema.'}
            </p>
            <div className="actions">
              <a href="#demo" className="btn main">
                <span>{zh ? '试用生成器' : 'Try the generator'}</span>
                <i data-icon="down" />
              </a>
              <a
                className="btn second"
                target="_blank"
                rel="noopener noreferrer"
                href="https://dubhe.mintlify.app/quickstart"
              >
                <span>{zh ? '快速入门' : 'Quickstart'}</span>
                <i data-icon="up" />
              </a>
            </div>
          </div>
          <div className="product-art">
            <svg className="object" viewBox="-310 -280 620 560" aria-hidden="true">
              <defs>
                <radialGradient id="aura">
                  <stop stopColor="#8176ff" stopOpacity=".42" />
                  <stop offset=".57" stopColor="#8176ff" stopOpacity=".2" />
                  <stop offset="1" stopColor="#8176ff" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="rim" x1="0" x2="1" y1=".3" y2=".73">
                  <stop stopColor="#8176ff" />
                  <stop offset=".13" stopColor="#fff" />
                  <stop offset=".37" stopColor="#90cfff" />
                  <stop offset=".59" stopColor="#ffffff" />
                  <stop offset=".82" stopColor="#c39cff" />
                  <stop offset="1" stopColor="#8176ff" />
                </linearGradient>
                <linearGradient id="side">
                  <stop stopColor="#8176ff" />
                  <stop offset=".09" stopColor="#222458" />
                  <stop offset=".46" stopColor="#383275" />
                  <stop offset=".5" stopColor="#90cfff" />
                  <stop offset=".61" stopColor="#15143e" />
                  <stop offset=".97" stopColor="#333676" />
                  <stop offset="1" stopColor="#c39cff" />
                </linearGradient>
                <radialGradient id="orb" cx=".34" cy=".21" r=".82">
                  <stop stopColor="#8176ff" stopOpacity=".89" />
                  <stop offset=".48" stopColor="#34245b" stopOpacity=".97" />
                  <stop offset=".86" stopColor="#0c0b26" />
                  <stop offset=".96" stopColor="#342064" />
                  <stop offset="1" stopColor="#8176ff" />
                </radialGradient>
                <radialGradient id="star">
                  <stop stopColor="white" />
                  <stop offset=".08" stopColor="#c39cff" />
                  <stop offset=".42" stopColor="#8176ff" stopOpacity=".36" />
                  <stop offset="1" stopColor="#8176ff" stopOpacity="0" />
                </radialGradient>
                <filter id="soft" x="-80%" y="-80%" width="260%" height="260%">
                  <feGaussianBlur stdDeviation="7" />
                </filter>
                <filter id="shimmer" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.5" />
                </filter>
                <g id="brandmark" fill="currentColor">
                  <path d="M3 3h13v13H3zM26 3h13v13H26zM3 26h13v13H3zM26 26h13v13H26zM3 49h13v13H3zM26 49h13v13H26zM3 72h13v13H3zM26 72h13v13H26z" />
                  <path
                    d="M50 9.5h1a34.5 34.5 0 0 1 0 69H27M50 32h1a12 12 0 0 1 0 24H50"
                    stroke="currentColor"
                    strokeWidth="13"
                    fill="none"
                  />
                </g>
              </defs>
              <circle r="278" fill="url(#aura)" />
              <defs>
                <linearGradient id="face" x2=".75" y2=".95">
                  <stop stopColor="#bbb4fc" />
                  <stop offset=".16" stopColor="#7464d9" />
                  <stop offset=".44" stopColor="#382c83" />
                  <stop offset=".71" stopColor="#675acb" />
                  <stop offset="1" stopColor="#b7c9ff" />
                </linearGradient>
                <pattern id="mesh" width="24" height="12" patternUnits="userSpaceOnUse">
                  <path
                    d="M0 0L24 12M24 0L0 12"
                    fill="none"
                    stroke="#e4e4ff"
                    strokeOpacity=".22"
                    strokeWidth=".64"
                  />
                </pattern>
                <path
                  id="disc"
                  d="M-199 -10L-19 -100Q0-109 19-100L199 -10Q219 0 199 10L19 100Q0 109-19 100L-199 10Q-219 0-199-10Z"
                />
              </defs>
              <g fill="none" opacity=".55" strokeWidth=".8" stroke="#c39cff">
                <ellipse cy="145" rx="248" ry="106" strokeDasharray="2 10" />
                <ellipse cy="145" rx="279" ry="122" strokeDasharray="108 73 82 212" />
              </g>
              <path d="M-189 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <path d="M-151 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <path d="M-113 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <path d="M-75 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <path d="M-37 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <path d="M1 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <path d="M39 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <path d="M77 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <path d="M115 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <path d="M153 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <path d="M191 -112v270" stroke="#90cfff" strokeWidth=".8" opacity=".44" strokeDasharray="3 8" />
              <g transform="translate(0 95)">
                <g className="hoverplane lev0">
                  <use href="#disc" y="15" fill="#c39cff" filter="url(#soft)" opacity=".6" />
                  <use href="#disc" y="14" fill="url(#side)" stroke="url(#rim)" strokeWidth="1.8" />
                  <path d="M-209 0L0 96L209 0V14L0 111L-209 14Z" fill="url(#side)" />
                  <use
                    href="#disc"
                    y="7"
                    fill="url(#side)"
                    stroke="#c8cbff"
                    strokeOpacity=".56"
                    strokeWidth="1"
                  />
                  <use href="#disc" fill="#302769" fillOpacity=".94" stroke="url(#rim)" strokeWidth="2" />
                  <use href="#disc" fill="url(#mesh)" />
                  <use href="#disc" transform="scale(.91)" stroke="#eef1ff" strokeOpacity=".56" fill="none" />
                  <use
                    href="#disc"
                    transform="scale(.84)"
                    stroke="#90cfff"
                    strokeDasharray="2 10"
                    fill="none"
                  />
                  <use href="#disc" y="2" fill="none" stroke="#f5f3ff" strokeOpacity=".53" />
                  <path d="M28 98l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M33 95.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M38 93l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M43 90.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M48 88l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M53 85.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M58 83l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M63 80.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M68 78l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M73 75.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M78 73l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M83 70.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M88 68l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M-176 26l54 27" stroke="#f2f1ff" strokeWidth="2" strokeLinecap="round" />
                  <g transform="translate(170 22)">
                    <circle fill="url(#star)" r="15.049999999999999" />
                    <circle r="2.15" fill="#fff" />
                  </g>
                  <path
                    transform="translate(170 22) scale(0.5589999999999999)"
                    fill="white"
                    d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
                  />
                </g>
              </g>
              <g transform="translate(0 -8)">
                <g className="hoverplane lev1">
                  <use href="#disc" y="15" fill="#c39cff" filter="url(#soft)" opacity=".6" />
                  <use href="#disc" y="14" fill="url(#side)" stroke="url(#rim)" strokeWidth="1.8" />
                  <path d="M-209 0L0 96L209 0V14L0 111L-209 14Z" fill="url(#side)" />
                  <use
                    href="#disc"
                    y="7"
                    fill="url(#side)"
                    stroke="#c8cbff"
                    strokeOpacity=".56"
                    strokeWidth="1"
                  />
                  <use href="#disc" fill="#302769" fillOpacity=".94" stroke="url(#rim)" strokeWidth="2" />
                  <use href="#disc" fill="url(#mesh)" />
                  <use href="#disc" transform="scale(.91)" stroke="#eef1ff" strokeOpacity=".56" fill="none" />
                  <use
                    href="#disc"
                    transform="scale(.84)"
                    stroke="#90cfff"
                    strokeDasharray="2 10"
                    fill="none"
                  />
                  <use href="#disc" y="2" fill="none" stroke="#f5f3ff" strokeOpacity=".53" />
                  <path d="M28 98l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M33 95.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M38 93l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M43 90.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M48 88l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M53 85.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M58 83l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M63 80.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M68 78l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M73 75.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M78 73l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M83 70.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M88 68l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M-176 26l54 27" stroke="#f2f1ff" strokeWidth="2" strokeLinecap="round" />
                  <g transform="translate(170 22)">
                    <circle fill="url(#star)" r="15.049999999999999" />
                    <circle r="2.15" fill="#fff" />
                  </g>
                  <path
                    transform="translate(170 22) scale(0.5589999999999999)"
                    fill="white"
                    d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
                  />
                </g>
              </g>
              <g transform="translate(0 -111)">
                <g className="hoverplane lev2">
                  <use href="#disc" y="15" fill="#c39cff" filter="url(#soft)" opacity=".6" />
                  <use href="#disc" y="14" fill="url(#side)" stroke="url(#rim)" strokeWidth="1.8" />
                  <path d="M-209 0L0 96L209 0V14L0 111L-209 14Z" fill="url(#side)" />
                  <use
                    href="#disc"
                    y="7"
                    fill="url(#side)"
                    stroke="#c8cbff"
                    strokeOpacity=".56"
                    strokeWidth="1"
                  />
                  <use href="#disc" fill="url(#face)" fillOpacity=".94" stroke="url(#rim)" strokeWidth="2" />
                  <use href="#disc" fill="url(#mesh)" />
                  <use href="#disc" transform="scale(.91)" stroke="#eef1ff" strokeOpacity=".56" fill="none" />
                  <use
                    href="#disc"
                    transform="scale(.84)"
                    stroke="#90cfff"
                    strokeDasharray="2 10"
                    fill="none"
                  />
                  <use href="#disc" y="2" fill="none" stroke="#f5f3ff" strokeOpacity=".53" />
                  <path d="M28 98l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M33 95.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M38 93l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M43 90.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M48 88l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M53 85.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M58 83l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M63 80.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M68 78l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M73 75.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M78 73l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M83 70.5l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M88 68l3-1.5" stroke="#f0e8ff" strokeWidth="2" />
                  <path d="M-176 26l54 27" stroke="#f2f1ff" strokeWidth="2" strokeLinecap="round" />
                  <g transform="scale(1 .54) rotate(-26) translate(-70 -65) scale(1.5)" color="#ffffff">
                    <use href="#brandmark" filter="url(#soft)" opacity=".5" />
                    <use href="#brandmark" />
                  </g>
                  <g transform="translate(-177 22)">
                    <circle fill="url(#star)" r="15.049999999999999" />
                    <circle r="2.15" fill="#fff" />
                  </g>
                  <path
                    transform="translate(-177 22) scale(0.5589999999999999)"
                    fill="white"
                    d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
                  />
                </g>
              </g>
              <g transform="translate(-222 98)">
                <circle fill="url(#star)" r="14" />
                <circle r="2" fill="#fff" />
              </g>
              <path
                transform="translate(-222 98) scale(0.52)"
                fill="white"
                d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
              />
              <g transform="translate(165 -168)">
                <circle fill="url(#star)" r="16.8" />
                <circle r="2.4" fill="#fff" />
              </g>
              <path
                transform="translate(165 -168) scale(0.624)"
                fill="white"
                d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
              />
              <g transform="translate(20 -239)">
                <circle fill="url(#star)" r="12.6" />
                <circle r="1.8" fill="#fff" />
              </g>
              <path
                transform="translate(20 -239) scale(0.468)"
                fill="white"
                d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
              />
            </svg>
          </div>
        </div>
        <Controls locale={locale} page={page} />
      </section>
      <section id="demo" className="inner section">
        <div className="demo-intro">
          <div className="tag">{zh ? '玩家模型' : 'Player model'}</div>
          <h2>
            <span>{zh ? '添加字段，' : 'Add a field.'}</span>
            <br />
            <span className="muted">{zh ? '查看两端代码。' : 'See both sides.'}</span>
          </h2>
          <p>
            {zh
              ? '为玩家加上分数或昵称，切换 Move 和 TypeScript，看看两端如何表示同一个字段。'
              : 'Give a player a score or a display name. Switch between Move and TypeScript to see how each field is represented.'}
          </p>
          <small>
            {zh
              ? '页面在本地生成示例片段，不会调用编译器。'
              : 'Illustrative code generated locally. No compiler runs here.'}
          </small>
        </div>
        <div className="interactive">
          <div className="editor en-demo">
            <div className="en-pick">
              <strong>{zh ? '玩家字段' : 'Player fields'}</strong>
              <button aria-pressed="true" data-field="score">
                score
              </button>
              <button aria-pressed="false" data-field="name">
                name
              </button>
            </div>
            <div className="tabs">
              <button aria-pressed="false">Schema</button> <button aria-pressed="true">Move</button>
              <button aria-pressed="false">TypeScript</button>
            </div>
            <pre tabIndex={0} aria-live="polite" />
            <div className="editor-bottom">
              <span>{zh ? '示例代码' : 'Example code'}</span>
              <button id="step">
                <span />
                <i data-icon="arrow" />
              </button>
            </div>
          </div>
        </div>
      </section>
      <section id="guide" className="inner section">
        <div>
          <div className="tag">{zh ? '开发流程' : 'Development workflow'}</div>
          <h2>
            <span>{zh ? '从数据模型到应用' : 'From model to app.'}</span>
          </h2>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://github.com/0xobelisk/dubhe/tree/main/examples"
            className="text"
          >
            <span>{zh ? '查看示例' : 'View examples'}</span>
            <i data-icon="up" />
          </a>
        </div>
        <div className="detail-rows">
          <div className="detail-row">
            <span>01</span>
            <div>
              <h3>{zh ? '定义数据' : 'Define the data'}</h3>
              <p>
                {zh
                  ? '确定应用需要哪些字段。例如，等级可以用较小的整数表示，累计分数则需要更大的取值范围。'
                  : 'Choose the fields your app needs. For a game, a player’s level might fit in a small integer while a lifetime score needs a wider type.'}
              </p>
            </div>
          </div>
          <div className="detail-row">
            <span>02</span>
            <div>
              <h3>{zh ? '编写游戏规则' : 'Write the game rules'}</h3>
              <p>
                {zh
                  ? '生成数据结构后，用 Move 定义得分条件，以及谁有权限更新玩家的分数。'
                  : 'Generate the data structures, then use Move to decide when players can earn points and who can update their score.'}
              </p>
            </div>
          </div>
          <div className="detail-row">
            <span>03</span>
            <div>
              <h3>{zh ? '接入客户端' : 'Connect the client'}</h3>
              <p>
                {zh
                  ? '客户端用对应的 TypeScript 类型读取玩家状态。分数发生变化时，更新界面上的数值。'
                  : 'Use the matching TypeScript types when your app reads the player state. Update the interface when the score changes.'}
              </p>
            </div>
          </div>
        </div>
      </section>
      {children}
      <NextProduct locale={locale} page={page} />
    </>
  )
}
