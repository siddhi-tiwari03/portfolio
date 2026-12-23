import { useEffect } from 'react'
import { paint } from '../../lib/stitch.js'

export const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Sizes a canvas to its box, at the screen's resolution. */
export function prepare(canvas) {
  const width = canvas.clientWidth
  const height = canvas.clientHeight
  const ratio = Math.min(window.devicePixelRatio || 1, 2)
  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  const ctx = canvas.getContext('2d')
  ctx.scale(ratio, ratio)
  return { ctx, width, height }
}

/* Sews `stitches` over `duration` ms. Returns a cancel function. */
export function sew(ctx, stitches, { duration = 0, delay = 0, style, onStitch, onDone }) {
  if (!duration) {
    stitches.forEach((s) => paint(ctx, s, style))
    onDone?.()
    return () => {}
  }
  let frame = 0
  let done = 0
  const start = performance.now() + delay
  const tick = (now) => {
    const progress = Math.min(1, Math.max(0, (now - start) / duration))
    const target = Math.floor(progress * stitches.length)
    for (; done < target; done += 1) paint(ctx, stitches[done], style)
    if (done) onStitch?.(stitches[done - 1], done)
    if (progress < 1) frame = requestAnimationFrame(tick)
    else onDone?.()
  }
  frame = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(frame)
}

/*
  Pulls sewn `stitches` out again, last one first, over `duration` ms.
  Returns a cancel function.
*/
export function unpick(ctx, stitches, { duration = 0, onStitch, onDone }) {
  let frame = 0
  let left = stitches.length
  const start = performance.now()
  const finish = () => {
    // Specks of shadow stay behind the last threads: clear the whole area
    const xs = stitches.flatMap((s) => [s.x1, s.x2])
    const ys = stitches.flatMap((s) => [s.y1, s.y2])
    const min = (list) => list.reduce((a, b) => Math.min(a, b)) - 6
    const max = (list) => list.reduce((a, b) => Math.max(a, b)) + 6
    ctx.clearRect(min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys))
    onDone?.()
  }
  const tick = (now) => {
    const progress = duration ? Math.min(1, Math.max(0, (now - start) / duration)) : 1
    if (progress === 1) {
      finish()
      return
    }
    const target = Math.ceil((1 - progress) * stitches.length)
    ctx.save()
    ctx.globalCompositeOperation = 'destination-out'
    ctx.lineCap = 'round'
    for (; left > target; left -= 1) {
      const s = stitches[left - 1]
      ctx.lineWidth = s.knot ? s.r * 2 + 4 : s.w + 3
      ctx.beginPath()
      ctx.moveTo(s.x1, s.y1)
      ctx.lineTo(s.x2 + 0.7, s.y2 + 1.5)
      ctx.stroke()
    }
    ctx.restore()
    if (left) onStitch?.(stitches[left - 1])
    frame = requestAnimationFrame(tick)
  }
  frame = requestAnimationFrame(tick)
  return () => cancelAnimationFrame(frame)
}

/*
  Sews a design the first time its canvas scrolls into view, and redraws it at
  once if the canvas changes width. `design(width, height)` returns stitches
  (or a promise of them, for designs that wait for a font).
*/
export function useSewing(ref, design, { duration = 1400, style } = {}) {
  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return undefined
    let cancel = () => {}
    let stale = false
    let sewn = false
    let lastWidth = 0

    const run = async (animate) => {
      cancel()
      lastWidth = canvas.clientWidth
      if (!lastWidth) return
      const stitches = await design(canvas.clientWidth, canvas.clientHeight)
      if (stale) return
      const { ctx } = prepare(canvas)
      cancel = sew(ctx, stitches, { duration: animate && !prefersReducedMotion() ? duration : 0, style })
    }

    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        sewn = true
        seen.disconnect()
        run(true)
      },
      { threshold: 0.25 },
    )
    seen.observe(canvas)
    const resized = new ResizeObserver(() => {
      if (sewn && canvas.clientWidth !== lastWidth) run(false)
    })
    resized.observe(canvas)

    return () => {
      stale = true
      cancel()
      seen.disconnect()
      resized.disconnect()
    }
  }, [ref, design, duration, style])
}
