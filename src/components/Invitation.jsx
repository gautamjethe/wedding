import { invite } from '../config'
import Reveal from './Reveal'
import { CornerSpray, Vine } from './Florals'

// Arch-topped card outline in a 340 x 720 box.
const CARD =
  'M20 720 L20 200 C20 150 50 128 80 110 C110 92 140 76 160 40 L170 22 L180 40 C200 76 230 92 260 110 C290 128 320 150 320 200 L320 720Z'

export default function Invitation() {
  return (
    <section className="invitation">
      <Reveal variant="zoom" className="card-wrap">
        <svg className="card-bg" viewBox="0 0 340 720" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <linearGradient id="cardGold" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#ecd090" />
              <stop offset="0.5" stopColor="#c69845" />
              <stop offset="1" stopColor="#e7c678" />
            </linearGradient>
          </defs>
          <path d={CARD} fill="#fbf3e8" className="card-shadow" />
          <path d={CARD} fill="none" stroke="url(#cardGold)" strokeWidth="1.6" />
          <path
            d={CARD}
            fill="none"
            stroke="#e9d3ad"
            strokeWidth="1"
            transform="translate(170 380) scale(0.93 0.96) translate(-170 -380)"
          />
        </svg>
        <svg className="card-florals emboss-gold" viewBox="0 0 340 720" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <Vine x={8} y={720} h={420} s={0.8} />
          <Vine x={332} y={720} h={420} s={0.8} flip />
          <CornerSpray x={30} y={700} s={0.9} r={-10} />
          <CornerSpray x={310} y={700} s={0.9} r={10} flip />
        </svg>

        <div className="card-content">
          <Reveal as="p" className="blessing" delay={0.2}>{invite.blessing}</Reveal>
          <Reveal as="p" className="caps" delay={0.3}>
            You are invited to the<br />{invite.ceremony} of
          </Reveal>
          <Reveal as="h2" className="script name" delay={0.4}>{invite.groom}</Reveal>
          <Reveal as="p" className="caps small" delay={0.5}>
            Son of<br />{invite.groomParents}
          </Reveal>
          <Reveal as="p" className="script with" delay={0.6}>With</Reveal>
          <Reveal as="h2" className="script name" delay={0.7}>{invite.bride}</Reveal>
          <Reveal as="p" className="caps small" delay={0.8}>
            Daughter of<br />{invite.brideParents}
          </Reveal>
          <Reveal as="h3" className="script dear" delay={0.2}>Dear Friends and Family</Reveal>
          <Reveal as="p" className="message" delay={0.35}>{invite.message}</Reveal>
        </div>
      </Reveal>
    </section>
  )
}
