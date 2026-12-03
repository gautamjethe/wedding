import { useState } from 'react'
import WaxSeal from './WaxSeal'
import { Bouquet, Vine, Sprig, Blossom } from './Florals'

const VB = '0 0 390 844'

// Each flap's artwork is drawn twice: once embossed cream, once in gold foil
// that is revealed by a travelling shimmer mask.
function FlapArt({ children, delay = 0 }) {
  return (
    <>
      <svg className="flap-art emboss" viewBox={VB} preserveAspectRatio="xMidYMid slice">
        {children}
      </svg>
      <svg
        className="flap-art gold-foil shimmer"
        viewBox={VB}
        preserveAspectRatio="xMidYMid slice"
        style={{ animationDelay: `${delay}s` }}
      >
        {children}
      </svg>
    </>
  )
}

const SPARKS = [
  [18, 14], [80, 22], [12, 62], [86, 70], [30, 88], [72, 84], [64, 12], [22, 36],
]

export default function Envelope({ onOpen, onOpened }) {
  const [state, setState] = useState('closed') // closed | opening | gone

  const open = () => {
    if (state !== 'closed') return
    setState('opening')
    onOpen?.()
    setTimeout(() => {
      setState('gone')
      onOpened?.()
    }, 2600)
  }

  if (state === 'gone') return null

  return (
    <div className={`envelope ${state}`} onClick={open} role="button" aria-label="Open invitation">
      <div className="env-back">
        <div className="env-light" />
        <div className="env-rays" />
      </div>

      <div className="flap-wrap left">
        <div className="flap">
          <FlapArt delay={0.4}>
            <Vine x={44} y={760} h={560} />
            <Sprig x={30} y={300} r={30} />
            <Blossom x={70} y={450} s={0.8} />
          </FlapArt>
        </div>
      </div>

      <div className="flap-wrap right">
        <div className="flap">
          <FlapArt delay={0.9}>
            <Vine x={346} y={760} h={560} flip />
            <Sprig x={360} y={300} r={-30} />
            <Blossom x={320} y={450} s={0.8} />
          </FlapArt>
        </div>
      </div>

      <div className="flap-wrap bottom">
        <div className="flap">
          <FlapArt delay={1.4}>
            <Bouquet x={195} y={655} s={1.3} />
            <Sprig x={130} y={790} r={-70} s={0.9} />
            <Sprig x={260} y={790} r={70} s={0.9} />
          </FlapArt>
        </div>
      </div>

      <div className="flap-wrap top">
        <div className="flap">
          <FlapArt delay={0}>
            <Bouquet x={195} y={145} s={1.3} />
            <Sprig x={120} y={70} r={-80} s={0.8} />
            <Sprig x={270} y={70} r={80} s={0.8} />
          </FlapArt>
        </div>
        <div className="seal-holder">
          <div className="seal-glow" />
          <WaxSeal size={118} />
        </div>
      </div>

      {SPARKS.map(([x, y], i) => (
        <span key={i} className="spark" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.55}s` }}>
          ✦
        </span>
      ))}

      <p className="tap-hint">Tap the seal to open</p>
      <div className="flash" />
    </div>
  )
}
