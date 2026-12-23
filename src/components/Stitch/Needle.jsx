import './Stitch.css'

// The needle that follows the last stitch. Its tip is at the element's top left corner.
export default function Needle({ ref }) {
  return (
    <span ref={ref} className="needle" aria-hidden="true">
      <svg viewBox="0 0 90 90" width="90" height="90">
        <path className="needle__shade" d="M4 6 L74 72 L80 80 L70 76 Z" />
        <path className="needle__steel" d="M0 0 L74 66 Q84 76 80 80 Q76 84 66 74 Z" />
        <path className="needle__eye" d="M68 68 L76 76" />
      </svg>
    </span>
  )
}
