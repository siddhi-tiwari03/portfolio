import { curve, flower, knot, leaf, random, stem } from './stitch.js'

/*
  The embroidered motifs (butas). Each is drawn on a 200 x 200 square and
  scaled to `size`; the thread keeps its real thickness at any size.
  They return stitches in sewing order.
*/

const { PI, cos, sin, atan2 } = Math

// A stem with leaves on alternating sides
export function branch(points, { leaves = 6, leafLength = 26, from = 0.12, to = 0.88, rnd, width = 2.3 }) {
  const line = curve(points)
  const out = stem(line, { rnd, width, length: 10 })
  for (let i = 0; i < leaves; i += 1) {
    const at = Math.floor(line.length * (from + ((to - from) * i) / Math.max(1, leaves - 1)))
    const [x, y] = line[at]
    const [nx, ny] = line[Math.min(at + 2, line.length - 1)]
    const heading = atan2(ny - y, nx - x)
    const side = i % 2 ? 1 : -1
    const length = leafLength * (0.8 + rnd() * 0.35)
    out.push(...leaf(x, y, length, length * 0.24, heading + side * (0.8 + rnd() * 0.25), { rnd }))
  }
  return out
}

const dots = (list, r, rnd) => list.map(([x, y]) => knot(x, y, r, rnd))

const MOTIFS = {
  // one flower on a leafy stem
  sprig: (p, s, rnd) => [
    ...branch([p(88, 196), p(98, 150), p(92, 110), p(104, 72)], { leaves: 6, leafLength: 44 * s, to: 0.75, rnd }),
    ...flower(...p(106, 50), 42 * s, 6, 0.2, { rnd }),
  ],
  // keri: the mango, or paisley
  keri: (p, s, rnd) => {
    const outline = [p(112, 190), p(56, 176), p(34, 126), p(56, 76), p(100, 56), p(128, 34), p(122, 12), p(152, 34), p(160, 84), p(162, 140), p(112, 190)]
    const inner = [p(110, 172), p(68, 160), p(52, 124), p(70, 88), p(108, 70), p(138, 48), p(144, 92), p(146, 136), p(110, 172)]
    const beads = curve(inner, 13 * s).filter((_, i) => i % 1 === 0)
    return [
      ...stem(curve(outline), { rnd, width: 3 }),
      ...stem(curve(outline).map(([x, y]) => [x + 2.6, y + 2.6]), { rnd }),
      ...dots(beads, 1.8, rnd),
      ...flower(...p(102, 124), 34 * s, 7, 0, { rnd }),
      ...leaf(...p(124, 88), 34 * s, 8 * s, -PI / 2.6, { rnd }),
    ]
  },
  // kamal: the lotus
  kamal: (p, s, rnd) => {
    const out = branch([p(100, 198), p(96, 170), p(100, 146)], { leaves: 0, rnd, width: 3 })
    for (const side of [-1, 1]) out.push(...leaf(...p(100, 180), 74 * s, 14 * s, -PI / 2 + side * 1.25, { rnd }))
    for (const a of [-1.25, 1.25, -0.85, 0.85, -0.44, 0.44, 0]) {
      out.push(...leaf(...p(100, 146), (112 - Math.abs(a) * 26) * s, 17 * s, -PI / 2 + a, { rnd }))
    }
    return [...out, ...dots([p(72, 26), p(100, 16), p(128, 26), p(46, 48), p(154, 48)], 3 * s + 1, rnd)]
  },
  // three small flowers on one branch
  guchha: (p, s, rnd) => [
    ...branch([p(100, 198), p(104, 150), p(94, 100), p(100, 56)], { leaves: 4, leafLength: 34 * s, to: 0.6, rnd }),
    ...branch([p(102, 132), p(130, 112), p(150, 90)], { leaves: 1, leafLength: 24 * s, rnd }),
    ...branch([p(98, 122), p(70, 108), p(50, 92)], { leaves: 1, leafLength: 24 * s, rnd }),
    ...flower(...p(100, 40), 34 * s, 5, 0.3, { rnd }),
    ...flower(...p(156, 78), 26 * s, 5, 0.9, { rnd }),
    ...flower(...p(44, 80), 26 * s, 5, 0, { rnd }),
  ],
  // sitara: a star flower ringed with leaves and knots
  sitara: (p, s, rnd) => {
    const out = flower(...p(100, 100), 52 * s, 8, 0, { rnd })
    for (let i = 0; i < 8; i += 1) {
      const a = ((i + 0.5) / 8) * PI * 2
      out.push(...leaf(...p(100 + cos(a) * 46, 100 + sin(a) * 46), 40 * s, 8 * s, a, { rnd }))
      out.push(knot(...p(100 + cos(a + PI / 8) * 68, 100 + sin(a + PI / 8) * 68), 2.6 * s + 0.8, rnd))
    }
    return out
  },
  // a bud between two long leaves
  kali: (p, s, rnd) => [
    ...branch([p(100, 198), p(98, 150), p(102, 100)], { leaves: 0, rnd, width: 3 }),
    ...leaf(...p(99, 168), 84 * s, 15 * s, -PI / 2 - 0.75, { rnd }),
    ...leaf(...p(99, 160), 84 * s, 15 * s, -PI / 2 + 0.75, { rnd }),
    ...leaf(...p(102, 102), 72 * s, 15 * s, -PI / 2 - 0.36, { rnd }),
    ...leaf(...p(102, 102), 72 * s, 15 * s, -PI / 2 + 0.36, { rnd }),
    ...leaf(...p(102, 102), 90 * s, 17 * s, -PI / 2, { rnd }),
    ...dots([p(60, 22), p(144, 22), p(102, 2)], 2.6 * s + 0.8, rnd),
  ],
}

export function motif(name, size, { x = 0, y = 0, seed = 7 } = {}) {
  const s = size / 200
  return MOTIFS[name]((px, py) => [x + px * s, y + py * s], s, random(seed))
}
