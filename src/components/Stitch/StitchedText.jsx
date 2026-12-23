import { useCallback, useRef } from 'react'
import { alignLeft, random, satinText } from '../../lib/stitch.js'
import { useSewing } from './useSewing.js'
import './Stitch.css'

export const DISPLAY_FONT = '"Yatra One"'

// Canvas can't wait for web fonts by itself. Give up after a moment and use the fallback.
export const fontReady = (text) =>
  Promise.race([
    document.fonts.load(`80px ${DISPLAY_FONT}`, text),
    new Promise((resolve) => setTimeout(resolve, 2500)),
  ]).catch(() => {})

export function measure(text) {
  const ctx = document.createElement('canvas').getContext('2d')
  ctx.font = `100px ${DISPLAY_FONT}`
  return ctx.measureText(text).width / 100
}

// A line of embroidered text that fills the width of its box.
export default function StitchedText({ text }) {
  const ref = useRef(null)
  const design = useCallback(
    async (width, height) => {
      await fontReady(text)
      const size = Math.min((width - 12) / measure(text), height / 1.12)
      const stitches = satinText(text, {
        x: 0,
        y: height * 0.5 + size * 0.33,
        font: `${size}px ${DISPLAY_FONT}`,
        size,
        rnd: random(11),
      })
      return alignLeft(stitches, 1.5) // flush with the text around it
    },
    [text],
  )
  useSewing(ref, design, { duration: 1800 })
  return (
    <>
      <span className="sr-only">{text}</span>
      <canvas ref={ref} className="stitched-text" aria-hidden="true" />
    </>
  )
}
