import { Sky, Controls, NextProduct, type SpaceProps } from './Shared'
export default function Channel({ locale, page, children }: SpaceProps) {
  const zh = locale === 'zh-CN'
  return (
    <>
      <section className="hero" aria-labelledby="hero-title" data-rec="hero.section">
        <Sky />
        <div className="product-stage wide">
          <div className="hero-copy">
            <div className="product-id">
              <i data-icon="wave" />
              Dubhe Channel
            </div>
            <h1 id="hero-title">
              <span>{zh ? '两端互动，' : 'Two players.'}</span>
              <br />
              <span className="shine">{zh ? '实时同步。' : 'One live world.'}</span>
            </h1>
            <p>
              {zh
                ? 'Dubhe Channel 让玩家通过点对点连接共享位置和操作，让每一端都能跟上变化。'
                : 'Dubhe Channel connects players peer to peer, so movement and shared interactions can update as they happen.'}
            </p>
            <div className="actions">
              <a href="#demo" className="btn main">
                <span>{zh ? '体验同步' : 'Try live sync'}</span>
                <i data-icon="down" />
              </a>
              <a className="btn second" href="#guide">
                <span>{zh ? '工作原理' : 'How it works'}</span>
                <i data-icon="down" />
              </a>
            </div>
          </div>
          <div className="product-art">
            <svg className="object" viewBox="-310 -280 620 560" aria-hidden="true">
              <defs>
                <radialGradient id="aura">
                  <stop stopColor="#27a6ff" stopOpacity=".42" />
                  <stop offset=".57" stopColor="#27a6ff" stopOpacity=".2" />
                  <stop offset="1" stopColor="#27a6ff" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="rim" x1="0" x2="1" y1=".3" y2=".73">
                  <stop stopColor="#27a6ff" />
                  <stop offset=".13" stopColor="#fff" />
                  <stop offset=".37" stopColor="#888bff" />
                  <stop offset=".59" stopColor="#ffffff" />
                  <stop offset=".82" stopColor="#98f9fc" />
                  <stop offset="1" stopColor="#27a6ff" />
                </linearGradient>
                <linearGradient id="side">
                  <stop stopColor="#27a6ff" />
                  <stop offset=".09" stopColor="#222458" />
                  <stop offset=".46" stopColor="#383275" />
                  <stop offset=".5" stopColor="#888bff" />
                  <stop offset=".61" stopColor="#15143e" />
                  <stop offset=".97" stopColor="#333676" />
                  <stop offset="1" stopColor="#98f9fc" />
                </linearGradient>
                <radialGradient id="orb" cx=".34" cy=".21" r=".82">
                  <stop stopColor="#27a6ff" stopOpacity=".89" />
                  <stop offset=".48" stopColor="#34245b" stopOpacity=".97" />
                  <stop offset=".86" stopColor="#0c0b26" />
                  <stop offset=".96" stopColor="#342064" />
                  <stop offset="1" stopColor="#27a6ff" />
                </radialGradient>
                <radialGradient id="star">
                  <stop stopColor="white" />
                  <stop offset=".08" stopColor="#98f9fc" />
                  <stop offset=".42" stopColor="#27a6ff" stopOpacity=".36" />
                  <stop offset="1" stopColor="#27a6ff" stopOpacity="0" />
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
              <g transform="rotate(-24)">
                <ellipse
                  fill="none"
                  stroke="#98f9fc"
                  strokeOpacity=".3"
                  rx="285"
                  ry="185"
                  strokeDasharray="1.7 9"
                />
                <path
                  d="M-281-34C-253-202 112-244 245-96M-263 65C-220 195 123 245 246 95"
                  fill="none"
                  stroke="#98f9fc"
                  strokeOpacity=".4"
                />
                <path
                  d="M-178 0C-114 -295 104 307 178 0"
                  stroke="#98f9fc"
                  strokeWidth="1.7"
                  fill="none"
                  opacity="0.86"
                />
                <path
                  d="M-178 0C-114 -283.43 104 294.96 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.84"
                />
                <path
                  d="M-178 0C-114 -271.86 104 282.92 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.82"
                />
                <path
                  d="M-178 0C-114 -260.29 104 270.88 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.8"
                />
                <path
                  d="M-178 0C-114 -248.73 104 258.84 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.78"
                />
                <path
                  d="M-178 0C-114 -237.16 104 246.8 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.77"
                />
                <path
                  d="M-178 0C-114 -225.59 104 234.76 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.75"
                />
                <path
                  d="M-178 0C-114 -214.02 104 222.73 178 0"
                  stroke="#888bff"
                  strokeWidth="1.7"
                  fill="none"
                  opacity="0.73"
                />
                <path
                  d="M-178 0C-114 -202.45 104 210.69 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.71"
                />
                <path
                  d="M-178 0C-114 -190.88 104 198.65 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.69"
                />
                <path
                  d="M-178 0C-114 -179.31 104 186.61 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.67"
                />
                <path
                  d="M-178 0C-114 -167.75 104 174.57 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.65"
                />
                <path
                  d="M-178 0C-114 -156.18 104 162.53 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.63"
                />
                <path
                  d="M-178 0C-114 -144.61 104 150.49 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.62"
                />
                <path
                  d="M-178 0C-114 -133.04 104 138.45 178 0"
                  stroke="#888bff"
                  strokeWidth="1.7"
                  fill="none"
                  opacity="0.6"
                />
                <path
                  d="M-178 0C-114 -121.47 104 126.41 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.58"
                />
                <path
                  d="M-178 0C-114 -109.9 104 114.37 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.56"
                />
                <path
                  d="M-178 0C-114 -98.33 104 102.33 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.54"
                />
                <path
                  d="M-178 0C-114 -86.76 104 90.29 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.52"
                />
                <path
                  d="M-178 0C-114 -75.2 104 78.25 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.5"
                />
                <path
                  d="M-178 0C-114 -63.63 104 66.22 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.48"
                />
                <path
                  d="M-178 0C-114 -52.06 104 54.18 178 0"
                  stroke="#98f9fc"
                  strokeWidth="1.7"
                  fill="none"
                  opacity="0.46"
                />
                <path
                  d="M-178 0C-114 -40.49 104 42.14 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.45"
                />
                <path
                  d="M-178 0C-114 -28.92 104 30.1 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.43"
                />
                <path
                  d="M-178 0C-114 -17.35 104 18.06 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.41"
                />
                <path
                  d="M-178 0C-114 -5.78 104 6.02 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.39"
                />
                <path
                  d="M-178 0C-114 5.78 104 -6.02 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.39"
                />
                <path
                  d="M-178 0C-114 17.35 104 -18.06 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.41"
                />
                <path
                  d="M-178 0C-114 28.92 104 -30.1 178 0"
                  stroke="#888bff"
                  strokeWidth="1.7"
                  fill="none"
                  opacity="0.43"
                />
                <path
                  d="M-178 0C-114 40.49 104 -42.14 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.45"
                />
                <path
                  d="M-178 0C-114 52.06 104 -54.18 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.46"
                />
                <path
                  d="M-178 0C-114 63.63 104 -66.22 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.48"
                />
                <path
                  d="M-178 0C-114 75.2 104 -78.25 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.5"
                />
                <path
                  d="M-178 0C-114 86.76 104 -90.29 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.52"
                />
                <path
                  d="M-178 0C-114 98.33 104 -102.33 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.54"
                />
                <path
                  d="M-178 0C-114 109.9 104 -114.37 178 0"
                  stroke="#888bff"
                  strokeWidth="1.7"
                  fill="none"
                  opacity="0.56"
                />
                <path
                  d="M-178 0C-114 121.47 104 -126.41 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.58"
                />
                <path
                  d="M-178 0C-114 133.04 104 -138.45 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.6"
                />
                <path
                  d="M-178 0C-114 144.61 104 -150.49 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.62"
                />
                <path
                  d="M-178 0C-114 156.18 104 -162.53 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.63"
                />
                <path
                  d="M-178 0C-114 167.75 104 -174.57 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.65"
                />
                <path
                  d="M-178 0C-114 179.31 104 -186.61 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.67"
                />
                <path
                  d="M-178 0C-114 190.88 104 -198.65 178 0"
                  stroke="#98f9fc"
                  strokeWidth="1.7"
                  fill="none"
                  opacity="0.69"
                />
                <path
                  d="M-178 0C-114 202.45 104 -210.69 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.71"
                />
                <path
                  d="M-178 0C-114 214.02 104 -222.73 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.73"
                />
                <path
                  d="M-178 0C-114 225.59 104 -234.76 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.75"
                />
                <path
                  d="M-178 0C-114 237.16 104 -246.8 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.77"
                />
                <path
                  d="M-178 0C-114 248.73 104 -258.84 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.78"
                />
                <path
                  d="M-178 0C-114 260.29 104 -270.88 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.8"
                />
                <path
                  d="M-178 0C-114 271.86 104 -282.92 178 0"
                  stroke="#888bff"
                  strokeWidth="1.7"
                  fill="none"
                  opacity="0.82"
                />
                <path
                  d="M-178 0C-114 283.43 104 -294.96 178 0"
                  stroke="#888bff"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.84"
                />
                <path
                  d="M-178 0C-114 295 104 -307 178 0"
                  stroke="#98f9fc"
                  strokeWidth="0.81"
                  fill="none"
                  opacity="0.86"
                />
                <path
                  d="M-178 0C-114 295 104 -307 178 0"
                  stroke="#eeffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="3 480"
                  className="packet"
                  style={{ animationDelay: '-0s', animationDirection: 'normal' }}
                />
                <path
                  d="M-178 0C-114 221.25 104 -230.25 178 0"
                  stroke="#eeffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="3 480"
                  className="packet"
                  style={{ animationDelay: '-1.22s', animationDirection: 'reverse' }}
                />
                <path
                  d="M-178 0C-114 147.5 104 -153.5 178 0"
                  stroke="#eeffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="3 480"
                  className="packet"
                  style={{ animationDelay: '-2.44s', animationDirection: 'normal' }}
                />
                <path
                  d="M-178 0C-114 73.75 104 -76.75 178 0"
                  stroke="#eeffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="3 480"
                  className="packet"
                  style={{ animationDelay: '-0.6600000000000001s', animationDirection: 'reverse' }}
                />
                <path
                  d="M-178 0C-114 0 104 0 178 0"
                  stroke="#eeffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="3 480"
                  className="packet"
                  style={{ animationDelay: '-1.88s', animationDirection: 'normal' }}
                />
                <path
                  d="M-178 0C-114 -73.75 104 76.75 178 0"
                  stroke="#eeffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="3 480"
                  className="packet"
                  style={{ animationDelay: '-0.09999999999999964s', animationDirection: 'reverse' }}
                />
                <path
                  d="M-178 0C-114 -147.5 104 153.5 178 0"
                  stroke="#eeffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="3 480"
                  className="packet"
                  style={{ animationDelay: '-1.3200000000000003s', animationDirection: 'normal' }}
                />
                <path
                  d="M-178 0C-114 -221.25 104 230.25 178 0"
                  stroke="#eeffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="3 480"
                  className="packet"
                  style={{ animationDelay: '-2.539999999999999s', animationDirection: 'reverse' }}
                />
                <path
                  d="M-178 0C-114 -295 104 307 178 0"
                  stroke="#eeffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray="3 480"
                  className="packet"
                  style={{ animationDelay: '-0.7599999999999998s', animationDirection: 'normal' }}
                />
                <g transform="translate(-178 0) rotate(-14)">
                  <ellipse
                    cx="-23.400000000000002"
                    ry="124"
                    rx="68"
                    fill="none"
                    stroke="#d1feff"
                    strokeOpacity="0.32"
                    strokeWidth="1.6"
                  />
                  <ellipse
                    cx="-20.8"
                    ry="120.5"
                    rx="66.2"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.34500000000000003"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-18.2"
                    ry="117"
                    rx="64.4"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.37"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-15.600000000000001"
                    ry="113.5"
                    rx="62.6"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.395"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-13"
                    ry="110"
                    rx="60.8"
                    fill="none"
                    stroke="#d1feff"
                    strokeOpacity="0.42000000000000004"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-10.4"
                    ry="106.5"
                    rx="59"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.445"
                    strokeWidth="1.6"
                  />
                  <ellipse
                    cx="-7.800000000000001"
                    ry="103"
                    rx="57.2"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.47000000000000003"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-5.2"
                    ry="99.5"
                    rx="55.4"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.495"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-2.6"
                    ry="96"
                    rx="53.6"
                    fill="none"
                    stroke="#d1feff"
                    strokeOpacity="0.52"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="0"
                    ry="92.5"
                    rx="51.8"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.545"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="2.6"
                    ry="89"
                    rx="50"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.5700000000000001"
                    strokeWidth="1.6"
                  />
                  <ellipse
                    cx="5.2"
                    ry="85.5"
                    rx="48.2"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.595"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="7.800000000000001"
                    ry="82"
                    rx="46.4"
                    fill="none"
                    stroke="#d1feff"
                    strokeOpacity="0.6200000000000001"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="10.4"
                    ry="78.5"
                    rx="44.599999999999994"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.645"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="13"
                    ry="75"
                    rx="42.8"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.67"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="15.600000000000001"
                    ry="71.5"
                    rx="41"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.6950000000000001"
                    strokeWidth="1.6"
                  />
                  <ellipse
                    cx="18.2"
                    ry="68"
                    rx="39.2"
                    fill="none"
                    stroke="#d1feff"
                    strokeOpacity="0.72"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="20.8"
                    ry="64.5"
                    rx="37.4"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.7450000000000001"
                    strokeWidth="0.9"
                  />
                  <ellipse rx="68" ry="111" stroke="#98f9fc" fill="none" filter="url(#soft)" strokeWidth="6" />
                  <ellipse rx="67" ry="111" stroke="#98f9fc" fill="none" />
                  <circle r="96" fill="url(#star)" opacity=".9" />
                  <circle r="23" fill="white" filter="url(#soft)" />
                  <circle r="14" fill="#f9ffff" />
                  <g transform="translate(-16 108)">
                    <circle fill="url(#star)" r="14" />
                    <circle r="2" fill="#fff" />
                  </g>
                  <path
                    transform="translate(-16 108) scale(0.52)"
                    fill="white"
                    d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
                  />
                  <g transform="translate(36 -94)">
                    <circle fill="url(#star)" r="18.2" />
                    <circle r="2.6" fill="#fff" />
                  </g>
                  <path
                    transform="translate(36 -94) scale(0.676)"
                    fill="white"
                    d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
                  />
                </g>
                <g transform="translate(178 0) rotate(14)">
                  <ellipse
                    cx="-23.400000000000002"
                    ry="124"
                    rx="68"
                    fill="none"
                    stroke="#d1feff"
                    strokeOpacity="0.32"
                    strokeWidth="1.6"
                  />
                  <ellipse
                    cx="-20.8"
                    ry="120.5"
                    rx="66.2"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.34500000000000003"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-18.2"
                    ry="117"
                    rx="64.4"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.37"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-15.600000000000001"
                    ry="113.5"
                    rx="62.6"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.395"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-13"
                    ry="110"
                    rx="60.8"
                    fill="none"
                    stroke="#d1feff"
                    strokeOpacity="0.42000000000000004"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-10.4"
                    ry="106.5"
                    rx="59"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.445"
                    strokeWidth="1.6"
                  />
                  <ellipse
                    cx="-7.800000000000001"
                    ry="103"
                    rx="57.2"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.47000000000000003"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-5.2"
                    ry="99.5"
                    rx="55.4"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.495"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="-2.6"
                    ry="96"
                    rx="53.6"
                    fill="none"
                    stroke="#d1feff"
                    strokeOpacity="0.52"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="0"
                    ry="92.5"
                    rx="51.8"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.545"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="2.6"
                    ry="89"
                    rx="50"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.5700000000000001"
                    strokeWidth="1.6"
                  />
                  <ellipse
                    cx="5.2"
                    ry="85.5"
                    rx="48.2"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.595"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="7.800000000000001"
                    ry="82"
                    rx="46.4"
                    fill="none"
                    stroke="#d1feff"
                    strokeOpacity="0.6200000000000001"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="10.4"
                    ry="78.5"
                    rx="44.599999999999994"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.645"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="13"
                    ry="75"
                    rx="42.8"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.67"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="15.600000000000001"
                    ry="71.5"
                    rx="41"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.6950000000000001"
                    strokeWidth="1.6"
                  />
                  <ellipse
                    cx="18.2"
                    ry="68"
                    rx="39.2"
                    fill="none"
                    stroke="#d1feff"
                    strokeOpacity="0.72"
                    strokeWidth="0.9"
                  />
                  <ellipse
                    cx="20.8"
                    ry="64.5"
                    rx="37.4"
                    fill="none"
                    stroke="#27a6ff"
                    strokeOpacity="0.7450000000000001"
                    strokeWidth="0.9"
                  />
                  <ellipse rx="68" ry="111" stroke="#98f9fc" fill="none" filter="url(#soft)" strokeWidth="6" />
                  <ellipse rx="67" ry="111" stroke="#98f9fc" fill="none" />
                  <circle r="96" fill="url(#star)" opacity=".9" />
                  <circle r="23" fill="white" filter="url(#soft)" />
                  <circle r="14" fill="#f9ffff" />
                  <g transform="translate(-16 108)">
                    <circle fill="url(#star)" r="14" />
                    <circle r="2" fill="#fff" />
                  </g>
                  <path
                    transform="translate(-16 108) scale(0.52)"
                    fill="white"
                    d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
                  />
                  <g transform="translate(36 -94)">
                    <circle fill="url(#star)" r="18.2" />
                    <circle r="2.6" fill="#fff" />
                  </g>
                  <path
                    transform="translate(36 -94) scale(0.676)"
                    fill="white"
                    d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
                  />
                </g>
                <g transform="translate(0 0)">
                  <circle fill="url(#star)" r="24.5" />
                  <circle r="3.5" fill="#fff" />
                </g>
                <path
                  transform="translate(0 0) scale(0.91)"
                  fill="white"
                  d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
                />
                <g transform="translate(-84 172)">
                  <circle fill="url(#star)" r="14" />
                  <circle r="2" fill="#fff" />
                </g>
                <path
                  transform="translate(-84 172) scale(0.52)"
                  fill="white"
                  d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
                />
                <g transform="translate(104 -172)">
                  <circle fill="url(#star)" r="14" />
                  <circle r="2" fill="#fff" />
                </g>
                <path
                  transform="translate(104 -172) scale(0.52)"
                  fill="white"
                  d="M-12 0Q-.5 -.5 0-15Q.5-.5 12 0Q.5.5 0 15Q-.5.5-12 0"
                />
              </g>
            </svg>
          </div>
        </div>
        <Controls locale={locale} page={page} />
      </section>
      <section id="demo" className="inner section">
        <div className="demo-intro">
          <div className="tag">{zh ? '同步演示' : 'Sync demo'}</div>
          <h2>
            <span>{zh ? '移动一颗星，' : 'Move a star.'}</span>
            <br />
            <span className="muted">{zh ? '两端一起变。' : 'Watch it follow.'}</span>
          </h2>
          <p>
            {zh
              ? '在左侧星图上移动天枢星。暂停同步，再改变它的位置，恢复同步后观察另一端的变化。'
              : 'Move Dubhe on the first map. Pause sync, change its position, then reconnect to bring the second map up to date.'}
          </p>
          <small>
            {zh
              ? '本页模拟两个客户端，无需连接网络。'
              : 'Two simulated clients in this tab. No network connection is required.'}
          </small>
        </div>
        <div className="interactive">
          <div className="ch-demo">
            <div className="ch-wrap">
              <div className="ch-row">
                <div className="ch-title">
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                  >
                    <path d="M2 12h4l3-8 5 16 3-8h5" />
                  </svg>
                  <span>{zh ? '本地模拟' : 'Local simulation'}</span>
                </div>
                <span className="ch-status" role="status">
                  In sync
                </span>
              </div>
              <div className="ch-maps">
                <button
                  type="button"
                  className="ch-map ch-control"
                  aria-describedby="ch-note"
                  aria-keyshortcuts="ArrowLeft ArrowRight ArrowUp ArrowDown"
                >
                  <span className="ch-meta">
                    <span>{zh ? '客户端 A' : 'Client A'}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.55"
                    >
                      <path d="M3 3l5 14 2.5-6.5L17 8z" />
                    </svg>
                  </span>
                  <span className="ch-field" aria-hidden="true" /> <span className="ch-coords" />
                </button>
                <div className="ch-map">
                  <span className="ch-meta">
                    <span>{zh ? '客户端 B' : 'Client B'}</span>
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M1 10c5-8 13-8 18 0-5 8-13 8-18 0Z" />
                      <circle cx="10" cy="10" r="2.6" />
                    </svg>
                  </span>
                  <span className="ch-field" aria-hidden="true" /> <span className="ch-coords" />
                </div>
                <span className="ch-link" aria-hidden="true" />
              </div>
              <div className="ch-row ch-foot">
                <span className="ch-note" id="ch-note">
                  Drag the star in A or use the arrow keys.
                </span>
                <div className="ch-tools">
                  <button type="button" className="ch-toggle">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 20 20"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      fill="none"
                    >
                      <path />
                    </svg>
                    <span>Pause sync</span>
                  </button>
                  <button type="button" className="ch-reset" aria-label="Reset demo">
                    <svg
                      viewBox="0 0 20 20"
                      aria-hidden="true"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.6"
                    >
                      <path d="M3.6 8A6.7 6.7 0 1 1 5 14.5M3.5 3.7v4.5H8" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section id="guide" className="inner section">
        <div>
          <div className="tag">{zh ? '架构' : 'Architecture'}</div>
          <h2>
            <span>{zh ? '哪些数据该上链？' : 'What travels where?'}</span>
          </h2>
          <a target="_blank" rel="noopener noreferrer" href="https://dubhe.mintlify.app/" className="text">
            <span>{zh ? '阅读文档' : 'Read the docs'}</span>
            <i data-icon="up" />
          </a>
        </div>
        <div className="detail-rows">
          <div className="detail-row">
            <span>01</span>
            <div>
              <h3>{zh ? '玩家输入' : 'Player input'}</h3>
              <p>
                {zh
                  ? '玩家移动时，客户端就可以在本地绘制新位置。第一张星图展示的就是这个视角。'
                  : 'A client can draw a new position as soon as a player moves. The first map shows this local view.'}
              </p>
            </div>
          </div>
          <div className="detail-row">
            <span>02</span>
            <div>
              <h3>{zh ? '点对点更新' : 'Peer updates'}</h3>
              <p>
                {zh
                  ? 'Channel 在客户端之间传递即时状态。这个例子里，重连时只需获取星标的最新位置。'
                  : 'Channel carries short-lived updates between peers. In this example the remote view needs only the latest position when it reconnects.'}
              </p>
            </div>
          </div>
          <div className="detail-row">
            <span>03</span>
            <div>
              <h3>{zh ? '链上结果' : 'Onchain results'}</h3>
              <p>
                {zh
                  ? '游戏可以在链下同步光标移动，把发放藏品这类需要长期保存的结果交给 Move 合约处理。'
                  : 'A game can leave cursor movements offchain and use a Move contract for lasting outcomes such as awarding a collectible.'}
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
