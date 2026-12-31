import { useEffect, useRef, useState } from 'react'
import { profile } from '../../data/profile.js'
import Chibi from '../Chibi/Chibi.jsx'
import { useCursorLook } from '../Chibi/useCursorLook.js'
import StitchedText from '../Stitch/StitchedText.jsx'
import './Contact.css'

export default function Contact() {
  const { contact, email, socials, resume } = profile
  const [copied, setCopied] = useState(false)
  const chibiRef = useRef(null)
  const look = useCursorLook(chibiRef)

  useEffect(() => {
    if (!copied) return undefined
    const timer = window.setTimeout(() => setCopied(false), 2500)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied(true)
    } catch {
      // Clipboard blocked: the address is written right there to select by hand
    }
  }

  return (
    <section id="contact" className="contact cloth cloth--pinked" aria-labelledby="contact-title">
      <div className="page">
        <h2 id="contact-title" className="contact__title">
          <StitchedText text={contact.heading} />
        </h2>
        <p className="contact__text">{contact.text}</p>
        <p className="contact__email">{email}</p>
        <div className="contact__actions">
          <a className="patch" href={`mailto:${email}`}>
            {contact.emailLabel}
          </a>
          <button type="button" className="patch contact__copy" onClick={copy}>
            <span role="status">{copied ? contact.copiedLabel : contact.copyLabel}</span>
          </button>
        </div>
        <ul className="contact__links">
          {socials.map((social) => (
            <li key={social.url}>
              <a href={social.url} target="_blank" rel="noopener noreferrer">
                {social.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          {resume && (
            <li>
              <a href={resume.url} target="_blank" rel="noopener noreferrer">
                {resume.label}
                <span className="sr-only"> (PDF, opens in a new tab)</span>
              </a>
            </li>
          )}
        </ul>
      </div>
      <div className="contact__hem page">
        {/* She holds on to the hem and watches the cursor */}
        <div className="contact__peek" aria-hidden="true">
          <Chibi ref={chibiRef} look={look} />
        </div>
      </div>
      <footer className="contact__footer page">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>{profile.domain}</p>
      </footer>
    </section>
  )
}
