import { forwardRef, useId } from 'react'
import './Chibi.css'

/*
  Chibi Siddhi, anime cel style: flat fills, dark line art, glossy eyes.
  Inline SVG so it stays crisp and takes its colors from tokens.css.

  viewBox 200 x 260. The hands sit on y = 178: the "edge" she grips when
  peeking (CHIBI_EDGE). `look` = { x, y } in -1..1 moves the irises.
  `mood` = 'happy' | 'oops' (worried brows, wobbly mouth, sweat drop; for error pages).
*/

export const CHIBI_EDGE = 178 / 260
export const CHIBI_EYE_LINE = 108 / 260
export const CHIBI_HEAD_VIEWBOX = '18 6 164 164'

const IRIS_RANGE_X = 4.2
const IRIS_RANGE_Y = 3.6

function Eye({ cx, cy, side, look, idPrefix }) {
  const clipId = `${idPrefix}-eye-${side}`
  const ix = look.x * IRIS_RANGE_X
  const iy = look.y * IRIS_RANGE_Y
  const wing =
    side === 'left'
      ? `M${cx - 13} ${cy - 3} l-4.5 -2.5`
      : `M${cx + 13} ${cy - 4} l4.5 -2.5`

  return (
    <g className="chibi__eye">
      <clipPath id={clipId}>
        <ellipse cx={cx} cy={cy} rx="12" ry="14" />
      </clipPath>
      <ellipse className="chibi__eye-white" cx={cx} cy={cy} rx="12" ry="14" />
      <g clipPath={`url(#${clipId})`}>
        <g className="chibi__iris" transform={`translate(${ix} ${iy})`}>
          <ellipse cx={cx} cy={cy + 1} rx="10" ry="12.5" fill={`url(#${idPrefix}-iris)`} />
          <ellipse className="chibi__pupil" cx={cx} cy={cy + 2} rx="5" ry="6.5" />
          <path
            className="chibi__glint"
            d={`M${cx - 7} ${cy + 7} Q${cx} ${cy + 13} ${cx + 7} ${cy + 7} Q${cx} ${cy + 10} ${cx - 7} ${cy + 7} Z`}
          />
          <ellipse className="chibi__sparkle" cx={cx - 4} cy={cy - 4} rx="3.8" ry="4.6" />
          <circle className="chibi__sparkle" cx={cx + 4.5} cy={cy + 5.5} r="1.7" />
        </g>
      </g>
      <path className="chibi__lash" d={`M${cx - 14} ${cy - 3} Q${cx - 1} ${cy - 18} ${cx + 14} ${cy - 4}`} />
      <path className="chibi__lash" d={wing} />
      <path className="chibi__lower-lash" d={`M${cx - 6} ${cy + 14} Q${cx} ${cy + 15.5} ${cx + 6} ${cy + 14}`} />
    </g>
  )
}

function Flower({ x, y }) {
  const petals = [0, 72, 144, 216, 288].map((deg) => {
    const r = (deg * Math.PI) / 180
    return <circle key={deg} cx={x + Math.cos(r) * 2.6} cy={y + Math.sin(r) * 2.6} r="1.5" />
  })
  return (
    <g className="chibi__flower">
      {petals}
      <circle className="chibi__flower-center" cx={x} cy={y} r="1.1" />
    </g>
  )
}

function Hand({ cx, cy }) {
  return (
    <g className="chibi__hand">
      <ellipse className="chibi__skin chibi__ink" cx={cx} cy={cy} rx="10.5" ry="9" />
      <path
        className="chibi__crease"
        d={`M${cx - 5} ${cy - 5} q2 2 0 4.5 M${cx} ${cy - 6} q2 2 0 4.5 M${cx + 5} ${cy - 5} q2 2 0 4.5`}
      />
      {/* henna */}
      <circle className="chibi__henna-ring" cx={cx} cy={cy + 3} r="2.6" />
      <circle className="chibi__henna" cx={cx} cy={cy + 3} r="0.9" />
      <circle className="chibi__henna" cx={cx - 5.5} cy={cy + 4} r="0.8" />
      <circle className="chibi__henna" cx={cx + 5.5} cy={cy + 4} r="0.8" />
    </g>
  )
}

const Chibi = forwardRef(function Chibi(
  { look = { x: 0, y: 0 }, mood = 'happy', className = '', viewBox = '0 0 200 260', ...rest },
  ref,
) {
  // Unique per instance: the loader and the peeker can be on screen together.
  const idPrefix = `chibi${useId().replace(/[^a-zA-Z0-9]/g, '')}`

  return (
    <svg
      ref={ref}
      className={`chibi chibi--${mood} ${className}`}
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      <defs>
        <linearGradient id={`${idPrefix}-iris`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0.15" style={{ stopColor: 'var(--chibi-iris-top)' }} />
          <stop offset="1" style={{ stopColor: 'var(--chibi-iris-bottom)' }} />
        </linearGradient>
      </defs>

      <g className="chibi__figure">
        {/* Hair, back layer with layered, flicked ends */}
        <path
          className="chibi__hair chibi__ink"
          d="M100 22 C50 22 28 58 32 104 C34 128 30 146 22 160 C30 158 34 166 44 164 C46 170 56 170 60 164 L140 164 C144 170 154 170 156 164 C166 166 170 158 178 160 C170 146 166 128 168 104 C172 58 150 22 100 22 Z"
        />
        <path className="chibi__hair-shade" d="M60 138 C72 150 128 150 140 138 L142 163 L58 163 Z" />

        {/* Legs and shoes */}
        <rect className="chibi__legging chibi__ink" x="84" y="232" width="12" height="15" rx="5" />
        <rect className="chibi__legging chibi__ink" x="104" y="232" width="12" height="15" rx="5" />
        <ellipse className="chibi__shoe chibi__ink" cx="89" cy="249" rx="9.5" ry="5" />
        <ellipse className="chibi__shoe chibi__ink" cx="111" cy="249" rx="9.5" ry="5" />

        {/* Kurta */}
        <path
          className="chibi__kurta chibi__ink"
          d="M62 158 C74 150 126 150 138 158 C150 168 152 196 154 236 L46 236 C48 196 50 168 62 158 Z"
        />
        <g className="chibi__embroidery">
          <path className="chibi__stitch" d="M90 156 Q100 167 110 156" />
          <path className="chibi__stitch" d="M100 166 V192" />
          <path className="chibi__vine" d="M68 214 q8 -8 16 0" />
          <path className="chibi__vine" d="M116 214 q8 -8 16 0" />
          <path className="chibi__stitch" d="M49 229 H151" />
          <Flower x={76} y={204} />
          <Flower x={124} y={204} />
          <Flower x={100} y={214} />
          <Flower x={86} y={224} />
          <Flower x={114} y={224} />
        </g>
        <path className="chibi__collar" d="M88 153 Q100 166 112 153" />

        {/* Sleeves */}
        <path
          className="chibi__kurta-shade chibi__ink"
          d="M62 158 C50 165 42 180 43 198 C50 201 58 199 65 194 C64 184 66 172 70 165 Z"
        />
        <path
          className="chibi__kurta-shade chibi__ink"
          d="M138 158 C150 165 158 180 157 198 C150 201 142 199 135 194 C136 184 134 172 130 165 Z"
        />
        <path className="chibi__stitch" d="M46 193 Q54 197 63 190" />
        <path className="chibi__stitch" d="M154 193 Q146 197 137 190" />

        {/* Neck */}
        <path className="chibi__skin-shade chibi__ink" d="M92 140 H108 V155 Q100 159 92 155 Z" />

        {/* Face */}
        <path
          className="chibi__skin chibi__ink"
          d="M54 98 C54 66 76 50 100 50 C124 50 146 66 146 98 C146 128 126 146 100 146 C74 146 54 128 54 98 Z"
        />
        <path
          className="chibi__face-shade"
          d="M56 92 C64 86 70 86 76 86 L74 96 C84 88 94 78 101 66 C109 80 120 88 128 90 L129 98 C136 92 141 92 145 96 L145 84 C130 70 114 60 100 58 C86 62 70 70 56 84 Z"
        />

        {/* Blush with little hatch marks */}
        <ellipse className="chibi__blush" cx="68" cy="127" rx="10" ry="5.5" />
        <ellipse className="chibi__blush" cx="132" cy="127" rx="10" ry="5.5" />
        <path className="chibi__blush-lines" d="M63 129 l3 -5 M68 130 l3 -5 M73 129 l3 -5" />
        <path className="chibi__blush-lines" d="M127 129 l3 -5 M132 130 l3 -5 M137 129 l3 -5" />

        <Eye cx={79} cy={108} side="left" look={look} idPrefix={idPrefix} />
        <Eye cx={121} cy={108} side="right" look={look} idPrefix={idPrefix} />

        <path className="chibi__nose" d="M99.5 118 l1.6 1.8" />

        {/* Mouth: small happy smile */}
        <g className="chibi__mouth-happy">
          <path
            className="chibi__mouth chibi__ink-thin"
            d="M94 127 Q100 129 106 127 Q105.5 134.5 100 134.5 Q94.5 134.5 94 127 Z"
          />
          <ellipse className="chibi__tongue" cx="100" cy="132.4" rx="3" ry="1.5" />
        </g>
        {/* Mouth: oops, a small wobbly line */}
        <path className="chibi__mouth-oops" d="M93 131 q3.5 -3 7 0 t7 0" />

        {/* Hair, front: cap, fringe clumps swept from a slightly off-centre part, side strands */}
        <path
          className="chibi__hair chibi__ink"
          d="M48 106 C40 60 66 28 102 28 C138 28 162 60 152 106 C148 84 134 62 106 50 C80 58 58 78 48 106 Z"
        />
        <path
          className="chibi__hair chibi__ink"
          d="M104 38 C124 40 142 56 148 98 C141 89 134 83 127 80 C129 85 128 89 127 92 C120 80 111 66 104 50 Z"
        />
        <path
          className="chibi__hair chibi__ink"
          d="M106 40 C86 44 64 58 56 96 C63 90 70 84 78 81 C75 86 73 89 72 92 C84 84 96 70 106 52 Z"
        />
        <path className="chibi__hair chibi__ink" d="M108 48 C113 60 115 72 113 86 C121 74 119 58 111 48 Z" />
        <path className="chibi__hair chibi__ink" d="M106 46 C102 60 96 74 88 92 C99 84 106 72 110 58 Z" />
        <path
          className="chibi__hair chibi__ink"
          d="M50 100 C44 122 48 142 38 160 C45 160 50 157 54 151 C56 157 60 159 63 157 C60 140 60 120 58 104 Z"
        />
        <path
          className="chibi__hair chibi__ink"
          d="M150 100 C156 122 152 142 162 160 C155 160 150 157 146 151 C144 157 140 159 137 157 C140 140 140 120 142 104 Z"
        />
        <ellipse className="chibi__hair-shine" cx="76" cy="52" rx="9" ry="4.5" transform="rotate(-35 76 52)" />
        <ellipse className="chibi__hair-shine" cx="94" cy="41" rx="7" ry="3.8" transform="rotate(-15 94 41)" />
        <ellipse className="chibi__hair-shine" cx="132" cy="50" rx="6" ry="3.4" transform="rotate(30 132 50)" />

        {/* Brows sit on top of the fringe, anime style */}
        <g className="chibi__brows-happy">
          <path className="chibi__brow" d="M70 87 Q78 84 86 86.5" />
          <path className="chibi__brow" d="M114 86.5 Q122 84 130 87" />
        </g>
        <g className="chibi__brows-oops">
          <path className="chibi__brow" d="M70 89 Q78 88 86 83" />
          <path className="chibi__brow" d="M114 83 Q122 88 130 89" />
        </g>
        {/* Sweat drop, oops only */}
        <path
          className="chibi__sweat chibi__ink-thin"
          d="M150 70 C146 78 143 83 143 87 A7 7 0 0 0 157 87 C157 83 154 78 150 70 Z"
        />

        {/* Hands gripping the edge */}
        <Hand cx={64} cy={178} />
        <Hand cx={136} cy={178} />
      </g>
    </svg>
  )
})

export default Chibi
