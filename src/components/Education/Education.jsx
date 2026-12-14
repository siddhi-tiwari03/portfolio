import { education } from '../../data/education.js'
import './Education.css'

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <h2 id="education-title" className="section__title">
          Education
        </h2>

        <ol className="education__list">
          {education.map((entry) => (
            <li key={entry.id} className="education__item">
              <h3 className="education__title">{entry.title}</h3>
              <p className="education__institution">{entry.institution}</p>
              <p className="education__meta">
                {entry.period}
                {entry.detail && ` | ${entry.detail}`}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
