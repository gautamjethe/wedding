// Illustrated backdrop: a palace at golden hour over still water, the couple
// walking away from the viewer. Pure SVG so it scales crisply.

function Palace() {
  return (
    <g>
      {/* outer minarets */}
      {[40, 260].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="150" width="8" height="110" fill="url(#stone)" />
          <rect x={x - 6} y="185" width="12" height="3" fill="#e9d2ad" />
          <rect x={x - 6} y="220" width="12" height="3" fill="#e9d2ad" />
          <path d={`M${x - 6} 152 Q${x} 132 ${x + 6} 152Z`} fill="url(#stone)" />
          <path d={`M${x} 132 L${x} 124`} stroke="#d8b878" strokeWidth="1" />
        </g>
      ))}
      {/* inner minarets */}
      {[88, 212].map((x) => (
        <g key={x}>
          <rect x={x - 3.5} y="170" width="7" height="90" fill="url(#stone)" />
          <path d={`M${x - 5} 172 Q${x} 156 ${x + 5} 172Z`} fill="url(#stone)" />
        </g>
      ))}
      {/* main body */}
      <rect x="95" y="200" width="110" height="60" fill="url(#stone)" />
      <rect x="60" y="222" width="180" height="38" fill="url(#stone)" />
      {/* arches on the facade */}
      <path d="M135 260 L135 228 Q150 205 165 228 L165 260Z" fill="#e3c69a" opacity="0.7" />
      {[75, 100, 190, 215].map((x) => (
        <path key={x} d={`M${x} 258 L${x} 240 Q${x + 6} 230 ${x + 12} 240 L${x + 12} 258Z`} fill="#e6cda5" opacity="0.65" />
      ))}
      {/* side domes */}
      {[112, 188].map((x) => (
        <g key={x}>
          <rect x={x - 12} y="188" width="24" height="12" fill="url(#stone)" />
          <path d={`M${x - 13} 189 C${x - 14} 175 ${x - 4} 168 ${x} 162 C${x + 4} 168 ${x + 14} 175 ${x + 13} 189Z`} fill="url(#dome)" />
        </g>
      ))}
      {/* main onion dome */}
      <rect x="126" y="176" width="48" height="26" fill="url(#stone)" />
      <path d="M122 178 C112 150 135 128 150 112 C165 128 188 150 178 178Z" fill="url(#dome)" />
      <path d="M150 112 L150 98" stroke="#d6b26a" strokeWidth="1.4" />
      <circle cx="150" cy="104" r="2" fill="#e6c27a" />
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
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6e3c7" />
          <stop offset="0.45" stopColor="#f9dcae" />
          <stop offset="0.62" stopColor="#fbeedb" />
          <stop offset="1" stopColor="#f2dcc0" />
        </linearGradient>
        <radialGradient id="sun" cx="50%" cy="38%" r="45%">
          <stop offset="0" stopColor="#fff8e6" stopOpacity="1" />
          <stop offset="0.35" stopColor="#ffe6b0" stopOpacity="0.8" />
          <stop offset="1" stopColor="#ffe6b0" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stone" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7ead6" />
          <stop offset="1" stopColor="#e8cfa9" />
        </linearGradient>
        <linearGradient id="dome" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff7ea" />
          <stop offset="1" stopColor="#e6cca3" />
        </linearGradient>
        <linearGradient id="water" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f4dfc0" />
          <stop offset="1" stopColor="#ecd3ae" />
        </linearGradient>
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
        <filter id="soft"><feGaussianBlur stdDeviation="1.4" /></filter>
        <filter id="haze"><feGaussianBlur stdDeviation="0.6" /></filter>
      </defs>

      <rect width="300" height="420" fill="url(#sky)" />
      <circle cx="150" cy="150" r="170" fill="url(#sun)" className="sun-pulse" />

      <g filter="url(#haze)" opacity="1">
        <Palace />
      </g>

      {/* water */}
      <rect y="260" width="300" height="160" fill="url(#water)" />
      <g transform="translate(0 520) scale(1 -1)" opacity="0.32" filter="url(#soft)">
        <Palace />
      </g>
      {[275, 290, 310, 335].map((y, i) => (
        <rect key={y} className="ripple" x={60 - i * 10} y={y} width={180 + i * 20} height="0.8" fill="#fff8ea" opacity="0.6" style={{ animationDelay: `${i * 0.7}s` }} />
      ))}
      {/* walkway */}
      <path d="M135 262 L165 262 L230 420 L70 420Z" fill="#f8ecd8" opacity="0.7" />

      <Couple />
      {/* reflection of couple */}
      <g transform="translate(0 808) scale(1 -1)" opacity="0.18" filter="url(#soft)">
        <Couple />
      </g>
    </svg>
  )
}
