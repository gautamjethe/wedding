// Hand-built SVG botanicals. Colours come from CSS vars (--fl-fill, --fl-line,
// --fl-deep) so the same art can be rendered embossed-cream or gold-foil.

const PETAL = 'M0 0 C-9 -6 -11 -18 0 -23 C11 -18 9 -6 0 0Z'
const LEAF = 'M0 0 C5 -6 5 -15 0 -22 C-5 -15 -5 -6 0 0Z'

export function Rose({ x = 0, y = 0, s = 1, r = 0 }) {
  const ring = (n, scale, offset) =>
    Array.from({ length: n }, (_, i) => (
      <path
        key={`${scale}-${i}`}
        className="pt"
        d={PETAL}
        transform={`rotate(${(360 / n) * i + offset}) scale(${scale})`}
      />
    ))
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {ring(9, 1, 0)}
      {ring(7, 0.74, 20)}
      {ring(6, 0.5, 8)}
      {ring(5, 0.3, 30)}
      <circle className="pt-deep" r="2.6" />
      <path className="ln" d="M-2 -1 C0 -4 3 -2 2 1 C1 3 -2 2 -1 0" />
    </g>
  )
}

export function Blossom({ x = 0, y = 0, s = 1, r = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      {Array.from({ length: 5 }, (_, i) => (
        <ellipse key={i} className="pt" cx="0" cy="-6" rx="4" ry="6.5" transform={`rotate(${i * 72})`} />
      ))}
      <circle className="pt-deep" r="2" />
    </g>
  )
}

export function Leaf({ x = 0, y = 0, s = 1, r = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path className="pt" d={LEAF} />
      <path className="ln" d="M0 -1 L0 -19" />
      <path className="ln" d="M0 -6 L-3 -9 M0 -6 L3 -9 M0 -11 L-2.5 -14 M0 -11 L2.5 -14" />
    </g>
  )
}

export function Bud({ x = 0, y = 0, s = 1, r = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path className="ln" d="M0 0 L0 -10" />
      <ellipse className="pt" cx="0" cy="-13" rx="3" ry="4.5" />
      <path className="pt" d="M0 -9 C-4 -10 -4 -14 -3 -16 M0 -9 C4 -10 4 -14 3 -16" />
    </g>
  )
}

/** Fern-like sprig: a curving stem with alternating tiny leaves. */
export function Sprig({ x = 0, y = 0, s = 1, r = 0, n = 6 }) {
  const leaves = []
  for (let i = 1; i <= n; i++) {
    const t = i / (n + 1)
    const ly = -t * 60
    const lx = Math.sin(t * 2.2) * 8
    leaves.push(<Leaf key={`l${i}`} x={lx} y={ly} s={0.42 - t * 0.15} r={i % 2 ? -55 : 55} />)
  }
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path className="ln stem" d="M0 0 C4 -20 10 -40 6 -64" />
      {leaves}
      <Bud x={6} y={-62} s={0.6} r={10} />
    </g>
  )
}

/** A full bouquet centred at (0,0), roughly 220 x 170. */
export function Bouquet({ x = 0, y = 0, s = 1, r = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <Sprig x={-30} y={10} r={-60} s={1.1} />
      <Sprig x={30} y={10} r={60} s={1.1} />
      <Sprig x={-10} y={-10} r={-20} s={0.9} />
      <Sprig x={10} y={-10} r={20} s={0.9} />
      <Sprig x={-40} y={30} r={-110} s={0.9} />
      <Sprig x={40} y={30} r={110} s={0.9} />
      {[-150, -120, -40, -70, 150, 120, 40, 70, 180, 0].map((a, i) => (
        <Leaf key={i} x={Math.sin((a * Math.PI) / 180) * 34} y={-Math.cos((a * Math.PI) / 180) * 30} r={a} s={1.25} />
      ))}
      <Rose x={-40} y={6} s={0.72} r={20} />
      <Rose x={40} y={6} s={0.72} r={-15} />
      <Blossom x={-22} y={-30} s={0.9} />
      <Blossom x={24} y={-30} s={0.9} r={20} />
      <Blossom x={-62} y={-14} s={0.7} />
      <Blossom x={62} y={-14} s={0.7} />
      <Bud x={-12} y={-42} s={1} r={-15} />
      <Bud x={12} y={-42} s={1} r={15} />
      <Rose x={0} y={0} s={1.25} />
      <Blossom x={-20} y={34} s={0.8} />
      <Blossom x={20} y={34} s={0.8} />
      <Rose x={0} y={40} s={0.55} />
    </g>
  )
}

/** Vertical climbing vine, ~ 50 wide x `h` tall, starting at (0,0) going up. */
export function Vine({ x = 0, y = 0, s = 1, r = 0, h = 320, flip = false }) {
  const items = []
  const steps = Math.floor(h / 28)
  for (let i = 0; i < steps; i++) {
    const yy = -i * 28 - 10
    const xx = Math.sin(i * 0.9) * 6
    const side = i % 2 ? 1 : -1
    items.push(<Leaf key={`a${i}`} x={xx} y={yy} r={side * 60} s={0.75} />)
    if (i % 3 === 0) items.push(<Blossom key={`b${i}`} x={xx + side * 14} y={yy - 8} s={0.75} r={i * 20} />)
    else if (i % 3 === 1) items.push(<Bud key={`c${i}`} x={xx - side * 4} y={yy - 2} r={-side * 40} s={0.8} />)
    else items.push(<Leaf key={`d${i}`} x={xx} y={yy - 6} r={-side * 35} s={0.55} />)
  }
  let d = 'M0 0'
  for (let i = 1; i <= steps; i++) d += ` L${Math.sin(i * 0.9) * 6} ${-i * 28}`
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <path className="ln stem" d={d} />
      {items}
      <Rose x={0} y={-h * 0.45} s={0.5} />
      <Rose x={2} y={-h * 0.85} s={0.42} r={40} />
    </g>
  )
}

/** Corner spray used on the inner pages (hero corners, card corners). */
export function CornerSpray({ x = 0, y = 0, s = 1, r = 0, flip = false }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${flip ? -s : s} ${s})`}>
      <Sprig x={0} y={0} r={20} s={1.3} />
      <Sprig x={10} y={0} r={60} s={1.1} />
      <Sprig x={0} y={0} r={-15} s={1} />
      <Leaf x={20} y={-10} r={70} s={1.3} />
      <Leaf x={-6} y={-16} r={-30} s={1.2} />
      <Rose x={14} y={-14} s={0.95} />
      <Rose x={46} y={-4} s={0.6} r={30} />
      <Blossom x={-8} y={-44} s={0.8} />
      <Blossom x={60} y={-30} s={0.7} />
    </g>
  )
}
