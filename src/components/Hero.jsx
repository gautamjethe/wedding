import { invite } from '../config'
import HeroScene from './HeroScene'
import Lantern from './Lantern'
import { CornerSpray, Bouquet } from './Florals'

// Cusped Mughal-style arch opening, in a 390 x 844 frame.
const ARCH =
  'M58 844 L58 330 C58 262 98 232 132 206 C160 184 182 160 195 112 C208 160 230 184 258 206 C292 232 332 262 332 330 L332 844 Z'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-scene-wrap">
        {invite.heroImage ? (
          <img className="hero-scene" src={invite.heroImage} alt="" />
        ) : (
          <HeroScene />
        )}
        <div className="hero-rays" />
        <div className="motes">
          {Array.from({ length: 18 }, (_, i) => (
            <span key={i} style={{ left: `${(i * 53) % 100}%`, animationDelay: `${(i * 0.73) % 8}s`, animationDuration: `${7 + (i % 5)}s` }} />
          ))}
        </div>
      </div>

      <svg className="hero-frame" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="frameFill" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#f7ead7" />
            <stop offset="0.5" stopColor="#efdcc0" />
            <stop offset="1" stopColor="#e6cba4" />
          </linearGradient>
          <linearGradient id="goldLine" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#f3d692" />
            <stop offset="0.5" stopColor="#c4943e" />
            <stop offset="1" stopColor="#e9c779" />
          </linearGradient>
          <pattern id="jali" width="14" height="14" patternUnits="userSpaceOnUse">
            <path d="M7 0 L14 7 L7 14 L0 7Z" fill="none" stroke="#d9b980" strokeWidth="0.6" />
            <circle cx="7" cy="7" r="1.3" fill="#e5c993" />
          </pattern>
        </defs>
        <path d={`M0 0 H390 V844 H0Z ${ARCH}`} fillRule="evenodd" fill="url(#frameFill)" />
        {/* pillars with jali screens */}
        <rect x="14" y="360" width="30" height="484" fill="url(#jali)" opacity="0.8" />
        <rect x="346" y="360" width="30" height="484" fill="url(#jali)" opacity="0.8" />
        <path d={ARCH} fill="none" stroke="url(#goldLine)" strokeWidth="2.2" />
        <path d={ARCH} fill="none" stroke="url(#goldLine)" strokeWidth="0.8" transform="translate(195 478) scale(1.045 1.02) translate(-195 -478)" opacity="0.8" />
        <g className="frame-florals emboss-gold">
          <CornerSpray x={20} y={120} s={1.2} r={150} />
          <CornerSpray x={370} y={120} s={1.2} r={-150} flip />
          <Bouquet x={30} y={800} s={0.8} r={20} />
          <Bouquet x={360} y={800} s={0.8} r={-20} />
        </g>
      </svg>

      <Lantern style={{ left: '12%', top: '35%' }} delay={0} />
      <Lantern style={{ right: '12%', top: '35%' }} delay={0.8} />
      <Lantern style={{ left: '4%', top: '24%' }} delay={1.4} size={24} />
      <Lantern style={{ right: '4%', top: '24%' }} delay={0.3} size={24} />

      <div className="hero-text">
        <p className="ht ht-1">Welcome to the</p>
        <p className="ht ht-2 script">{invite.ceremony}</p>
        <p className="ht ht-3">of</p>
        <h1 className="ht ht-4 script">
          {invite.groom}
          <span className="amp">&amp;</span>
          <span className="bride">{invite.bride}</span>
        </h1>
      </div>

      <div className="scroll-down">
        <span className="script">Scroll down</span>
        <svg width="16" height="10" viewBox="0 0 16 10"><path d="M1 1 L8 8 L15 1" fill="none" stroke="#b88a3e" strokeWidth="1.4" /></svg>
      </div>
    </section>
  )
}
