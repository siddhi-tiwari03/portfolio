import { profile } from '../../data/profile.js'
import { education } from '../../data/education.js'
import './About.css'

export default function About() {
  const { about, photo } = profile

  return (
    <section id="about" className="section cloth cloth--pinked" aria-labelledby="about-title">
      <div className="page about">
        <div className="about__hoop">
          <img src={photo.src} alt={photo.alt} width="720" height="720" loading="lazy" decoding="async" />
          <span className="about__screw" aria-hidden="true" />
        </div>

        <div className="about__text">
          <h2 id="about-title" className="section__title">
            About
          </h2>
          {about.paragraphs.map((text) => (
            <p key={text}>{text}</p>
          ))}

          <h3 className="about__subtitle">{about.educationTitle}</h3>
          <ol className="about__schools">
            {education.map((entry) => (
              <li key={entry.id}>
                <h4>{entry.title}</h4>
                <p>
                  {entry.institution}, {entry.period}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
