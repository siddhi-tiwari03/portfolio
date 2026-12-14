import { profile } from '../../data/profile.js'
import './Contact.css'

export default function Contact() {
  const { heading, text } = profile.contact

  return (
    <section
      id="contact"
      className="section section--alt"
      aria-labelledby="contact-title"
    >
      <div className="container contact__inner">
        <h2 id="contact-title" className="section__title">
          {heading}
        </h2>
        <p className="contact__text">{text}</p>

        <p>
          <a className="btn" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </p>

        <ul className="contact__socials">
          {profile.socials.map((social) => (
            <li key={social.url}>
              <a href={social.url} target="_blank" rel="noopener noreferrer">
                {social.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
