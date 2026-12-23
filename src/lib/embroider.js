/*
  Turns a picture on white paper (a logo) into embroidery.

  The white is taken out, then thread is laid over what is left. Every stitch
  takes the color of the picture under it and never leaves its shapes, so the
  design stays exactly as drawn, down to small lettering.
*/

const ANGLE = -0.42 // direction of the thread

const shade = ([r, g, b], amount) => {
  const to = amount < 0 ? 0 : 255
  const k = Math.abs(amount)
  return `rgb(${[r, g, b].map((c) => Math.round(c + (to - c) * k)).join(' ')})`
}

// White paper and soft grey shadows become transparent.
function cutOut(ctx, width, height) {
  const picture = ctx.getImageData(0, 0, width, height)
  const { data } = picture
  for (let i = 0; i < data.length; i += 4) {
    const min = Math.min(data[i], data[i + 1], data[i + 2])
    const max = Math.max(data[i], data[i + 1], data[i + 2])
    const grey = max - min < 16 && min > 110
    const a = grey ? 0 : Math.min(1, ((255 - min) * 4) / 255)
    for (let c = 0; c < 3; c += 1) data[i + c] = a ? Math.max(0, (data[i + c] - 255 * (1 - a)) / a) : 0
    data[i + 3] = a * 255
  }
  ctx.putImageData(picture, 0, 0)
  return data
}

// Lets the browser scroll and paint between slices of work
export const breathe = () => new Promise((resolve) => setTimeout(resolve))
const SLICE = 8 // ms

/* `ratio` is the number of canvas pixels per CSS pixel. */
export async function embroider(image, width, height, ratio, rnd) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.round(width * ratio)
  canvas.height = Math.round(height * ratio)
  const ctx = canvas.getContext('2d', { willReadFrequently: true })
  ctx.imageSmoothingQuality = 'high'
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height)
  const data = cutOut(ctx, canvas.width, canvas.height)

  const colorAt = (x, y) => {
    const ix = Math.round(x)
    const iy = Math.round(y)
    if (ix < 0 || iy < 0 || ix >= canvas.width || iy >= canvas.height) return null
    const i = (iy * canvas.width + ix) * 4
    return data[i + 3] > 150 ? [data[i], data[i + 1], data[i + 2]] : null
  }

  ctx.globalCompositeOperation = 'source-atop' // only paint inside the shapes
  ctx.lineCap = 'round'
  const cos = Math.cos(ANGLE)
  const sin = Math.sin(ANGLE)
  const thread = 1.7 * ratio
  const longest = 13 * ratio
  const reach = Math.hypot(canvas.width, canvas.height)

  const line = (u1, u2, v, style, w) => {
    ctx.strokeStyle = style
    ctx.lineWidth = w
    ctx.beginPath()
    ctx.moveTo(u1 * cos - v * sin, u1 * sin + v * cos)
    ctx.lineTo(u2 * cos - v * sin, u2 * sin + v * cos)
    ctx.stroke()
  }
  const stitch = (u1, u2, v, color) => {
    if (u2 - u1 < 2.5 * ratio) return
    const tint = shade(color, (rnd() - 0.55) * 0.2)
    line(u1, u2, v + thread * 0.45, shade(color, -0.36), thread * 0.7)
    line(u1 + thread * 0.3, u2 - thread * 0.3, v, tint, thread * 0.92)
    line(u1 + (u2 - u1) * 0.25, u1 + (u2 - u1) * 0.7, v - thread * 0.2, shade(color, 0.42), thread * 0.26)
  }

  let row = 0
  let since = performance.now()
  for (let v = -reach; v < reach; v += thread, row += 1) {
    if (performance.now() - since > SLICE) {
      await breathe()
      since = performance.now()
    }
    let start = null
    let color = null
    // Stitches in neighbouring rows end at different places, like bricks
    let limit = longest * (0.4 + ((row * 0.37) % 0.6))
    for (let u = -reach; u < reach; u += 1) {
      const here = colorAt(u * cos - v * sin, u * sin + v * cos)
      const other = here && color && Math.abs(here[0] - color[0]) + Math.abs(here[1] - color[1]) + Math.abs(here[2] - color[2]) > 70
      if (start !== null && (!here || other || u - start > limit)) {
        stitch(start, u, v, color)
        start = null
        limit = longest
      }
      if (here && start === null) {
        start = u
        color = here
      }
    }
  }
  return canvas
}
