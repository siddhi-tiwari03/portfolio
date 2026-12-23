/*
  A tiny embroidery machine for <canvas>.

  Everything becomes a flat list of stitches, in sewing order:
    { x1, y1, x2, y2, w, t }   a thread from one hole to the next (t = 0..1 tint)
    { x1, y1, r, t, knot: true }   a small French knot
  so a design can be sewn a few stitches at a time, or all at once.

  Shapes:  satin fills (petals, leaves, letters), stem stitch (lines),
           running stitch (dashes) and knots, the basic stitches of chikankari.
*/

export function random(seed) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

// Long threads would sag, so a run is split into brick-like pieces.
function pushRun(out, a, b, row, place, { maxLength, width, rnd }) {
  const length = b - a
  if (length < 0.8) return
  const cuts = [a]
  if (length > maxLength) {
    const offset = (row % 3) * (maxLength / 3)
    for (let c = Math.ceil((a - offset) / maxLength) * maxLength + offset; c < b; c += maxLength) {
      if (c - cuts[cuts.length - 1] > 4 && b - c > 4) cuts.push(c)
    }
  }
  cuts.push(b)
  for (let i = 0; i < cuts.length - 1; i += 1) {
    const [x1, y1] = place(cuts[i] - rnd() * 0.7)
    const [x2, y2] = place(cuts[i + 1] + rnd() * 0.7)
    out.push({ x1, y1, x2, y2, w: width, t: rnd() })
  }
}

/* Satin fill of a polygon [[x, y], ...]. `angle` is the direction of the thread. */
export function satin(points, { angle = 0, spacing = 2.2, maxLength = 26, width = 2.3, rnd }) {
  const out = []
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const turned = points.map(([x, y]) => [x * cos + y * sin, -x * sin + y * cos])
  const ys = turned.map((p) => p[1])
  const bottom = Math.max(...ys)
  let row = 0
  for (let y = Math.min(...ys) + spacing / 2; y < bottom; y += spacing, row += 1) {
    const hits = []
    turned.forEach(([ax, ay], i) => {
      const [bx, by] = turned[(i + 1) % turned.length]
      if (ay <= y !== by <= y) hits.push(ax + ((y - ay) / (by - ay)) * (bx - ax))
    })
    hits.sort((a, b) => a - b)
    const place = (x) => [x * cos - y * sin, x * sin + y * cos]
    for (let i = 0; i + 1 < hits.length; i += 2) {
      pushRun(out, hits[i], hits[i + 1], row, place, { maxLength, width, rnd })
    }
  }
  return out
}

/*
  Satin fill of text. The word is drawn to a hidden canvas, then every thread
  line is checked against it, so any font and any script can be embroidered.
*/
export function satinText(text, { x, y, font, size, angle = -0.32, spacing = 2.3, maxLength = 34, width = 2.5, rnd }) {
  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.font = font
  const pad = Math.ceil(size * 0.3)
  const w = Math.ceil(ctx.measureText(text).width) + pad * 2
  const h = Math.ceil(size * 1.9)
  const baseline = size * 1.25
  canvas.width = w
  canvas.height = h
  ctx.font = font
  ctx.fillText(text, pad, baseline)
  const alpha = ctx.getImageData(0, 0, w, h).data
  const inside = (px, py) => {
    const ix = px | 0
    const iy = py | 0
    return ix >= 0 && iy >= 0 && ix < w && iy < h && alpha[(iy * w + ix) * 4 + 3] > 120
  }

  const out = []
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const corners = [[0, 0], [w, 0], [0, h], [w, h]].map(([cx, cy]) => [cx * cos + cy * sin, -cx * sin + cy * cos])
  const [left, right] = [Math.min(...corners.map((c) => c[0])), Math.max(...corners.map((c) => c[0]))]
  const [top, bottom] = [Math.min(...corners.map((c) => c[1])), Math.max(...corners.map((c) => c[1]))]
  let row = 0
  for (let v = top; v < bottom; v += spacing, row += 1) {
    let start = null
    const place = (u) => [u * cos - v * sin + x - pad, u * sin + v * cos + y - baseline]
    for (let u = left; u <= right; u += 1) {
      const on = inside(u * cos - v * sin, u * sin + v * cos)
      if (on && start === null) start = u
      if (!on && start !== null) {
        pushRun(out, start, u, row, place, { maxLength, width, rnd })
        start = null
      }
    }
  }
  // Sew across the word in narrow columns, top to bottom, like a hand working along it
  const column = size * 0.22
  const key = (s) => Math.floor((s.x1 + s.x2) / 2 / column)
  return out.sort((a, b) => key(a) - key(b) || a.y1 - b.y1)
}

/* Slides a design sideways so its first thread starts exactly at `x`. */
export function alignLeft(stitches, x) {
  const shift = x - stitches.reduce((min, s) => Math.min(min, s.x1, s.x2), Infinity)
  return stitches.map((s) => ({ ...s, x1: s.x1 + shift, x2: s.x2 + shift }))
}

/* Points along a smooth curve through the given points (Catmull-Rom). */
export function curve(points, step = 3) {
  const out = []
  for (let i = 0; i < points.length - 1; i += 1) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const n = Math.max(2, Math.ceil(Math.hypot(p2[0] - p1[0], p2[1] - p1[1]) / step))
    for (let j = 0; j < n; j += 1) {
      const t = j / n
      out.push(
        [0, 1].map(
          (k) =>
            0.5 *
            (2 * p1[k] +
              (p2[k] - p0[k]) * t +
              (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t * t +
              (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t * t * t),
        ),
      )
    }
  }
  out.push(points[points.length - 1])
  return out
}

/* A solid, rope-like line: short stitches that overlap by half. */
export function stem(line, { length = 9, width = 2.3, rnd }) {
  const out = []
  let last = 0
  let travelled = 0
  for (let i = 1; i < line.length; i += 1) {
    travelled += Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1])
    if (travelled >= length / 2 || i === line.length - 1) {
      const [ax, ay] = line[last]
      const [bx, by] = line[i]
      const d = Math.hypot(bx - ax, by - ay) || 1
      const ex = ((bx - ax) / d) * length * 0.3
      const ey = ((by - ay) / d) * length * 0.3
      const nx = (-(by - ay) / d) * 0.7
      const ny = ((bx - ax) / d) * 0.7
      out.push({ x1: ax - ex - nx, y1: ay - ey - ny, x2: bx + ex + nx, y2: by + ey + ny, w: width, t: rnd() })
      last = i
      travelled = 0
    }
  }
  return out
}

export const knot = (x, y, r, rnd) => ({ x1: x, y1: y, x2: x, y2: y, r, t: rnd(), knot: true })

/* A leaf (or petal) from its base point, two satin halves meeting at the vein. */
export function leaf(x, y, length, breadth, rotation, options) {
  const { rnd, slant = 0.75, ...rest } = options
  const cos = Math.cos(rotation)
  const sin = Math.sin(rotation)
  const place = (u, v) => [x + u * cos - v * sin, y + u * sin + v * cos]
  const half = (side) => {
    const edge = [place(0, 0)]
    for (let i = 1; i < 14; i += 1) {
      const t = i / 14
      edge.push(place(t * length, side * breadth * Math.sin(Math.PI * t ** 0.85) ** 0.9))
    }
    edge.push(place(length, 0))
    edge.push(place(length * 0.5, side * 0.7))
    return satin(edge, { angle: rotation + side * slant, rnd, ...rest })
  }
  return [...half(-1), ...half(1)]
}

export function flower(x, y, radius, petals, rotation, options) {
  const { rnd } = options
  const out = []
  const inner = radius * 0.2
  for (let i = 0; i < petals; i += 1) {
    const a = rotation + (i / petals) * Math.PI * 2
    out.push(
      ...leaf(x + Math.cos(a) * inner, y + Math.sin(a) * inner, radius - inner, radius * (1.25 / petals + 0.06), a, options),
    )
  }
  const size = Math.max(1.8, radius * 0.075)
  out.push(knot(x, y, size, rnd))
  for (let i = 0; i < 6; i += 1) {
    const a = rotation + (i / 6) * Math.PI * 2
    out.push(knot(x + Math.cos(a) * size * 2.1, y + Math.sin(a) * size * 2.1, size * 0.85, rnd))
  }
  return out
}

/* ---------- Painting ---------- */

export const WHITE_THREAD = { tints: ['#ffffff', '#f6f1f7', '#eae1ee', '#fffdfd'], shine: 'rgb(255 255 255 / 0.9)' }

export function paint(ctx, s, { thread = WHITE_THREAD, shadow = 'rgb(40 5 30 / 0.28)' } = {}) {
  const tint = thread.tints[Math.floor(s.t * thread.tints.length) % thread.tints.length]
  if (s.knot) {
    ctx.fillStyle = shadow
    ctx.beginPath()
    ctx.arc(s.x1 + 0.9, s.y1 + 1.4, s.r, 0, 7)
    ctx.fill()
    ctx.fillStyle = tint
    ctx.beginPath()
    ctx.arc(s.x1, s.y1, s.r, 0, 7)
    ctx.fill()
    ctx.strokeStyle = shadow
    ctx.lineWidth = Math.max(0.5, s.r * 0.22)
    ctx.beginPath()
    ctx.arc(s.x1, s.y1, s.r * 0.5, s.t * 6, s.t * 6 + 4)
    ctx.stroke()
    return
  }
  ctx.lineCap = 'round'
  ctx.strokeStyle = shadow
  ctx.lineWidth = s.w
  ctx.beginPath()
  ctx.moveTo(s.x1 + 0.7, s.y1 + 1.5)
  ctx.lineTo(s.x2 + 0.7, s.y2 + 1.5)
  ctx.stroke()
  ctx.strokeStyle = tint
  ctx.beginPath()
  ctx.moveTo(s.x1, s.y1)
  ctx.lineTo(s.x2, s.y2)
  ctx.stroke()
  // Light catches the middle of the thread
  ctx.strokeStyle = thread.shine
  ctx.lineWidth = s.w * 0.35
  ctx.beginPath()
  ctx.moveTo(s.x1 * 0.7 + s.x2 * 0.3, s.y1 * 0.7 + s.y2 * 0.3 - 0.4)
  ctx.lineTo(s.x1 * 0.3 + s.x2 * 0.7, s.y1 * 0.3 + s.y2 * 0.7 - 0.4)
  ctx.stroke()
}
