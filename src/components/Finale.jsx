import { useEffect, useState } from 'react'
import { invite } from '../config'
import Reveal from './Reveal'
import { Bouquet } from './Florals'

function useCountdown(iso) {
  const target = new Date(iso).getTime()
  const [now, setNow] = useState(Date.now())
  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(t)
  }, [])
  const diff = Math.max(0, target - now)
  return {
    Days: Math.floor(diff / 864e5),
    Hours: Math.floor((diff / 36e5) % 24),
    Minutes: Math.floor((diff / 6e4) % 60),
    Seconds: Math.floor((diff / 1e3) % 60),
  }
}

export default function Finale() {
  const cd = useCountdown(invite.dateISO)
  return (
    <section className="finale">
      <Reveal as="h2" className="script section-title">The Venue</Reveal>
      <Reveal className="venue" delay={0.1}>
        <p className="venue-name">{invite.venue.name}</p>
        <p className="venue-addr">{invite.venue.address}</p>
        <a className="btn-gold" href={invite.venue.mapUrl} target="_blank" rel="noreferrer">
          View on Map
        </a>
      </Reveal>

      <Reveal as="h2" className="script section-title" delay={0.1}>Counting Down</Reveal>
      <Reveal className="countdown" delay={0.2}>
        {Object.entries(cd).map(([k, v]) => (
          <div key={k} className="cd-box">
            <span className="cd-num">{String(v).padStart(2, '0')}</span>
            <span className="cd-label">{k}</span>
          </div>
        ))}
      </Reveal>

      <Reveal variant="zoom" className="thanks">
        <svg viewBox="-110 -70 220 130" className="emboss-gold" aria-hidden="true">
          <Bouquet s={0.75} />
        </svg>
        <p className="script thanks-title">With love,</p>
        <p className="script thanks-names">
          {invite.groom} &amp; {invite.bride}
        </p>
        <p className="caps small">We can't wait to celebrate with you</p>
      </Reveal>

      <footer className="credit">
        Crafted with <span className="heart" aria-label="love">❤</span> by <strong>Gautam & Ajay</strong>
      </footer>
    </section>
  )
}
