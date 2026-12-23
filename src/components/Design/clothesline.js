import { breathe, embroider } from '../../lib/embroider.js'
import { random } from '../../lib/stitch.js'
import { createClothRenderer } from './clothRenderer.js'

/*
  The washing line: every design is embroidered on a white handkerchief and
  pegged to a line that keeps moving. Cloths swing when the line speeds up,
  slows down, is dragged, or when the pointer brushes past them.
*/

const DRIFT = 38 // px per second
const HEMS = ['--rani', '--narangi', '--firozi', '--haldi']

const loadImage = (src) =>
  new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = reject
    image.src = src
  })

// The handkerchief: woven, cut with pinking shears, hemmed, with its caption.
function weave(width, height, ratio, hem, caption, font) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  const ctx = canvas.getContext('2d')
  ctx.scale(ratio, ratio)

  const tooth = 5
  const edge = (length) => {
    const count = Math.round(length / (tooth * 2))
    return Array.from({ length: count * 2 + 1 }, (_, i) => [(i * length) / (count * 2), i % 2 ? tooth * 0.8 : 0])
  }
  ctx.beginPath()
  edge(width).forEach(([a, b]) => ctx.lineTo(a, b))
  edge(height).forEach(([a, b]) => ctx.lineTo(width - b, a))
  edge(width).forEach(([a, b]) => ctx.lineTo(width - a, height - b))
  edge(height).forEach(([a, b]) => ctx.lineTo(b, height - a))
  ctx.closePath()
  ctx.fillStyle = '#fffdfc'
  ctx.fill()
  ctx.save()
  ctx.clip()
  ctx.fillStyle = 'rgb(60 40 90 / 0.035)'
  for (let y = 0; y < height; y += 2.5) ctx.fillRect(0, y, width, 1)
  for (let x = 0; x < width; x += 2.5) ctx.fillRect(x, 0, 1, height)
  ctx.restore()

  ctx.setLineDash([8, 5])
  ctx.lineCap = 'round'
  ctx.lineWidth = 2.4
  ctx.strokeStyle = 'rgb(40 5 30 / 0.2)'
  ctx.strokeRect(14.6, 15.4, width - 28, height - 28)
  ctx.strokeStyle = hem
  ctx.strokeRect(14, 14, width - 28, height - 28)

  ctx.fillStyle = '#5a4662'
  ctx.font = font
  ctx.textAlign = 'center'
  ctx.fillText(caption, width / 2, height - 31, width - 50)
  return canvas
}

export async function hangClothesline({ stage, clothCanvas, lineCanvas, designs, still, onLost }) {
  const renderer = createClothRenderer(clothCanvas)
  if (!renderer) return null
  const [images] = await Promise.all([
    Promise.all(designs.map((design) => loadImage(design.src))),
    document.fonts.load('600 16px "Anek Latin"').catch(() => {}),
  ])

  const css = getComputedStyle(stage)
  const line = lineCanvas.getContext('2d')
  let ratio = 1
  let width = 0
  let height = 0
  let scale = 0
  let kinds = [] // one per design: its size and texture
  let cloths = [] // what hangs on the line: the designs, repeated until it is full
  let loop = 1 // length of one full round
  let offset = 0
  let speed = still ? 0 : -DRIFT // already moving when it comes into view
  let paused = false
  let time = 0
  let frame = 0
  let last = 0
  let visible = false
  let drag = null
  let destroyed = false

  // The line sags a little in the middle
  const lineY = (x) => 26 + Math.min(38, width * 0.03) * (1 - ((x / width) * 2 - 1) ** 2)

  // Weaves and embroiders every cloth at the given scale, a little at a time
  const makeKinds = async (size) => {
    const rnd = random(5)
    const fine = Math.max(1.6, Math.min(window.devicePixelRatio || 1, 2)) // extra detail for the threads
    const made = []
    for (const [i, design] of designs.entries()) {
      const image = images[i]
      const shape = image.naturalWidth / image.naturalHeight
      // Every logo covers the same area, whatever its shape
      const logoWidth = Math.sqrt(46000 * shape) * size
      const logoHeight = logoWidth / shape
      const w = logoWidth + 84 * size
      const h = 306 * size
      const hem = css.getPropertyValue(HEMS[i % HEMS.length])
      const canvas = weave(w, h, fine, hem, design.text, `600 ${Math.max(14, 17 * size)}px "Anek Latin", sans-serif`)
      await breathe()
      const logo = await embroider(image, logoWidth, logoHeight, fine, rnd)
      const ctx = canvas.getContext('2d')
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.shadowColor = 'rgb(40 5 30 / 0.45)'
      ctx.shadowOffsetX = 0.9 * fine
      ctx.shadowOffsetY = 1.4 * fine
      ctx.shadowBlur = 1.5 * fine
      ctx.drawImage(logo, ((w - logoWidth) / 2) * fine, ((h - 26 * size - logoHeight) / 2) * fine)
      made.push({ width: w, height: h, canvas })
    }
    return made
  }

  const build = async () => {
    width = stage.clientWidth
    height = stage.clientHeight
    ratio = Math.min(window.devicePixelRatio || 1, 2)
    renderer.resize(width, height, ratio)
    lineCanvas.width = Math.round(width * ratio)
    lineCanvas.height = Math.round(height * ratio)
    const nextScale = Math.min(1, Math.max(0.7, width / 1660))
    if (Math.abs(nextScale - scale) > 0.02) {
      const made = await makeKinds(nextScale)
      if (destroyed || width !== stage.clientWidth) return // a newer size is on its way
      made.forEach((kind) => {
        kind.texture = renderer.upload(kind.canvas)
      })
      kinds.forEach((kind) => renderer.forget(kind.texture))
      scale = nextScale
      kinds = made
    }
    const gap = 46 * scale
    const round = kinds.reduce((sum, kind) => sum + kind.width + gap, 0)
    const rounds = Math.ceil((width + 500 * scale) / round) + 1
    loop = round * rounds
    let at = width * 0.06
    cloths = Array.from({ length: rounds }, () => kinds)
      .flat()
      .map((kind, i) => {
        const cloth = { kind, home: at, swing: 0, spin: 0, bend: 0, seed: i * 2.4 }
        at += kind.width + gap
        return cloth
      })
  }

  const drawLine = (hung) => {
    line.setTransform(ratio, 0, 0, ratio, 0, 0)
    line.clearRect(0, 0, width, height)
    const rope = (style, w, dy, dash = []) => {
      line.strokeStyle = style
      line.lineWidth = w
      line.setLineDash(dash)
      line.lineDashOffset = -offset
      line.beginPath()
      for (let x = -10; x <= width + 10; x += 12) line.lineTo(x, lineY(x) + dy)
      line.stroke()
    }
    rope('rgb(10 5 40 / 0.35)', 5, 5)
    rope('#d9b98a', 5, 0)
    rope('#a47d4c', 5, 0, [2, 6]) // the twist of the rope
    line.setLineDash([])

    hung.forEach((c) => {
      for (const u of [0.09, 0.91]) {
        const x = c.x + c.width * u
        const y = lineY(x)
        line.save()
        line.translate(x, y)
        line.rotate(-c.swing * 0.5)
        line.scale(scale, scale)
        line.fillStyle = 'rgb(20 5 40 / 0.3)'
        line.fillRect(-3, -14, 12, 42)
        for (const [left, color] of [[-6, '#c98f55'], [0.5, '#e2b27a']]) {
          line.fillStyle = color
          line.beginPath()
          line.roundRect(left, -17, 6, 42, 2)
          line.fill()
        }
        line.fillStyle = '#8d9099'
        line.fillRect(-7.5, 0, 15, 3.5)
        line.restore()
      }
    })
  }

  const render = () => {
    const widest = Math.max(...kinds.map((kind) => kind.width))
    const hung = cloths
      .map((cloth) => {
        const { kind } = cloth
        const x = ((((cloth.home + offset + widest * 1.5) % loop) + loop) % loop) - widest * 1.5
        cloth.x = x
        return {
          x,
          width: kind.width,
          height: kind.height,
          sag: 7 * scale,
          left: lineY(x) + 1,
          right: lineY(x + kind.width) + 1,
          swing: cloth.swing,
          bend: cloth.bend,
          billow: still ? 0 : 0.1 * Math.sin(time * 0.7 + cloth.seed) + 0.05 * Math.sin(time * 1.9 + cloth.seed * 3),
          folds: still ? 0.7 : 0.85 + 0.35 * Math.sin(time * 0.45 + cloth.seed),
          seed: cloth.seed,
          texture: kind.texture,
        }
      })
      .filter((c) => c.x < width + 80 && c.x + c.width > -80)
    renderer.draw(hung, time)
    drawLine(hung)
  }

  const tick = (now) => {
    const dt = Math.min(0.04, (now - last) / 1000)
    last = now
    if (!still) time += dt
    const before = speed
    if (drag) {
      speed = dt ? (drag.x - drag.seen) / dt : 0
      offset += drag.x - drag.seen
      drag.seen = drag.x
      speed = before + (speed - before) * 0.35
    } else {
      const rest = still || paused ? 0 : -DRIFT
      speed += (rest - speed) * Math.min(1, dt * 1.9)
      offset += speed * dt
    }
    const push = dt ? (speed - before) / dt : 0
    if (!still) {
      cloths.forEach((cloth) => {
        // A damped pendulum: the cloth lags behind when the line moves
        const wind = 0.5 * Math.sin(time * 1.1 + cloth.seed)
        const force = -34 * cloth.swing - 2.6 * cloth.spin - push * 0.0042 + wind
        cloth.spin += force * dt
        cloth.swing = Math.min(0.75, Math.max(-0.75, cloth.swing + cloth.spin * dt))
        cloth.bend += (-cloth.spin * 0.09 - cloth.bend) * Math.min(1, dt * 9)
      })
    }
    render()
    frame = requestAnimationFrame(tick)
  }

  const run = () => {
    cancelAnimationFrame(frame)
    if (!visible || destroyed) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }

  const onDown = (event) => {
    if (event.button) return
    drag = { x: event.clientX, seen: event.clientX }
    stage.setPointerCapture(event.pointerId)
    stage.dataset.dragging = 'true'
  }
  const onMove = (event) => {
    if (drag) {
      drag.x = event.clientX
      return
    }
    if (event.pointerType !== 'mouse') return
    // Brushing past a cloth sets it swinging
    const x = event.clientX - stage.getBoundingClientRect().left
    const cloth = cloths.find((c) => x > c.x && x < c.x + c.kind.width)
    if (cloth) cloth.spin += Math.max(-14, Math.min(14, event.movementX)) * 0.018
  }
  const onUp = () => {
    drag = null
    delete stage.dataset.dragging
  }

  await build()
  render()
  const seen = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    run()
  })
  seen.observe(stage)
  const resized = new ResizeObserver(() => {
    if (stage.clientWidth === width && stage.clientHeight === height) return
    build().then(() => {
      if (!destroyed) render()
    })
  })
  resized.observe(stage)
  // Phones may take the graphics away from a page in the background
  clothCanvas.addEventListener('webglcontextlost', () => {
    if (!destroyed) onLost()
  })
  const events = { pointerdown: onDown, pointermove: onMove, pointerup: onUp, pointercancel: onUp }
  Object.entries(events).forEach(([name, handler]) => stage.addEventListener(name, handler))

  return {
    setPaused(value) {
      paused = value
    },
    destroy() {
      destroyed = true
      cancelAnimationFrame(frame)
      seen.disconnect()
      resized.disconnect()
      Object.entries(events).forEach(([name, handler]) => stage.removeEventListener(name, handler))
      renderer.destroy()
    },
  }
}
