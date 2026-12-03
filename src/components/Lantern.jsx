export default function Lantern({ style, delay = 0, size = 34 }) {
  return (
    <div className="lantern" style={{ ...style, animationDelay: `${delay}s` }}>
      <svg width={size} height={size * 2.6} viewBox="0 0 40 104" aria-hidden="true">
        <defs>
          <radialGradient id="flame" cx="50%" cy="60%" r="50%">
            <stop offset="0" stopColor="#fff6d0" />
            <stop offset="0.5" stopColor="#ffd27a" />
            <stop offset="1" stopColor="#e09a3a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="brass" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#a8792c" />
            <stop offset="0.5" stopColor="#f2d08a" />
            <stop offset="1" stopColor="#a8792c" />
          </linearGradient>
        </defs>
        <line x1="20" y1="0" x2="20" y2="24" stroke="#c9a25a" strokeWidth="1" />
        <circle cx="20" cy="26" r="3" fill="none" stroke="url(#brass)" strokeWidth="1.5" />
        <path d="M10 38 Q20 24 30 38Z" fill="url(#brass)" />
        <rect x="9" y="38" width="22" height="4" fill="url(#brass)" />
        <path d="M10 42 L8 72 Q20 80 32 72 L30 42Z" fill="#fde9bf" opacity="0.55" />
        <circle className="flame" cx="20" cy="58" r="13" fill="url(#flame)" />
        <path d="M10 42 L8 72 M30 42 L32 72 M20 42 L20 76 M14 42 L13 74 M26 42 L27 74" stroke="url(#brass)" strokeWidth="1.2" />
        <path d="M8 72 Q20 82 32 72 L30 78 Q20 86 10 78Z" fill="url(#brass)" />
        <path d="M17 84 L20 98 L23 84Z" fill="url(#brass)" />
      </svg>
    </div>
  )
}
