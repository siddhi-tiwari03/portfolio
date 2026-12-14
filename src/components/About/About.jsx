import { profile } from '../../data/profile.js'
import './About.css'

export default function About() {
  const { paragraphs, facts } = profile.about

  return (
    <section id="about" className="section" aria-labelledby="about-title">
      <div className="container about__grid">
        <div>
          <h2 id="about-title" className="section__title">
            About
          </h2>
          {paragraphs.map((text) => (
            <p key={text} className="about__text">
              {text}
            </p>
          ))}
        </div>

        <dl className="about__facts">
          {facts.map((fact) => (
            <div key={fact.label} className="about__fact">
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
