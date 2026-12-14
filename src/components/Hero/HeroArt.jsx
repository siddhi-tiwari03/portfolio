import { contourMap } from './contours.js'
import './HeroArt.css'

/*
  Supporting artwork behind the Hero: an editorial paper collage with
  topographic contour lines. Purely decorative: absolutely positioned, behind
  the content, ignores the pointer, hidden from screen readers.

  Layers (back to front):
    - paper cutouts: a dusty-blue arch off the right edge, a pale-pink cut circle
      in the top-left corner (the lavender circle behind the ID card lives in
      Hero.css, on the lanyard column, so it always follows the card)
    - contour maps: a large one off the far right, a small one in the lower-left corner
    - halftone: two tiny fading dot patches in empty corners
*/

// `size` is the SVG's own coordinate box; outer rings may spill past it (overflow is visible).
const MAPS = {
  // Large terrain whose peak sits just off the right edge
  right: { size: 1000, rings: 14, step: 30, seed: 7, drift: [-4, 2.5] },
  // Small terrain tucked into the lower-left corner
  corner: { size: 560, rings: 7, step: 25, seed: 23, drift: [3, -2] },
}

const PATHS = Object.fromEntries(
  Object.entries(MAPS).map(([name, map]) => [name, contourMap(map)]),
)

function Contours({ name }) {
  const { size } = MAPS[name]
  const half = size / 2
  return (
    <svg
      className={`hero-art__contours hero-art__contours--${name}`}
      viewBox={`${-half} ${-half} ${size} ${size}`}
      focusable="false"
    >
      {PATHS[name].map((ring, i) => (
        <path
          key={i}
          d={ring.d}
          className={ring.index ? 'hero-art__index' : i % 2 ? 'hero-art__line' : 'hero-art__line hero-art__line--alt'}
        />
      ))}
    </svg>
  )
}

export default function HeroArt() {
  return (
    <div className="hero-art" aria-hidden="true">
      <span className="hero-art__paper hero-art__paper--arch" />
      <span className="hero-art__paper hero-art__paper--pink" />
      <Contours name="right" />
      <Contours name="corner" />
      <span className="hero-art__halftone hero-art__halftone--top" />
      <span className="hero-art__halftone hero-art__halftone--bottom" />
    </div>
  )
}
