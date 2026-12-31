import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile.js'
import './Nav.css'

// A woven label, stitched on at both ends.
export default function Nav() {
  const [open, setOpen] = useState(false)
  const navRef = useRef(null)
  const buttonRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setOpen(false)
      buttonRef.current?.focus()
    }
    const onPointerDown = (event) => {
      if (!navRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [open])

  return (
    <header ref={navRef} className="nav">
      <a className="nav__brand" href="#top" onClick={() => setOpen(false)}>
        <img src="/favicon.svg" alt="" width="34" height="34" />
        {profile.name}
      </a>
      <button
        ref={buttonRef}
        type="button"
        className="nav__toggle"
        aria-expanded={open}
        aria-controls="site-navigation"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <nav id="site-navigation" className={`nav__links${open ? ' nav__links--open' : ''}`} aria-label="Primary">
        <ul>
          {profile.navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={() => setOpen(false)}>
                {link.label}
              </a>
            </li>
          ))}
          {profile.resume && (
            <li>
              <a
                className="nav__resume"
                href={profile.resume.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpen(false)}
              >
                {profile.resume.label}
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </li>
          )}
        </ul>
      </nav>
    </header>
  )
}
