import { invite } from '../config'
import Reveal from './Reveal'
import { Rose, Leaf, Blossom } from './Florals'

function Icon({ type }) {
  const common = { fill: 'none', stroke: 'url(#tlGold)', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg className="tl-icon emboss-gold" viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <linearGradient id="tlGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9c878" />
          <stop offset="0.5" stopColor="#b8862f" />
          <stop offset="1" stopColor="#e2bd6a" />
        </linearGradient>
      </defs>
      {type === 'gate' && (
        <g {...common}>
          <path d="M20 92 L20 40 C20 26 34 22 40 12 C46 22 60 26 60 40 L60 92" />
          <path d="M26 92 L26 42 C26 32 36 28 40 20 C44 28 54 32 54 42 L54 92" />
          <path d="M62 92 L62 52 C62 44 70 40 74 34 C78 40 86 44 86 52 L86 92" />
          <path d="M40 12 L40 6 M74 34 L74 28" />
          <path d="M14 92 H92" />
        </g>
      )}
      {type === 'horse' && (
        <g {...common}>
          <path d="M28 88 L30 62 C22 56 22 44 30 40 L44 40 C48 30 56 20 64 18 L70 12 L72 20 C78 24 80 32 76 36 L68 34 C64 40 64 48 66 54 L70 88" />
          <path d="M40 88 L40 62 M58 88 L58 60" />
          <path d="M30 40 C36 46 52 46 60 40" />
          <circle cx="68" cy="22" r="1.4" fill="#b8862f" />
          <path d="M44 40 C40 30 46 24 52 26" />
        </g>
      )}
      {type === 'garland' && (
        <g {...common}>
          <path d="M18 20 C18 60 48 78 50 78 C52 78 82 60 82 20" />
          {Array.from({ length: 11 }, (_, i) => {
            const t = i / 10
            const x = 18 + t * 64
            const y = 20 + Math.sin(t * Math.PI) * 56
            return <circle key={i} cx={x} cy={y} r="4.5" />
          })}
          <path d="M50 82 L50 94 M46 94 L54 94" />
        </g>
      )}
      {type === 'fire' && (
        <g {...common}>
          <path d="M22 86 L78 86 L70 72 L30 72Z" />
          <path d="M30 72 L26 62 L74 62 L70 72" />
          <path d="M50 58 C38 50 40 38 46 30 C46 38 50 40 52 36 C54 28 50 22 54 14 C64 26 66 40 60 50 C58 54 54 57 50 58Z" />
          <path d="M50 56 C46 52 46 46 50 42 C54 46 54 52 50 56Z" />
        </g>
      )}
      {type === 'dinner' && (
        <g {...common}>
          <circle cx="50" cy="58" r="26" />
          <circle cx="50" cy="58" r="18" />
          <path d="M14 34 L14 50 M10 34 L10 46 C10 50 18 50 18 46 L18 34 M14 50 L14 86" />
          <path d="M86 34 C80 40 80 54 86 58 L86 86" />
        </g>
      )}
    </svg>
  )
}

export default function Timeline() {
  return (
    <section className="timeline">
      <Reveal as="h2" className="script section-title">Wedding Timeline</Reveal>
      <Reveal className="divider" delay={0.1}>
        <svg viewBox="0 0 240 20" aria-hidden="true">
          <path d="M4 10 H100 M140 10 H236" stroke="#c9a05a" strokeWidth="0.8" />
          <circle cx="4" cy="10" r="2" fill="#c9a05a" />
          <circle cx="236" cy="10" r="2" fill="#c9a05a" />
          <path d="M120 3 C126 10 126 10 120 17 C114 10 114 10 120 3Z M104 10 C110 6 114 8 116 10 C114 12 110 14 104 10Z M136 10 C130 6 126 8 124 10 C126 12 130 14 136 10Z" fill="#c9a05a" />
        </svg>
      </Reveal>

      <div className="tl-list">
        <div className="tl-line" />
        {invite.timeline.map((ev, i) => {
          const left = i % 2 === 0
          return (
            <div key={i} className={`tl-item ${left ? 'icon-left' : 'icon-right'}`}>
              <Reveal variant={left ? 'left' : 'right'} className="tl-side tl-art">
                <Icon type={ev.icon} />
              </Reveal>
              <div className="tl-node">
                <svg viewBox="-14 -14 28 28" className="emboss-gold" aria-hidden="true">
                  <Blossom s={1.05} />
                </svg>
              </div>
              <Reveal variant={left ? 'right' : 'left'} className="tl-side tl-text" delay={0.15}>
                <p className="script tl-time">{ev.time}</p>
                <p className="tl-title">{ev.title}</p>
              </Reveal>
            </div>
          )
        })}
      </div>

      <svg className="tl-end emboss-gold" viewBox="-60 -40 120 70" aria-hidden="true">
        <Leaf x={-14} y={6} r={-70} s={1.2} />
        <Leaf x={14} y={6} r={70} s={1.2} />
        <Rose s={0.8} />
      </svg>
    </section>
  )
}
