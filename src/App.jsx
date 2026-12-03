import { useEffect, useRef, useState } from 'react'
import Envelope from './components/Envelope'
import Hero from './components/Hero'
import DateSection from './components/DateSection'
import Invitation from './components/Invitation'
import Timeline from './components/Timeline'
import Finale from './components/Finale'
import MusicButton from './components/MusicButton'

export default function App() {
  const [opened, setOpened] = useState(false)
  const music = useRef(null)

  useEffect(() => {
    document.body.classList.toggle('locked', !opened)
  }, [opened])

  return (
    <div className="stage">
      <main className={`site ${opened ? 'opened' : ''}`}>
        <Hero />
        <DateSection />
        <Invitation />
        <Timeline />
        <Finale />
      </main>
      <Envelope onOpen={() => music.current?.play()} onOpened={() => setOpened(true)} />
      <MusicButton ref={music} visible={opened} />
    </div>
  )
}
