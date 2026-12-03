import { useEffect, useRef, useState } from 'react'

function paintFoil(ctx, w, h) {
  const g = ctx.createLinearGradient(0, 0, w, h)
  g.addColorStop(0, '#f3d58f')
  g.addColorStop(0.3, '#d9ab55')
  g.addColorStop(0.5, '#f8e2a8')
  g.addColorStop(0.75, '#c9963f')
  g.addColorStop(1, '#ecc979')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, w, h)

  // quilted diamond pattern
  const step = w / 5
  ctx.lineWidth = 1
  for (let i = -h; i < w + h; i += step) {
    ctx.strokeStyle = 'rgba(255,245,215,.55)'
    ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i + h, h); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(i + h, 0); ctx.lineTo(i, h); ctx.stroke()
    ctx.strokeStyle = 'rgba(140,95,30,.25)'
    ctx.beginPath(); ctx.moveTo(i + 1.5, 0); ctx.lineTo(i + h + 1.5, h); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(i + h + 1.5, 0); ctx.lineTo(i + 1.5, h); ctx.stroke()
  }
  // glitter
  for (let i = 0; i < 90; i++) {
    ctx.fillStyle = `rgba(255,252,235,${Math.random() * 0.8})`
    ctx.fillRect(Math.random() * w, Math.random() * h, 1.2, 1.2)
  }
}

export default function ScratchCard({ value, label, onReveal }) {
  const canvasRef = useRef(null)
  const drawing = useRef(false)
  const last = useRef(null)
  const moves = useRef(0)
  const [revealed, setRevealed] = useState(false)
  const done = useRef(false)

  useEffect(() => {
    const c = canvasRef.current
    const dpr = window.devicePixelRatio || 1
    const { width, height } = c.getBoundingClientRect()
    c.width = width * dpr
    c.height = height * dpr
    const ctx = c.getContext('2d', { willReadFrequently: true })
    ctx.scale(dpr, dpr)
    paintFoil(ctx, width, height)
  }, [])

  const point = (e) => {
    const r = canvasRef.current.getBoundingClientRect()
    return { x: e.clientX - r.left, y: e.clientY - r.top }
  }

  const scratch = (p) => {
    const ctx = canvasRef.current.getContext('2d')
    ctx.globalCompositeOperation = 'destination-out'
    ctx.strokeStyle = '#000' // must be opaque, or each pass only thins the foil
    ctx.lineCap = 'round'
    ctx.lineJoin = 'round'
    ctx.lineWidth = 40
    ctx.beginPath()
    const from = last.current || p
    ctx.moveTo(from.x, from.y)
    ctx.lineTo(p.x, p.y)
    ctx.stroke()
    last.current = p
    if (++moves.current % 2 === 0) check()
  }

  const check = () => {
    const c = canvasRef.current
    const data = c.getContext('2d').getImageData(0, 0, c.width, c.height).data
    let clear = 0
    const stride = 4 * 16
    for (let i = 3; i < data.length; i += stride) if (data[i] === 0) clear++
    if (clear / (data.length / stride) > 0.2 && !done.current) {
      done.current = true
      setRevealed(true)
      onReveal?.()
    }
  }

  return (
    <div className={`scratch ${revealed ? 'revealed' : ''}`}>
      <div className="scratch-card">
        <span className={`scratch-value ${value.length > 5 ? 'long' : ''}`}>{value}</span>
        <canvas
          ref={canvasRef}
          onPointerDown={(e) => {
            drawing.current = true
            last.current = null
            e.currentTarget.setPointerCapture(e.pointerId)
            scratch(point(e))
          }}
          onPointerMove={(e) => drawing.current && scratch(point(e))}
          onPointerUp={() => { drawing.current = false; check() }}
          onPointerCancel={() => (drawing.current = false)}
        />
      </div>
      <span className="scratch-label">{label}</span>
    </div>
  )
}
