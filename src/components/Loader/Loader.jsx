import { useCallback, useEffect, useRef, useState } from 'react'
import Chibi from '../Chibi/Chibi.jsx'
import { profile } from '../../data/profile.js'
import './Loader.css'

/*
  Opening sequence:
    hole opens -> character peeks out -> looks left, right -> climbs up
    -> ducks back into the hole -> loader fades, site appears
    (then <Peeker /> pops up from the bottom-left edge of the screen)

  Click or press any key to skip to the end.
*/

const TIMELINE = [
  { at: 60, phase: 'hole' },
  { at: 500, phase: 'peek' },
  { at: 1150, look: { x: -1, y: -0.2 } },
  { at: 1650, look: { x: 1, y: -0.2 } },
  { at: 2150, phase: 'up', look: { x: 0, y: 0.3 } },
]
const DUCK_AT = 2950
const DUCK_MS = 380
const FADE_MS = 650

export default function Loader({ onReveal, onDone }) {
  const [phase, setPhase] = useState('start')
  const [look, setLook] = useState({ x: 0, y: 0 })
  const ending = useRef(false)
  const timers = useRef([])

  const later = (fn, ms) => timers.current.push(window.setTimeout(fn, ms))

  const finish = useCallback(() => {
    if (ending.current) return
    ending.current = true
    setPhase('duck')
    later(() => {
      setPhase('fade')
      onReveal()
      later(onDone, FADE_MS)
    }, DUCK_MS)
  }, [onReveal, onDone])

  // Run the timeline
  useEffect(() => {
    TIMELINE.forEach((step) =>
      later(() => {
        if (ending.current) return
        if (step.phase) setPhase(step.phase)
        if (step.look) setLook(step.look)
      }, step.at),
    )
    later(finish, DUCK_AT)
    const pending = timers.current
    return () => pending.forEach(window.clearTimeout)
  }, [finish])

  // Lock scrolling while the loader covers the page; allow skipping
  useEffect(() => {
    const root = document.documentElement
    const previous = root.style.overflow
    root.style.overflow = 'hidden'
    window.addEventListener('keydown', finish)
    return () => {
      root.style.overflow = previous
      window.removeEventListener('keydown', finish)
    }
  }, [finish])

  const caption =
    phase === 'peek' ? profile.loader.peeking : phase === 'up' ? profile.loader.greeting : ''

  return (
    <div className="loader" data-phase={phase} onClick={finish}>
      <p className="sr-only" role="status">
        {profile.loader.srText}
      </p>

      <div className="loader__stage" aria-hidden="true">
        <div className="loader__pit">
          <div className="loader__hole" />
          <div className="loader__window">
            <div className="loader__char">
              <Chibi look={look} />
            </div>
          </div>
        </div>
        <p className="loader__caption">{caption}</p>
      </div>
    </div>
  )
}
