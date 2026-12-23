import { useCallback, useEffect, useRef } from 'react'
import { alignLeft, flower, random, satinText, WHITE_THREAD } from '../../lib/stitch.js'
import { branch, motif } from '../../lib/motifs.js'
import { DISPLAY_FONT, fontReady, measure } from '../Stitch/StitchedText.jsx'
import { prefersReducedMotion, prepare, sew, unpick } from '../Stitch/useSewing.js'

/*
  The hero's cloth. Each of the `scripts` is the name in one language: every one
  is sewn and unpicked again, except the last, which stays. A spray of flowers
  grows beside it (or under it, on a phone). Clicking the cloth sews a flower
  that unpicks itself after a while.
*/

const VISITOR_THREADS = [
  { tints: ['#f7c04a', '#f2b53a', '#ffd06b'], shine: 'rgb(255 240 200 / 0.9)' },
  { tints: ['#cfe6bd', '#c3dbb1', '#dcefcc'], shine: 'rgb(255 255 255 / 0.8)' },
  { tints: ['#f9cfd9', '#f4c1cd', '#ffdfe6'], shine: 'rgb(255 255 255 / 0.8)' },
  WHITE_THREAD,
]
const MAX_FLOWERS = 24
const FLOWER_STAYS = 4500

function layoutName({ lines, leading }, box) {
  const widest = Math.max(...lines.map(measure))
  const size = Math.min(box.width / widest, box.height / (leading * lines.length + 0.12), 360)
  return { size, width: size * widest, height: size * leading * lines.length }
}

function nameStitches({ lines, leading }, { size }, x, top, rnd) {
  const spacing = size > 170 ? 2.4 : size > 100 ? 2 : 1.7
  // Each line starts flush with the text below it (+1 for the round end of the thread)
  return lines.flatMap((text, i) =>
    alignLeft(
      satinText(text, {
        x,
        y: top + size * (leading * 0.93 + i * leading),
        font: `${size}px ${DISPLAY_FONT}`,
        size,
        spacing,
        width: spacing + 0.25,
        maxLength: Math.max(16, size * 0.13),
        rnd,
      }),
      x + 1,
    ),
  )
}

// Large screens: the spray fills whatever the name leaves free on the right.
function sideSpray(left, width, h, rnd) {
  const room = width - left
  const at = (u, v) => [left + room * u, h * v]
  const big = Math.min(room * 0.27, h * 0.26, 150)
  return [
    ...branch([at(1.08, 1.02), at(0.8, 0.84), at(0.62, 0.64), at(0.6, 0.4)], { leaves: 9, leafLength: big * 0.62, to: 0.84, rnd, width: 3 }),
    ...branch([at(0.74, 0.8), at(0.48, 0.82), at(0.26, 0.74), at(0.16, 0.66)], { leaves: 6, leafLength: big * 0.46, to: 0.8, rnd }),
    ...branch([at(0.64, 0.6), at(0.82, 0.5), at(0.92, 0.36)], { leaves: 4, leafLength: big * 0.46, to: 0.75, rnd }),
    ...flower(...at(0.58, 0.3), big, 8, 0.2, { rnd }),
    ...flower(...at(0.12, 0.6), big * 0.56, 6, 0.5, { rnd }),
    ...flower(...at(0.93, 0.26), big * 0.5, 5, 0.1, { rnd }),
    ...motif('kali', big * 1.1, { x: at(0.2, 0)[0], y: h * 0.13, seed: 5 }),
  ]
}

// Phones: a branch reaching in from the right edge, under the name.
function lowSpray(top, width, h, rnd) {
  const at = (u, v) => [width * u, top + h * v]
  const big = Math.min(width * 0.16, h * 0.34, 110)
  return [
    ...branch([at(1.05, 0.98), at(0.78, 0.86), at(0.5, 0.82), at(0.26, 0.62)], { leaves: 8, leafLength: big * 0.62, to: 0.86, rnd, width: 2.8 }),
    ...branch([at(0.72, 0.85), at(0.76, 0.6), at(0.72, 0.42)], { leaves: 3, leafLength: big * 0.5, to: 0.6, rnd }),
    ...flower(...at(0.7, 0.34), big, 8, 0.2, { rnd }),
    ...flower(...at(0.2, 0.52), big * 0.68, 6, 0.5, { rnd }),
  ]
}

export function useClothSewing({ scripts, ready, sectionRef, canvasRef, boxRef, needleRef, flowersRef }) {
  const cleanups = useRef(new Set())

  const sewFlower = useCallback(
    (x, y) => {
      const layer = flowersRef.current
      if (!layer || layer.childElementCount >= MAX_FLOWERS) return
      const rnd = random(Math.random() * 1e9)
      const radius = 24 + rnd() * 26
      const half = radius + 6
      const thread = VISITOR_THREADS[Math.floor(rnd() * VISITOR_THREADS.length)]
      const stitches = flower(half, half, radius, 5 + Math.floor(rnd() * 4), rnd() * 6, { rnd })
      const still = prefersReducedMotion()

      const canvas = document.createElement('canvas')
      canvas.style.cssText = `left:${x - half}px;top:${y - half}px;width:${half * 2}px;height:${half * 2}px`
      layer.append(canvas)
      const { ctx } = prepare(canvas)
      let cancel = sew(ctx, stitches, { duration: still ? 0 : 600, style: { thread } })
      const remove = () => {
        window.clearTimeout(timer)
        cancel()
        canvas.remove()
        cleanups.current.delete(remove)
      }
      const timer = window.setTimeout(() => {
        cancel = unpick(ctx, stitches, { duration: still ? 0 : 600, onDone: () => window.setTimeout(remove) })
      }, FLOWER_STAYS)
      cleanups.current.add(remove)
    },
    [flowersRef],
  )

  useEffect(() => {
    if (!ready) return undefined
    const canvas = canvasRef.current
    const section = sectionRef.current
    const needle = needleRef.current
    const flowers = cleanups.current
    let stale = false
    let running = new Set()
    let lastWidth = 0

    const draw = async (animate) => {
      running.forEach((cancel) => cancel())
      running = new Set()
      delete needle.dataset.sewing
      const mine = running
      await fontReady(scripts.flatMap((script) => script.lines).join(''))
      if (stale || mine !== running) return
      lastWidth = section.clientWidth

      const { ctx, width } = prepare(canvas)
      const outer = section.getBoundingClientRect()
      const r = boxRef.current.getBoundingClientRect()
      const box = { x: r.left - outer.left, y: r.top - outer.top, width: r.width, height: r.height }
      const rnd = random(21)

      const last = scripts[scripts.length - 1]
      const final = layoutName(last, box)
      const right = box.x + final.width
      const beside = width - right - 40 >= 260
      const under = box.height - final.height
      const below = !beside && under >= 130
      const top = box.y + (below ? 0 : under / 2)
      const spray = beside
        ? sideSpray(right + 40, width, (box.y + box.height) * 0.94, rnd)
        : below
          ? lowSpray(top + final.height + 12, width, under - 24, rnd)
          : []

      const slow = animate && !prefersReducedMotion()
      const track = (start) => {
        const cancel = start()
        mine.add(cancel)
      }
      const wait = (ms) =>
        new Promise((resolve) => {
          const timer = window.setTimeout(resolve, ms)
          mine.add(() => window.clearTimeout(timer))
        })
      const follow = (s) => {
        needle.style.transform = `translate(${s.x2}px, ${s.y2}px)`
      }

      track(() => sew(ctx, spray, { duration: slow ? 3200 : 0, delay: 300 }))
      if (slow) {
        for (const script of scripts.slice(0, -1)) {
          // Same place and size as the name that stays
          const layout = layoutName(script, { width: final.width, height: final.height * 1.06 })
          const stitches = nameStitches(script, layout, box.x, top + (final.height - layout.height) / 2, rnd)
          needle.dataset.sewing = 'true'
          await new Promise((resolve) => {
            track(() => sew(ctx, stitches, { duration: 1150, onStitch: follow, onDone: resolve }))
          })
          await wait(650)
          await new Promise((resolve) => {
            track(() => unpick(ctx, stitches, { duration: 400, onStitch: follow, onDone: resolve }))
          })
        }
      }
      track(() =>
        sew(ctx, nameStitches(last, final, box.x, top, rnd), {
          duration: slow ? 1500 : 0,
          onStitch: follow,
          onDone: () => {
            delete needle.dataset.sewing
            // One flower sews itself, to show what a click does
            if (slow && beside) sewFlower(right + 40 + (width - right) * 0.24, (box.y + box.height) * 0.9)
          },
        }),
      )
    }

    draw(true)
    let timer = 0
    const observer = new ResizeObserver(() => {
      if (!lastWidth || section.clientWidth === lastWidth) return
      window.clearTimeout(timer)
      timer = window.setTimeout(() => draw(false), 120)
    })
    observer.observe(section)
    return () => {
      stale = true
      window.clearTimeout(timer)
      running.forEach((cancel) => cancel())
      flowers.forEach((remove) => remove())
      observer.disconnect()
    }
  }, [scripts, ready, sectionRef, canvasRef, boxRef, needleRef, sewFlower])

  return (event) => {
    if (event.target.closest('a, button, [data-no-sew]')) return
    const r = sectionRef.current.getBoundingClientRect()
    sewFlower(event.clientX - r.left, event.clientY - r.top)
  }
}
