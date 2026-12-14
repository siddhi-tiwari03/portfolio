/*
  Topographic contour lines, generated (no image files).

  Each "map" is a set of nested, organic closed loops around a peak, like the
  rings on a survey map. The rings drift slightly as they grow so the spacing is
  uneven (steeper on one side), and every 4th ring is an "index contour".
  Output is plain SVG path data, computed once when the module loads.
*/

const TAU = Math.PI * 2

// Small deterministic random generator, so the art is the same on every load.
function seeded(seed) {
  let t = seed >>> 0
  return () => {
    t = (t + 0x6d2b79f5) >>> 0
    let r = Math.imul(t ^ (t >>> 15), 1 | t)
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r)
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

// Closed Catmull-Rom spline through the points, as cubic Bezier path data.
function smoothClosedPath(points) {
  const n = points.length
  const at = (i) => points[(i + n) % n]
  let d = `M${at(0)[0].toFixed(1)} ${at(0)[1].toFixed(1)}`
  for (let i = 0; i < n; i += 1) {
    const [p0, p1, p2, p3] = [at(i - 1), at(i), at(i + 1), at(i + 2)]
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6]
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6]
    d += ` C${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`
  }
  return `${d} Z`
}

/**
 * @param {object} o
 * @param {number} o.rings   number of contour lines
 * @param {number} o.step    average spacing between rings (px, in the SVG's own units)
 * @param {number} o.seed    changes the terrain shape
 * @param {[number, number]} o.drift  how far the centre moves per ring (makes one side steeper)
 * @returns {{ d: string, index: boolean }[]} innermost ring first
 */
export function contourMap({ rings, step, seed, drift = [0, 0] }) {
  const rand = seeded(seed)
  // A few low-frequency waves shape the terrain; each ring nudges their phase.
  const waves = [2, 3, 5, 7].map((freq, i) => ({
    freq,
    amp: [0.16, 0.09, 0.05, 0.025][i] * (0.75 + rand() * 0.5),
    phase: rand() * TAU,
    turn: (rand() - 0.5) * 0.35,
  }))
  const samples = 64
  const result = []

  for (let ring = 1; ring <= rings; ring += 1) {
    const radius = step * ring * (0.92 + rand() * 0.16)
    const cx = drift[0] * ring
    const cy = drift[1] * ring
    const points = []
    for (let s = 0; s < samples; s += 1) {
      const angle = (s / samples) * TAU
      let wobble = 1
      for (const w of waves) wobble += w.amp * Math.sin(w.freq * angle + w.phase + w.turn * ring)
      points.push([cx + Math.cos(angle) * radius * wobble, cy + Math.sin(angle) * radius * wobble])
    }
    result.push({ d: smoothClosedPath(points), index: ring % 4 === 0 })
  }
  return result
}
