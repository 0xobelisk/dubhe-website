import { Sky, Controls, NextProduct, type SpaceProps } from './Shared'
export default function Wallet({ locale, page, children }: SpaceProps) {
  const zh = locale === 'zh-CN'
  return (
    <>
      <section className="hero" aria-labelledby="hero-title" data-rec="hero.section">
        <Sky />
        <div className="product-stage wide">
          <div className="hero-copy">
            <div className="product-id">
              <i data-icon="wallet" />
              Dubhe Wallet
            </div>
            <h1 id="hero-title">
              <span>{zh ? '你的钱包，' : 'Your wallet.'}</span>
              <br />
              <span className="shine">{zh ? '由你授权。' : 'Your call.'}</span>
            </h1>
            <p>
              {zh
                ? '用 Dubhe Wallet 连接 Sui 应用。查看应用申请的权限和有效期，随时决定是否撤销。'
                : 'Connect to Sui apps with Dubhe Wallet. Review what an app can do, how long access lasts and when to end it.'}
            </p>
            <div className="actions">
              <a href="#demo" className="btn main">
                <span>{zh ? '体验授权' : 'Try the demo'}</span>
                <i data-icon="down" />
              </a>
              <button className="btn second" data-film="">
                <i data-icon="play" />
                <span>{zh ? '观看短片' : 'Watch film'}</span>
              </button>
            </div>
          </div>
          <div className="product-art">
            <svg className="object" viewBox="-310 -280 620 560" aria-hidden="true">
              <defs>
                <radialGradient id="aura">
                  <stop stopColor="#48c9ce" stopOpacity=".42" />
                  <stop offset=".57" stopColor="#48c9ce" stopOpacity=".2" />
                  <stop offset="1" stopColor="#48c9ce" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="rim" x1="0" x2="1" y1=".3" y2=".73">
                  <stop stopColor="#48c9ce" />
                  <stop offset=".13" stopColor="#fff" />
                  <stop offset=".37" stopColor="#9a94ff" />
                  <stop offset=".59" stopColor="#ffffff" />
                  <stop offset=".82" stopColor="#a6f6df" />
                  <stop offset="1" stopColor="#48c9ce" />
                </linearGradient>
                <linearGradient id="side">
                  <stop stopColor="#48c9ce" />
                  <stop offset=".09" stopColor="#222458" />
                  <stop offset=".46" stopColor="#383275" />
                  <stop offset=".5" stopColor="#9a94ff" />
                  <stop offset=".61" stopColor="#15143e" />
                  <stop offset=".97" stopColor="#333676" />
                  <stop offset="1" stopColor="#a6f6df" />
                </linearGradient>
                <radialGradient id="orb" cx=".34" cy=".21" r=".82">
                  <stop stopColor="#48c9ce" stopOpacity=".89" />
                  <stop offset=".48" stopColor="#34245b" stopOpacity=".97" />
                  <stop offset=".86" stopColor="#0c0b26" />
                  <stop offset=".96" stopColor="#342064" />
                  <stop offset="1" stopColor="#48c9ce" />
                </radialGradient>
                <radialGradient id="star">
                  <stop stopColor="white" />
                  <stop offset=".08" stopColor="#a6f6df" />
                  <stop offset=".42" stopColor="#48c9ce" stopOpacity=".36" />
                  <stop offset="1" stopColor="#48c9ce" stopOpacity="0" />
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
              <g opacity="undefined" fill="none" stroke="#a6f6df" strokeWidth=".7">
                <ellipse ry="85" rx="260" transform="rotate(-26)" />
                <circle r="228" strokeDasharray="1 8" />
                <circle r="246" strokeDasharray="50 300 60 260" />
              </g>
              <ellipse
                rx="190"
                ry="253"
                stroke="#a6f6df"
                fill="none"
                strokeDasharray="2 15"
                opacity=".55"
                transform="rotate(42)"
              />
              <g transform="rotate(9)">
                <g className="hoverplane lev0">
                  <rect
                    x="-130"
                    y="-242"
                    rx="43"
                    width="260"
                    height="484"
                    fill="url(#aura)"
                    stroke="#48c9ce"
                    strokeWidth="10"
                    filter="url(#soft)"
                    opacity=".64"
                  />
                  <rect
                    x="-128"
                    y="-241"
                    rx="45"
                    width="256"
                    height="485"
                    fill="#17182b"
                    stroke="url(#rim)"
                    strokeWidth="2.5"
                  />
                  <rect
                    x="-123"
                    y="-239"
                    rx="43"
                    width="253"
                    height="481"
                    fill="#070918"
                    stroke="url(#rim)"
                    strokeWidth="2"
                  />
                  <rect x="-116" y="-232" rx="37" width="240" height="466" fill="#0d1425" />
                  <rect x="-35" y="-225" rx="10" width="74" height="18" fill="black" />
                  <circle cx="24" cy="-216" r="3.7" fill="#171e3b" />
                  <image href="/space/logo.png" x="-91" y="-180" width="96" height="23" />
                  <circle cx="88" cy="-169" r="13" fill="#22354a" />
                  <circle cx="88" cy="-169" r="5" fill="#a6f6df" />
                  <circle cy="-91" r="39" fill="#48c9ce" opacity=".16" />
                  <path
                    d="M3-116L23-107V-90Q23-78 3-66Q-17-78-17-90V-107Z"
                    stroke="#a6f6df"
                    fill="#173938"
                    strokeWidth="2.5"
                  />
                  <path d="M-6-92L1-85L13-98" stroke="#a6f6df" strokeWidth="3" fill="none" />
                  <g textAnchor="middle">
                    <text x="3" y="-18" fontWeight="550" fontSize="21" fill="#eef2ff">
                      {zh ? '会话授权' : 'Session access'}
                    </text>
                    <text x="3" y="6" fontWeight="550" fontSize="14" fill="#aebad0">
                      {zh ? 'Orbit Run' : 'Orbit Run'}
                    </text>
                  </g>
                  <rect x="-98" y="29" width="202" height="100" rx="14" stroke="#363951" fill="#111b2d" />
                  <text x="-81" y="57" fontWeight="550" fontSize="13" fill="#a4a9c3">
                    {zh ? '有效期' : 'Duration'}
                  </text>
                  <text x="34" y="57" fontWeight="550" fontSize="13" fill="#a6f6df">
                    {zh ? '10 分钟' : '10 min'}
                  </text>
                  <path d="M-83 77H90" stroke="#344059" />
                  <text x="-81" y="104" fontWeight="550" fontSize="13" fill="#a4a9c3">
                    {zh ? '资产转移' : 'Transfers'}
                  </text>
                  <text x="34" y="104" fontWeight="550" fontSize="13" fill="#eef2ff">
                    {zh ? '已阻止' : 'Blocked'}
                  </text>
                  <rect x="-98" y="152" width="202" height="43" rx="21.5" fill="#a6f6df" />
                  <g textAnchor="middle">
                    <text x="3" y="179" fontWeight="650" fontSize="15" fill="#101e2a">
                      {zh ? '查看请求' : 'Review request'}
                    </text>
                  </g>
                  <path d="M-33 220H39" stroke="#bfc4d8" strokeWidth="3.5" strokeLinecap="round" />
                </g>
              </g>
              <g transform="translate(-162 -96)">
                <circle fill="url(#star)" r="24.5" />
                <circle r="3.5" fill="#fff" />
              </g>
              <path
                transform="translate(-162 -96) scale(0.91)"
                fill="white"
                d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
              />
              <g transform="translate(183 92)">
                <circle fill="url(#star)" r="14" />
                <circle r="2" fill="#fff" />
              </g>
              <path
                transform="translate(183 92) scale(0.52)"
                fill="white"
                d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
              />
              <g transform="translate(198 -167)">
                <circle fill="url(#star)" r="14" />
                <circle r="2" fill="#fff" />
              </g>
              <path
                transform="translate(198 -167) scale(0.52)"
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
          <div className="tag">{zh ? '权限预览' : 'Permission preview'}</div>
          <h2>
            <span>{zh ? '授予权限，' : 'Grant access.'}</span>
            <br />
            <span className="muted">{zh ? '也能收回。' : 'Take it back.'}</span>
          </h2>
          <p>
            {zh
              ? '游戏申请在十分钟内保存你的进度。查看申请后，你可以拒绝，也可以先授权，再提前结束会话。'
              : 'A game wants to save your progress for ten minutes. Review the request, decline it or try revoking access before the session ends.'}
          </p>
          <small>
            {zh
              ? '演示无需连接钱包，不会签名或使用真实资产。'
              : 'This simulation uses no wallet, signatures or real assets.'}
          </small>
        </div>
        <div className="interactive">
          <div className="wa-demo">
            <div className="wa-header">
              <div className="wa-title">
                <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="m12 2 8 3v6q0 7-8 11-8-4-8-11V5z" />
                  <path d="m8.7 11.6 2.2 2.3 4.7-4.8" />
                </svg>
                <span>{zh ? '会话授权' : 'Session access'}</span>
              </div>
              <span className="wa-demo-label">{zh ? '本地模拟' : 'Local demo'}</span>
            </div>
            <div className="wa-content">
              <div className="wa-game">
                <svg className="wa-art" viewBox="0 0 76 60" aria-hidden="true">
                  <defs>
                    <radialGradient id="wa-planet" cx="30%" cy="16%" r="80%">
                      <stop stopColor="#f1f3ff" />
                      <stop offset=".25" stopColor="#c2b5ff" />
                      <stop offset=".54" stopColor="#8e7af1" />
                      <stop offset=".86" stopColor="#42388a" />
                      <stop offset="1" stopColor="#231c5a" />
                    </radialGradient>
                    <linearGradient id="wa-ring" x1="0" y1="1" x2="1" y2="0">
                      <stop stopColor="#89e8ef" />
                      <stop offset=".45" stopColor="#f4ecff" />
                      <stop offset="1" stopColor="#ae96ff" />
                    </linearGradient>
                  </defs>
                  <g transform="rotate(-25 38 30)">
                    <ellipse cx="38" cy="30" rx="35" ry="7.8" fill="none" stroke="#b8a6ff" opacity=".7" />
                    <circle cx="38" cy="30" r="21" fill="url(#wa-planet)" />
                    <path
                      d="M17.2 28Q38 37 58.8 28M20 19Q38 27 56 19"
                      stroke="#f6f5ff"
                      opacity=".23"
                      fill="none"
                      strokeWidth="2"
                    />
                    <path d="M3 30a35 7.8 0 0 0 70 0" fill="none" stroke="url(#wa-ring)" strokeWidth="3" />
                    <path d="M1.5 32a36.5 9 0 0 0 73 0" fill="none" stroke="#aaa4ff" opacity=".45" />
                  </g>
                  <path
                    fill="#e1edff"
                    d="m14 6 1 4 4 1-4 1-1 4-1-4-4-1 4-1zm48 32 1 3 3 1-3 1-1 3-1-3-3-1 3-1z"
                  />
                  <circle cx="7" cy="24" r="1" fill="#afbcff" />
                  <circle cx="55" cy="51" r="1" fill="#8ae7cc" />
                </svg>
                <div className="wa-name">
                  <strong>Orbit Run</strong>
                  <span>{zh ? 'Sui 游戏' : 'Sui game'}</span>
                </div>
                <span className="wa-state" role="status" aria-live="polite" />
              </div>
              <div className="wa-rules">
                <div className="wa-rule">
                  <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 3h11l5 5v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM7 3v6h9V3M7 21v-8h10v8" />
                  </svg>
                  <span>{zh ? '保存游戏进度' : 'Save progress'}</span> <strong className="wa-permission" />
                </div>
                <div className="wa-rule">
                  <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M3 7h17l-4-4m5 14H4l4 4" />
                  </svg>
                  <span>{zh ? '转移资产' : 'Asset transfers'}</span>
                  <strong>{zh ? '禁止' : 'Blocked'}</strong>
                </div>
                <div className="wa-rule">
                  <svg className="wa-icon" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 6v6l4 2" />
                  </svg>
                  <span className="wa-duration" /> <strong className="wa-time" />
                </div>
              </div>
              <div className="wa-buttons">
                <button type="button" className="wa-secondary" />
                <button type="button" className="wa-primary" />
              </div>
              <span className="wa-note" />
            </div>
          </div>
        </div>
      </section>
      <section id="guide" className="inner section">
        <div>
          <div className="tag">{zh ? '钱包管理' : 'Wallet controls'}</div>
          <h2>
            <span>{zh ? '确认授权之前' : 'Before you approve.'}</span>
          </h2>
          <a
            target="_blank"
            rel="noopener noreferrer"
            href="https://wallet.dubhe.obelisk.build/"
            className="text"
          >
            <span>{zh ? '打开 Dubhe Wallet' : 'Open Dubhe Wallet'}</span>
            <i data-icon="up" />
          </a>
        </div>
        <div className="detail-rows">
          <div className="detail-row">
            <span>01</span>
            <div>
              <h3>{zh ? '谁在申请？' : 'Which app is asking?'}</h3>
              <p>
                {zh
                  ? '先确认发起请求的应用和你选中的账户。本例中，请求来自一款游戏。'
                  : 'Check the requesting app and the account you selected. For this example the request comes from a game.'}
              </p>
            </div>
          </div>
          <div className="detail-row">
            <span>02</span>
            <div>
              <h3>{zh ? '授予什么权限？' : 'What does access allow?'}</h3>
              <p>
                {zh
                  ? '在这个例子中，保存游戏进度和转移资产是两项独立权限。游戏只申请保存进度。'
                  : 'This example separates permission to save game progress from permission to transfer assets. Only the save action is requested.'}
              </p>
            </div>
          </div>
          <div className="detail-row">
            <span>03</span>
            <div>
              <h3>{zh ? '权限何时结束？' : 'When does access end?'}</h3>
              <p>
                {zh
                  ? '会话到期时，授权会结束。你也可以在演示中提前撤销授权，看看游戏再次申请时会发生什么。'
                  : 'A time limit sets the end of the session. In the demo you can end it early, then see what happens when the game needs access again.'}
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
