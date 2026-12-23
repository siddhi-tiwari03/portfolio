import './Stitch.css'
import { useCallback, useRef } from 'react'
import { motif } from '../../lib/motifs.js'
import { useSewing } from './useSewing.js'

// One embroidered motif, sewn when it scrolls into view. Decorative.
export default function Buta({ name, seed = 7, className = '' }) {
  const ref = useRef(null)
  const design = useCallback((width) => motif(name, width - 12, { x: 6, y: 6, seed }), [name, seed])
  useSewing(ref, design)
  return <canvas ref={ref} className={`buta ${className}`} aria-hidden="true" />
}
