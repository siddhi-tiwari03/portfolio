import { useEffect, useState } from 'react'
import { profile } from '../../data/profile.js'
import './BackToTop.css'

// A shirt button whose thread is sewn into an arrow. Shows once the hero is out of view.
export default function BackToTop() {
  const [shown, setShown] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setShown(!entry.isIntersecting))
    observer.observe(document.getElementById('top'))
    return () => observer.disconnect()
  }, [])

  return (
    <a className={`to-top${shown ? ' to-top--shown' : ''}`} href="#top" aria-label={profile.backToTopLabel}>
      <svg viewBox="0 0 56 56" aria-hidden="true">
        <circle className="to-top__disc" cx="28" cy="28" r="27" />
        <circle className="to-top__rim" cx="28" cy="28" r="21.5" />
        <g className="to-top__holes">
          <circle cx="28" cy="16" r="3.4" />
          <circle cx="17.5" cy="27" r="3.4" />
          <circle cx="38.5" cy="27" r="3.4" />
          <circle cx="28" cy="40" r="3.4" />
        </g>
        <path className="to-top__thread" d="M17.5 27 28 16 38.5 27M28 16V40" />
      </svg>
    </a>
  )
}
