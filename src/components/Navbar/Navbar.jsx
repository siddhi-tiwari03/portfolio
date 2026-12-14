import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile.js'
import './Navbar.css'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const buttonRef = useRef(null)

  // Close the mobile menu with Escape and return focus to the toggle button.
  useEffect(() => {
    if (!open) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        buttonRef.current?.focus()
      }
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a className="navbar__brand" href="#top">
          <img
            className="navbar__icon"
            src="/favicon.svg"
            alt=""
            width="36"
            height="36"
          />
          {profile.name}
        </a>

        <button
          ref={buttonRef}
          type="button"
          className="navbar__toggle"
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpen((value) => !value)}
        >
          <span className="sr-only">{open ? 'Close menu' : 'Open menu'}</span>
          <span className="navbar__toggle-icon" aria-hidden="true" />
        </button>

        <nav
          id="primary-navigation"
          className={`navbar__nav${open ? ' navbar__nav--open' : ''}`}
          aria-label="Primary"
        >
          <ul className="navbar__list">
            {profile.navLinks.map((link) => (
              <li key={link.id}>
                <a
                  className="navbar__link"
                  href={`#${link.id}`}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
            {profile.resume && (
              <li>
                <a
                  className="navbar__resume"
                  href={profile.resume.url}
                  download={profile.resume.downloadName}
                  onClick={() => setOpen(false)}
                >
                  {profile.resume.label}
                </a>
              </li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  )
}
