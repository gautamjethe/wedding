import { invite } from '../config'

// Wavy wax blob outline
function blobPath(cx, cy, r, bumps = 9, amp = 1.8) {
  let d = ''
  const N = 180
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * Math.PI * 2
    const rr = r + Math.sin(a * bumps) * amp + Math.sin(a * 4 + 1) * 1.4 + Math.sin(a * 13 + 2) * 0.7
    const x = cx + Math.cos(a) * rr
    const y = cy + Math.sin(a) * rr
    d += (i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2)
  }
  return d + 'Z'
}

export default function WaxSeal({ size = 120 }) {
  const { first, second } = invite.monogram
  return (
    <svg className="wax-seal" width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <radialGradient id="wax" cx="38%" cy="32%" r="75%">
          <stop offset="0" stopColor="#fffaf1" />
          <stop offset="0.55" stopColor="#f2e3cc" />
          <stop offset="1" stopColor="#d9c09c" />
        </radialGradient>
        <radialGradient id="waxInner" cx="60%" cy="65%" r="70%">
          <stop offset="0" stopColor="#fbf2e3" />
          <stop offset="1" stopColor="#ead7b8" />
        </radialGradient>
        <linearGradient id="goldText" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dc98" />
          <stop offset="0.45" stopColor="#c89a3c" />
          <stop offset="0.7" stopColor="#f1cf7d" />
          <stop offset="1" stopColor="#a87b2a" />
        </linearGradient>
        <filter id="sealShadow" x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#7a5a32" floodOpacity="0.35" />
        </filter>
      </defs>
      <path d={blobPath(60, 60, 50)} fill="url(#wax)" filter="url(#sealShadow)" />
      {/* pressed inner disc */}
      <circle cx="60" cy="60" r="36" fill="url(#waxInner)" stroke="#d7bf98" strokeWidth="1.2" />
      <circle cx="60" cy="60" r="36" fill="none" stroke="#fffaf0" strokeWidth="0.8" transform="translate(-0.8 -0.8)" opacity="0.9" />
      <circle cx="60" cy="60" r="31" fill="none" stroke="#e3cfae" strokeWidth="0.5" strokeDasharray="1 2.2" />
      <g className="seal-mono" fontFamily="'Pinyon Script', cursive" fill="url(#goldText)">
        <text x="47" y="66" fontSize="40" textAnchor="middle">{first}</text>
        <text x="60" y="69" fontSize="13" textAnchor="middle">&amp;</text>
        <text x="73" y="80" fontSize="40" textAnchor="middle">{second}</text>
      </g>
    </svg>
  )
}
