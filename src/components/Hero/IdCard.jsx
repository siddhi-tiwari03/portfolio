import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile.js'
import { experience } from '../../data/experience.js'
import { useSwing } from './useSwing.js'
import './IdCard.css'

/*
  Lanyard (two straps meeting at the clip) + flip-able ID card.
  The whole card is clickable for mouse/touch; keyboard users get the real
  "tap to flip" button in the bottom band.
*/

const STRAP_WIDTH = 20

// Two straps drawn in SVG, sized to whatever height the layout gives them.
function Straps({ text }) {
  const boxRef = useRef(null)
  const [size, setSize] = useState({ w: 0, h: 0 })
  const id = `straps${useId().replace(/[^a-zA-Z0-9]/g, '')}`

  useLayoutEffect(() => {
    const el = boxRef.current
    if (!el) return undefined
    const measure = () => setSize({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const { w, h } = size
  const half = STRAP_WIDTH / 2
  const meet = 6 // how far apart the straps end, either side of the centre
  const straps = [
    { key: 'l', x1: half + 1, x2: w / 2 - meet },
    { key: 'r', x1: w - half - 1, x2: w / 2 + meet },
  ]

  return (
    <div ref={boxRef} className="lanyard__straps" aria-hidden="true">
      {w > 0 && h > 0 && (
        <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`}>
          {straps.map(({ key, x1, x2 }) => {
            // direction and normal, for the stitched edges
            const len = Math.hypot(x2 - x1, h)
            const nx = (h / len) * (half - 3)
            const ny = (-(x2 - x1) / len) * (half - 3)
            return (
              <g key={key}>
                <path id={`${id}-${key}`} d={`M${x1} -2 L${x2} ${h}`} className="lanyard__strap" />
                <path d={`M${x1 + nx} ${-2 + ny} L${x2 + nx} ${h + ny}`} className="lanyard__stitch" />
                <path d={`M${x1 - nx} ${-2 - ny} L${x2 - nx} ${h - ny}`} className="lanyard__stitch" />
                <text className="lanyard__strap-text" dy="3.5">
                  <textPath href={`#${id}-${key}`} startOffset="6">
                    {text}
                  </textPath>
                </text>
              </g>
            )
          })}
        </svg>
      )}
    </div>
  )
}

function Barcode() {
  return <span className="id-card__barcode" aria-hidden="true" />
}

function FlipIcon() {
  return (
    <svg className="id-card__flip-icon" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d="M2.5 8a5.5 5.5 0 0 1 9.6-3.6M13.5 8a5.5 5.5 0 0 1-9.6 3.6M12.6 1.8v2.9H9.7M3.4 14.2v-2.9h2.9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function IdCard({ ready = true }) {
  const [flipped, setFlipped] = useState(false)
  const frontButton = useRef(null)
  const backButton = useRef(null)
  const moveFocus = useRef(false)
  const { swingRef, cardRef, handlers, kick, wasDragged } = useSwing(ready)
  const { idCard, name, photo } = profile
  const { back } = idCard
  const strapText = Array.from({ length: 10 }, () => name).join('   ·   ')

  const flip = () => setFlipped((value) => !value)

  // When the drop lands (see Hero.css), the impact starts it swinging.
  useEffect(() => {
    if (!ready) return undefined
    const timer = window.setTimeout(() => kick(-0.9), 640)
    return () => window.clearTimeout(timer)
  }, [ready, kick])

  // The hidden face is inert, so hand keyboard focus to the visible face's button.
  useEffect(() => {
    if (!moveFocus.current) return
    moveFocus.current = false
    ;(flipped ? backButton : frontButton).current?.focus()
  }, [flipped])

  const band = (buttonRef) => (
    <span className="id-card__band">
      <Barcode />
      <span className="id-card__id">{idCard.idLabel}</span>
      <button
        ref={buttonRef}
        type="button"
        className="id-card__flip"
        aria-pressed={flipped}
        onClick={(event) => {
          event.stopPropagation()
          if (wasDragged()) return
          moveFocus.current = true
          flip()
        }}
      >
        {idCard.flipLabel}
        <FlipIcon />
        <span className="sr-only"> (flips the ID card)</span>
      </button>
    </span>
  )

  return (
    <div className="lanyard">
      <div ref={swingRef} className="lanyard__swing" {...handlers}>
        <Straps text={strapText} />
        <div className="lanyard__clip" aria-hidden="true">
          <span className="lanyard__clip-body" />
          <span className="lanyard__clip-ring" />
        </div>

        <div
          ref={cardRef}
          className={`id-card${flipped ? ' id-card--flipped' : ''}`}
          onClick={() => {
            if (!wasDragged()) flip()
          }}
        >
          <div className="id-card__inner">
            {/* Front */}
            <div className="id-card__face id-card__face--front" inert={flipped}>
              <span className="id-card__slot" aria-hidden="true" />
              <span className="id-card__issuer">{idCard.issuer}</span>
              <img
                className="id-card__photo"
                src={photo.src}
                alt={photo.alt}
                width="720"
                height="720"
                decoding="async"
                fetchPriority="high"
                draggable={false}
              />
              <span className="id-card__name">{name}</span>
              <span className="id-card__title">{idCard.title}</span>
              <span className="id-card__subtitle">{idCard.subtitle}</span>
              <span className="id-card__location">{idCard.location}</span>
              {band(frontButton)}
            </div>

            {/* Back */}
            <div className="id-card__face id-card__face--back" inert={!flipped}>
              <span className="id-card__slot" aria-hidden="true" />
              <span className="id-card__issuer">{idCard.issuer}</span>

              <div className="id-card__back-body">
                <p className="id-card__heading">{back.experienceHeading}</p>
                <ol className="id-card__timeline">
                  {experience.map((job) => (
                    <li key={job.id} className="id-card__job">
                      <span className="id-card__job-role">{job.shortRole}</span>
                      <span className="id-card__job-company">{job.shortCompany}</span>
                      <span className="id-card__job-period">{job.period}</span>
                    </li>
                  ))}
                </ol>

                <p className="id-card__heading">{back.educationHeading}</p>
                <p className="id-card__edu">
                  <span className="id-card__job-role">{back.education.title}</span>
                  <span className="id-card__job-period">{back.education.detail}</span>
                </p>

                <p className="id-card__heading">{back.stackHeading}</p>
                <ul className="id-card__stack">
                  {back.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              {band(backButton)}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
