import { useCallback, useEffect, useRef } from 'react'

/*
  Makes the lanyard hang like a real one: a damped pendulum pivoting at the top
  of the straps.
  - a faint idle sway, so it never looks frozen
  - moving the mouse across it pushes it (faster moves push harder)
  - grab and drag it sideways to swing it (works with touch too; vertical
    drags still scroll the page)
  - the card twists a little in 3D while it swings

  Returns refs for the swinging wrapper and the card, pointer handlers for the
  wrapper, a `kick(velocity)` function, and `wasDragged()` so a drag doesn't
  also count as a click.
*/

const STIFFNESS = 16 // pull back towards hanging straight down
const DAMPING = 1.25 // how quickly the swinging dies down
const BREEZE = 0.15 // idle sway strength
const MAX_ANGLE = 0.42 // radians, about 24 degrees
const MAX_SPEED = 3.2 // radians per second
const HOVER_PUSH = 0.0032 // radians per second, per pixel of mouse movement
const DRAG_THRESHOLD = 6 // pixels before a press becomes a drag
const TWIST = 9 // degrees of 3D twist per radian/second of swing

const clamp = (value, limit) => Math.max(-limit, Math.min(limit, value))

export function useSwing(enabled) {
  const swingRef = useRef(null)
  const cardRef = useRef(null)
  const state = useRef({ angle: 0, velocity: 0, press: null, drag: null, dragged: false, lastX: null })

  // Physics loop (runs only while the lanyard is on screen)
  useEffect(() => {
    const el = swingRef.current
    if (!enabled || !el) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined

    let frame = 0
    let last = 0
    const start = performance.now()

    const tick = (now) => {
      const s = state.current
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now

      if (!s.drag) {
        const t = (now - start) / 1000
        const breeze = BREEZE * (Math.sin(t * 0.9) + 0.35 * Math.sin(t * 2.1 + 1))
        const acceleration = -STIFFNESS * s.angle - DAMPING * s.velocity + breeze
        s.velocity = clamp(s.velocity + acceleration * dt, MAX_SPEED)
        s.angle = clamp(s.angle + s.velocity * dt, MAX_ANGLE)
      }

      el.style.transform = `rotate(${s.angle}rad)`
      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(900px) rotateY(${clamp(s.velocity * TWIST, 14)}deg)`
      }
      frame = requestAnimationFrame(tick)
    }

    const run = () => {
      if (frame) return
      last = performance.now()
      frame = requestAnimationFrame(tick)
    }
    const pause = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? run() : pause()))
    observer.observe(el)
    return () => {
      pause()
      observer.disconnect()
    }
  }, [enabled])

  const kick = useCallback((velocity) => {
    state.current.velocity += velocity
  }, [])

  // Pointer angle around the pivot (top centre of the lanyard, which doesn't rotate)
  const pivot = () => {
    const r = swingRef.current.parentElement.getBoundingClientRect()
    return { x: r.left + r.width / 2, y: r.top }
  }
  const angleAt = (event, p) => -Math.atan2(event.clientX - p.x, event.clientY - p.y)

  const handlers = enabled
    ? {
        onPointerDown(event) {
          if (event.button !== 0) return
          const p = pivot()
          state.current.press = {
            id: event.pointerId,
            x: event.clientX,
            y: event.clientY,
            pivot: p,
            pointerAngle: angleAt(event, p),
            startAngle: state.current.angle,
          }
          state.current.dragged = false
        },
        onPointerMove(event) {
          const s = state.current

          // Dragging (or about to)
          if (s.press && event.pointerId === s.press.id) {
            if (!s.drag) {
              const moved = Math.hypot(event.clientX - s.press.x, event.clientY - s.press.y)
              if (moved < DRAG_THRESHOLD) return
              s.drag = { ...s.press, lastAngle: s.angle, lastTime: event.timeStamp }
              s.dragged = true
              swingRef.current.setPointerCapture?.(event.pointerId)
            }
            const angle = clamp(
              s.drag.startAngle + angleAt(event, s.drag.pivot) - s.drag.pointerAngle,
              MAX_ANGLE,
            )
            const dt = (event.timeStamp - s.drag.lastTime) / 1000
            if (dt > 0) {
              const instant = (angle - s.drag.lastAngle) / dt
              s.velocity = clamp(0.6 * s.velocity + 0.4 * instant, MAX_SPEED)
            }
            s.drag.lastAngle = angle
            s.drag.lastTime = event.timeStamp
            s.angle = angle
            return
          }

          // Hovering with a mouse: the movement nudges it
          if (event.pointerType === 'mouse') {
            if (s.lastX !== null) {
              s.velocity = clamp(s.velocity - (event.clientX - s.lastX) * HOVER_PUSH, MAX_SPEED)
            }
            s.lastX = event.clientX
          }
        },
        onPointerLeave() {
          state.current.lastX = null
        },
        onPointerUp() {
          state.current.press = null
          state.current.drag = null
        },
        onPointerCancel() {
          state.current.press = null
          state.current.drag = null
        },
      }
    : {}

  // Read once by the card's click handler: true if this "click" ended a drag.
  const wasDragged = useCallback(() => {
    const dragged = state.current.dragged
    state.current.dragged = false
    return dragged
  }, [])

  return { swingRef, cardRef, handlers, kick, wasDragged }
}
