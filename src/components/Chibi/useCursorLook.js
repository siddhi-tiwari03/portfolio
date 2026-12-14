import { useEffect, useState } from 'react'
import { CHIBI_EYE_LINE } from './Chibi.jsx'

// Returns a `look` value for <Chibi /> so her eyes follow the pointer.
// `svgRef` must point at the Chibi's <svg> (it's used to find her eyes on screen).
export function useCursorLook(svgRef) {
  const [look, setLook] = useState({ x: 0, y: 0 })

  useEffect(() => {
    let frame = 0
    let pointer = null

    const update = () => {
      frame = 0
      const el = svgRef.current
      if (!el || !pointer) return
      const r = el.getBoundingClientRect()
      const eyeX = r.left + r.width / 2
      const eyeY = r.top + r.height * CHIBI_EYE_LINE
      const dx = pointer.x - eyeX
      const dy = pointer.y - eyeY
      const distance = Math.hypot(dx, dy) || 1
      const strength = Math.min(distance / 120, 1)
      setLook({ x: (dx / distance) * strength, y: (dy / distance) * strength })
    }

    const onMove = (event) => {
      pointer = { x: event.clientX, y: event.clientY }
      if (!frame) frame = requestAnimationFrame(update)
    }
    const reset = () => {
      pointer = null
      setLook({ x: 0, y: 0 })
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
    }
  }, [svgRef])

  return look
}
