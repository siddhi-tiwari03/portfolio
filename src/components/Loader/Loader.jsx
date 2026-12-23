import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile.js'
import { motif } from '../../lib/motifs.js'
import { fontReady } from '../Stitch/StitchedText.jsx'
import Needle from '../Stitch/Needle.jsx'
import { prefersReducedMotion, prepare, sew } from '../Stitch/useSewing.js'
import './Loader.css'

/*
  The opening, after how chikankari is made: a wooden block prints the pattern
  on plain cloth, a needle sews over the print, then the cloth is dyed. The dye
  is the hero's own pink, so the page opens without a cut. It also waits for the
  fonts the hero needs. Any key, tap or scroll skips it.
*/

const PRESSED = 480 // ms until the block touches the cloth (see loader-block in the CSS)
const LIFTED = 330
const SEWING = 1100
const DYEING = 750

// Block printing leaves dots of blue dye: one at each end of every stitch to come.
function print(ctx, stitches) {
  ctx.fillStyle = getComputedStyle(ctx.canvas).getPropertyValue('--neel')
  ctx.beginPath()
  stitches.forEach(({ x1, y1, x2, y2, r = 1.15 }) => {
    for (const [x, y] of [[x1, y1], [x2, y2]]) {
      ctx.moveTo(x + r, y)
      ctx.arc(x, y, r, 0, 7)
    }
  })
  ctx.fill()
}

// The uneven edge of the dye: waves that don't repeat, on a different phase per layer
const RIPPLES = [[2, 0.05], [3, 0.045], [5, 0.03], [9, 0.018], [17, 0.012], [31, 0.007]]
const LAYERS = 7

// Dye soaking outwards from the middle, thinner towards the edge.
function soak(ctx, width, height, progress) {
  const radius = Math.hypot(width, height) * 0.66 * progress
  ctx.clearRect(0, 0, width, height)
  ctx.fillStyle = getComputedStyle(ctx.canvas).getPropertyValue('--rani')
  for (let layer = LAYERS - 1; layer >= 0; layer -= 1) {
    ctx.globalAlpha = layer ? 0.2 : 1
    ctx.beginPath()
    for (let i = 0; i < 180; i += 1) {
      const a = (i / 180) * Math.PI * 2
      const edge = RIPPLES.reduce((sum, [n, size], k) => sum + size * Math.sin(a * n + k * 1.9 + layer * 0.35 * (k + 1)), 1)
      const r = radius * edge * (1 + layer * 0.035)
      ctx.lineTo(width / 2 + Math.cos(a) * r, height / 2 + Math.sin(a) * r)
    }
    ctx.fill()
  }
  ctx.globalAlpha = 1
}

export default function Loader({ onOpen }) {
  const [dyeing, setDyeing] = useState(false)
  const [stage, setStage] = useState(() => (prefersReducedMotion() ? 'gone' : 'working')) // working, leaving, gone
  const dyeRef = useRef(null)
  const printRef = useRef(null)
  const threadRef = useRef(null)
  const needleRef = useRef(null)

  useEffect(() => {
    if (!dyeRef.current) {
      onOpen()
      return undefined
    }
    let stopped = false
    let frame = 0
    let stopSewing = () => {}
    const timers = []
    const wait = (ms) => new Promise((resolve) => timers.push(window.setTimeout(resolve, ms)))
    const needle = needleRef.current

    const stop = () => {
      stopped = true
      timers.forEach(window.clearTimeout)
      cancelAnimationFrame(frame)
      stopSewing()
      events.forEach((name) => window.removeEventListener(name, open))
    }
    const open = () => {
      if (stopped) return
      stop()
      onOpen()
      setStage('leaving')
      window.setTimeout(() => setStage('gone'), 400)
    }
    const events = ['pointerdown', 'keydown', 'wheel', 'touchmove']
    events.forEach((name) => window.addEventListener(name, open, { passive: true }))

    const run = async () => {
      const fonts = fontReady(profile.hero.scripts.flatMap((script) => script.lines).join(''))
      const { ctx, width } = prepare(threadRef.current)
      const stitches = motif('sitara', width * 0.94, { x: width * 0.03, y: width * 0.03 })

      await wait(PRESSED)
      if (stopped) return
      print(prepare(printRef.current).ctx, stitches)

      await wait(LIFTED)
      if (stopped) return
      needle.dataset.sewing = 'true'
      await new Promise((resolve) => {
        stopSewing = sew(ctx, stitches, {
          duration: SEWING,
          onStitch: (s) => {
            needle.style.transform = `translate(${s.x2}px, ${s.y2}px)`
          },
          onDone: resolve,
        })
      })
      delete needle.dataset.sewing
      await fonts
      if (stopped) return

      setDyeing(true)
      const dye = prepare(dyeRef.current)
      const start = performance.now()
      const tick = (now) => {
        const t = Math.min(1, Math.max(0, (now - start) / DYEING))
        soak(dye.ctx, dye.width, dye.height, 0.06 + 0.94 * t * t)
        if (t < 1) frame = requestAnimationFrame(tick)
        else open()
      }
      frame = requestAnimationFrame(tick)
    }
    run()
    return stop
  }, [onOpen])

  if (stage === 'gone') return null

  return (
    <div className="loader" data-dyeing={dyeing || undefined} data-stage={stage} aria-hidden="true">
      <canvas ref={dyeRef} className="loader__dye" />
      <div className="loader__weave" />
      <div className="loader__pattern">
        <canvas ref={printRef} className="loader__print" />
        <canvas ref={threadRef} className="loader__thread" />
        <Needle ref={needleRef} />
        <span className="loader__block" />
      </div>
    </div>
  )
}
