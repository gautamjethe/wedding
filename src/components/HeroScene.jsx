// Illustrated backdrop: a decorated wedding hall with a floral stage, chandeliers
// and an aisle lined with chairs. Pure SVG so it scales crisply.

const FLOWERS = ['#fffaf0', '#f3c9b4', '#eeb95c', '#f8e0cf']

/** A string of flowers following a list of [x, y] points. */
function Flowers({ points, r = 3 }) {
  return points.map(([x, y], i) => (
    <g key={i}>
      <circle cx={x} cy={y} r={r + (i % 3) * 0.5} fill={FLOWERS[i % FLOWERS.length]} stroke="#d3a560" strokeWidth="0.3" />
      <circle cx={x} cy={y} r={r * 0.3} fill="#c99445" opacity="0.7" />
    </g>
  ))
}

function Chandelier({ x, y, s = 1, chain = 150 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <circle r="26" fill="url(#lampGlow)" className="lamp-glow" />
      <path d={`M0 ${-chain} V-10`} stroke="#c79a4c" strokeWidth="0.8" />
      <path d="M0 -10 C-4 -2 -14 0 -16 -5 M0 -10 C4 -2 14 0 16 -5 M0 -10 C-2 0 -7 2 -8 -3 M0 -10 C2 0 7 2 8 -3 M0 -10 V6" fill="none" stroke="#b98a3c" strokeWidth="1.1" />
      {[-16, -8, 0, 8, 16].map((cx) => (
        <g key={cx}>
          <ellipse cx={cx} cy="-8" rx="1.5" ry="2.8" fill="#fffbe6" />
          <circle cx={cx} cy={4 - Math.abs(cx) / 5} r="1" fill="#f0cf85" />
        </g>
      ))}
    </g>
  )
}

function Chair({ x, y, s }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-7 0 V16 M7 0 V16" stroke="#c19550" strokeWidth="1.4" />
      <path d="M-7 2 V-16 Q0 -22 7 -16 V2Z" fill="#fff8ec" stroke="#cfa765" strokeWidth="0.8" />
      <path d="M-7 -7 H7 V-4 H-7Z" fill="#e3b765" />
      <path d="M0 -5.5 L-4 -9 V-2Z M0 -5.5 L4 -9 V-2Z" fill="#d09f49" />
    </g>
  )
}

function Hall() {
  const stageArch = Array.from({ length: 25 }, (_, i) => {
    const a = Math.PI * (i / 24)
    return [150 - Math.cos(a) * 43, 224 - Math.sin(a) * 25]
  })
  const stagePosts = Array.from({ length: 10 }, (_, i) => 229 + i * 5.5)
  return (
    <g>
      {/* ceiling: flat panels receding to the back wall */}
      <path d="M0 0 H300 L222 110 H78Z" fill="#f7e8cf" />
      <path d="M0 0 L78 110 M75 0 L114 110 M225 0 L186 110 M300 0 L222 110 M27 38 H273 M53 75 H247 M78 110 H222" stroke="#e2c595" strokeWidth="0.8" fill="none" />

      {/* side walls and back wall */}
      <path d="M0 0 L78 110 V284 L0 400Z M300 0 L222 110 V284 L300 400Z" fill="#ecd5b0" />
      <rect x="78" y="110" width="144" height="174" fill="url(#wall)" />
      <path d="M78 116 H222" stroke="#e8cfa3" strokeWidth="0.8" />

      {/* square wall pillars */}
      {[84, 208].map((x) => (
        <g key={x}>
          <rect x={x} y="116" width="8" height="168" fill="#fbf1df" stroke="#dcbd89" strokeWidth="0.5" />
          <rect x={x - 2} y="116" width="12" height="5" fill="#e5c58d" />
          <rect x={x - 2} y="278" width="12" height="6" fill="#e5c58d" />
        </g>
      ))}

      {/* draped stage backdrop */}
      <path d="M107 284 V224 A43 25 0 0 1 193 224 V284Z" fill="#fff6e8" />
      {[115, 124, 133, 142, 151, 160, 169, 178, 187].map((x) => (
        <path key={x} d={`M150 199 Q${x} 225 ${x} 284`} fill="none" stroke="#e6c99c" strokeWidth="0.8" />
      ))}
      <path d="M107 224 Q114 258 107 284 H118 Q126 248 150 200 Q118 202 107 224Z M193 224 Q186 258 193 284 H182 Q174 248 150 200 Q182 202 193 224Z" fill="#e9bfa6" opacity="0.65" />
      <Flowers points={stageArch} />
      <Flowers points={stagePosts.flatMap((y) => [[107, y], [193, y]])} r={2.6} />

      {/* stage platform */}
      <path d="M98 280 H202 L208 288 H92Z" fill="#f9ead0" />
      <path d="M92 288 H208 V294 H92Z" fill="#d9b271" />

      {/* short chain so it does not run through the names */}
      <Chandelier x={150} y={188} s={0.75} chain={14} />
      <Chandelier x={100} y={186} s={0.5} />
      <Chandelier x={200} y={186} s={0.5} />
    </g>
  )
}

function Couple() {
  return (
    <g className="couple">
      {/* bride's long veil / train flowing behind */}
      <path
        d="M168 252 C182 262 186 300 192 340 C198 372 214 396 262 420 L150 420 C156 380 158 330 158 290 C158 270 160 256 168 252Z"
        fill="url(#veil)"
        opacity="0.9"
      />
      {/* bride lehenga */}
      <path d="M158 300 C150 330 142 370 140 404 L196 404 C192 370 184 330 176 300Z" fill="url(#lehenga)" />
      {/* bride torso */}
      <path d="M158 276 C156 288 157 296 158 302 L176 302 C177 294 177 286 175 276 C170 272 162 272 158 276Z" fill="#e8c58a" />
      {/* bride head, mostly covered by the dupatta */}
      <rect x="164" y="266" width="5" height="8" fill="#d9b48a" />
      <ellipse cx="166.5" cy="262" rx="6" ry="6.8" fill="#4a2e1d" />
      <path d="M158 272 C156 258 160 250 167 249 C174 250 178 258 176 272 C172 266 162 266 158 272Z" fill="url(#veil)" />
      <path d="M158 270 C162 262 172 262 176 270" stroke="#e3bd75" strokeWidth="1" fill="none" />
      {/* embroidery sparkle on lehenga */}
      {Array.from({ length: 22 }, (_, i) => (
        <circle key={i} cx={146 + ((i * 37) % 46)} cy={320 + ((i * 23) % 80)} r="0.9" fill="#fff6dc" opacity="0.85" />
      ))}

      {/* groom sherwani */}
      <path d="M118 276 C114 300 112 330 114 350 L148 350 C150 330 150 300 146 276 C138 271 126 271 118 276Z" fill="url(#sherwani)" />
      {/* groom legs */}
      <rect x="120" y="348" width="9" height="52" fill="#efe0c4" />
      <rect x="134" y="348" width="9" height="52" fill="#e9d6b6" />
      {/* arm reaching to bride */}
      <path d="M144 282 C152 290 156 296 160 300" stroke="#e3c58f" strokeWidth="6" strokeLinecap="round" fill="none" />
      {/* groom head + safa (turban) */}
      <rect x="129.5" y="266" width="5.5" height="8" fill="#c99f74" />
      <ellipse cx="132" cy="262" rx="6.4" ry="7" fill="#3f281a" />
      <path d="M124.5 262 C123 251 129 247 132.5 247 C137 247 142 251 139.8 262 C136 258 128 258 124.5 262Z" fill="#dcae62" />
      <path d="M125 257 C129 254 136 254 140 257 M125.5 253 C129 250 136 250 139.5 253" stroke="#f3d79c" strokeWidth="0.8" fill="none" />
      <path d="M126 262 C122 270 120 282 121 296" stroke="#dcae62" strokeWidth="3" strokeLinecap="round" fill="none" />
      {/* sherwani buttons / embroidery */}
      <path d="M131 280 L131 348" stroke="#f6e6c3" strokeWidth="0.8" opacity="0.8" />
    </g>
  )
}

export default function HeroScene() {
  return (
    <svg className="hero-scene" viewBox="0 0 300 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fbeed9" />
          <stop offset="1" stopColor="#efd5a9" />
        </linearGradient>
        <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ebd0a4" />
          <stop offset="1" stopColor="#f5e4c8" />
        </linearGradient>
        <radialGradient id="lampGlow">
          <stop offset="0" stopColor="#fff6cf" stopOpacity="0.95" />
          <stop offset="1" stopColor="#ffe3a0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="veil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fbecd0" stopOpacity="0.95" />
          <stop offset="1" stopColor="#e7c690" stopOpacity="0.6" />
        </linearGradient>
        <linearGradient id="lehenga" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e9c486" />
          <stop offset="1" stopColor="#c99a52" />
        </linearGradient>
        <linearGradient id="sherwani" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6e8cc" />
          <stop offset="1" stopColor="#dcc092" />
        </linearGradient>
      </defs>

      {/* polished floor and aisle carpet */}
      <rect y="284" width="300" height="136" fill="url(#floor)" />
      <Hall />
      <path d="M130 294 H170 L222 420 H78Z" fill="#e6b9a0" opacity="0.75" />
      <path d="M130 294 L78 420 M170 294 L222 420" stroke="#cf9f50" strokeWidth="1.4" />

      {/* guest chairs either side of the aisle */}
      {[[306, 0.5, 45], [324, 0.65, 52], [348, 0.82, 60], [380, 1.02, 72]].map(([y, s, dx]) => (
        <g key={y}>
          <Chair x={150 - dx} y={y} s={s} />
          <Chair x={150 + dx} y={y} s={s} />
          <Chair x={150 - dx - 18 * s} y={y} s={s} />
          <Chair x={150 + dx + 18 * s} y={y} s={s} />
        </g>
      ))}

      <Couple />
    </svg>
  )
}
