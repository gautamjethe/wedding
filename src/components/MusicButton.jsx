import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react'
import { invite } from '../config'

// Soft music-box melody generated with WebAudio — used when no mp3 is provided.
function createMusicBox() {
  const Ctx = window.AudioContext || window.webkitAudioContext
  const ctx = new Ctx()
  const master = ctx.createGain()
  master.gain.value = 0.18
  const delay = ctx.createDelay()
  delay.delayTime.value = 0.38
  const fb = ctx.createGain()
  fb.gain.value = 0.32
  delay.connect(fb).connect(delay)
  master.connect(ctx.destination)
  delay.connect(ctx.destination)
  master.connect(delay)

  // D major, gentle lullaby-like phrase (MIDI notes)
  const melody = [74, 78, 81, 78, 76, 74, 73, 74, 76, 78, 76, 73, 71, 73, 74, 0,
                  74, 78, 81, 83, 81, 78, 76, 78, 81, 79, 78, 76, 74, 73, 74, 0]
  const bass = [50, 57, 54, 57, 47, 54, 50, 57]
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12)
  const beat = 0.42
  let step = 0
  let next = ctx.currentTime + 0.1

  const pluck = (m, t, vol, dur) => {
    if (!m) return
    const o = ctx.createOscillator()
    const o2 = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = 'sine'
    o2.type = 'triangle'
    o.frequency.value = hz(m)
    o2.frequency.value = hz(m) * 2
    const g2 = ctx.createGain()
    g2.gain.value = 0.15
    o.connect(g)
    o2.connect(g2).connect(g)
    g.connect(master)
    g.gain.setValueAtTime(0, t)
    g.gain.linearRampToValueAtTime(vol, t + 0.01)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    o.start(t); o2.start(t)
    o.stop(t + dur + 0.05); o2.stop(t + dur + 0.05)
  }

  const timer = setInterval(() => {
    while (next < ctx.currentTime + 0.5) {
      pluck(melody[step % melody.length], next, 0.5, 1.6)
      if (step % 2 === 0) pluck(bass[(step / 2) % bass.length], next, 0.35, 2.4)
      step++
      next += beat
    }
  }, 120)

  return {
    pause: () => ctx.suspend(),
    play: () => ctx.resume(),
    stop: () => { clearInterval(timer); ctx.close() },
  }
}

const MusicButton = forwardRef(function MusicButton({ visible }, ref) {
  const audioRef = useRef(null)
  const synth = useRef(null)
  const useSynth = useRef(false)
  const [playing, setPlaying] = useState(false)

  const play = async () => {
    if (!useSynth.current && audioRef.current) {
      try {
        await audioRef.current.play()
        setPlaying(true)
        return
      } catch {
        useSynth.current = true
      }
    }
    if (!synth.current) synth.current = createMusicBox()
    synth.current.play()
    setPlaying(true)
  }

  const pause = () => {
    audioRef.current?.pause()
    synth.current?.pause()
    setPlaying(false)
  }

  useImperativeHandle(ref, () => ({ play }))
  useEffect(() => () => synth.current?.stop(), [])

  // Dev servers often answer a missing mp3 with index.html, so check the type.
  useEffect(() => {
    if (!invite.musicUrl) { useSynth.current = true; return }
    fetch(invite.musicUrl, { method: 'HEAD' })
      .then((r) => { if (!r.ok || !(r.headers.get('content-type') || '').startsWith('audio')) useSynth.current = true })
      .catch(() => (useSynth.current = true))
  }, [])

  return (
    <>
      <audio
        ref={audioRef}
        src={invite.musicUrl || undefined}
        loop
        preload="auto"
        onError={() => (useSynth.current = true)}
      />
      <button
        className={`music-btn ${visible ? 'show' : ''} ${playing ? 'playing' : ''}`}
        onClick={() => (playing ? pause() : play())}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? (
          <svg viewBox="0 0 24 24" width="18" height="18"><rect x="6" y="5" width="4" height="14" rx="1" fill="#fff" /><rect x="14" y="5" width="4" height="14" rx="1" fill="#fff" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="18" height="18"><path d="M8 5 L19 12 L8 19Z" fill="#fff" /></svg>
        )}
      </button>
    </>
  )
})

export default MusicButton
