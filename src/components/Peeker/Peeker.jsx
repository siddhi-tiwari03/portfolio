import { useRef } from 'react'
import Chibi from '../Chibi/Chibi.jsx'
import { useCursorLook } from '../Chibi/useCursorLook.js'
import './Peeker.css'

/*
  The character peeking up from the bottom-left edge of the screen.
  - `popIn`: she pops up from below the screen edge when she first appears.
  - She blinks, and her eyes follow the cursor (or finger while dragging on touch screens).
  She is decorative and never blocks clicks.
*/

export default function Peeker({ popIn = false }) {
  const svgRef = useRef(null)
  const look = useCursorLook(svgRef)

  return (
    <div className={`peeker${popIn ? ' peeker--pop' : ''}`} aria-hidden="true">
      <Chibi ref={svgRef} look={look} className="peeker__chibi" />
    </div>
  )
}
