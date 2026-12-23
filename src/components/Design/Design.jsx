import { useEffect, useRef, useState } from 'react'
import { designLine, designs } from '../../data/design.js'
import { prefersReducedMotion } from '../Stitch/useSewing.js'
import { hangClothesline } from './clothesline.js'
import './Design.css'

// The designs, hung out to dry on a washing line. Hidden while there are none.
export default function Design() {
  const stageRef = useRef(null)
  const lineRef = useRef(null)
  const clothesline = useRef(null)
  const [state, setState] = useState('waiting') // then 'hung', or 'plain' if the browser can't draw it
  const [paused, setPaused] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const still = prefersReducedMotion()

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return undefined
    let stale = false
    const onLost = () => {
      setState(attempt < 3 ? 'waiting' : 'plain')
      if (attempt < 3) setAttempt(attempt + 1)
    }
    // A fresh canvas each time: a WebGL context can't be used again once it is let go
    const clothCanvas = document.createElement('canvas')
    stage.prepend(clothCanvas)

    const start = async () => {
      let made = null
      try {
        made = await hangClothesline({ stage, clothCanvas, lineCanvas: lineRef.current, designs, still, onLost })
      } catch {
        // Something isn't supported: the plain pictures stay
      }
      if (stale) made?.destroy()
      else {
        clothesline.current = made
        setState(made ? 'hung' : 'plain')
      }
    }
    // Embroidering takes a moment: begin at the first scroll, so the line is
    // already moving when the visitor gets here
    if (window.scrollY > 0) start()
    else window.addEventListener('scroll', start, { once: true, passive: true })
    return () => {
      stale = true
      window.removeEventListener('scroll', start)
      clothesline.current?.destroy()
      clothesline.current = null
      clothCanvas.remove()
    }
  }, [still, attempt])

  useEffect(() => {
    clothesline.current?.setPaused(paused)
  }, [paused, state])

  if (designs.length === 0) return null

  return (
    <section
      id="design"
      className={`design cloth cloth--pinked${state === 'plain' ? '' : ' design--hung'}`}
      aria-labelledby="design-title"
    >
      <div className="page design__head">
        <h2 id="design-title" className="section__title">
          Design
        </h2>
        <p>{designLine.text}</p>
        {state !== 'plain' && !still && (
          <button type="button" onClick={() => setPaused(!paused)}>
            {paused ? designLine.playLabel : designLine.pauseLabel}
          </button>
        )}
      </div>
      <div ref={stageRef} className="design__stage">
        <canvas ref={lineRef} aria-hidden="true" />
        <ul>
          {designs.map((item) => (
            <li key={item.id}>
              <img src={item.src} alt={`${item.title}, ${item.text}. ${item.alt}`} draggable="false" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
