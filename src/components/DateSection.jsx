import { useState } from 'react'
import { invite } from '../config'
import ScratchCard from './ScratchCard'
import Reveal from './Reveal'

export default function DateSection() {
  const [count, setCount] = useState(0)
  const all = count >= 3
  const { day, month, year } = invite.date

  return (
    <section className="date-section">
      <Reveal as="h2" className="script section-title">The Date</Reveal>
      <Reveal as="p" className="hint" delay={0.15}>
        <span className="star">✦</span> Scratch to reveal the date <span className="star">✦</span>
      </Reveal>
      <Reveal className="scratch-row" delay={0.3}>
        <ScratchCard value={day} label="Day" onReveal={() => setCount((c) => c + 1)} />
        <ScratchCard value={month} label="Month" onReveal={() => setCount((c) => c + 1)} />
        <ScratchCard value={year} label="Year" onReveal={() => setCount((c) => c + 1)} />
      </Reveal>
      <p className={`save-date script ${all ? 'show' : ''}`}>Save the Date</p>
      {all && (
        <div className="burst" aria-hidden="true">
          {Array.from({ length: 28 }, (_, i) => (
            <i key={i} style={{ '--a': `${(360 / 28) * i}deg`, '--d': `${60 + (i % 4) * 22}px`, animationDelay: `${(i % 5) * 0.04}s` }} />
          ))}
        </div>
      )}
    </section>
  )
}
