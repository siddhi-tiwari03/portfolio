import { experience } from '../../data/experience.js'
import './Experience.css'

export default function Experience() {
  return (
    <section
      id="experience"
      className="section section--alt"
      aria-labelledby="experience-title"
    >
      <div className="container">
        <h2 id="experience-title" className="section__title">
          Experience
        </h2>

        <ol className="experience__list">
          {experience.map((job) => (
            <li key={job.id} className="experience__item">
              <header className="experience__header">
                <h3 className="experience__role">{job.role}</h3>
                <p className="experience__company">
                  {job.company}
                  {job.location && ` (${job.location})`}
                </p>
                <p className="experience__period">{job.period}</p>
              </header>

              <ul className="experience__points">
                {job.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>

              {job.tags.length > 0 && (
                <ul className="tag-list" aria-label="Technologies">
                  {job.tags.map((tag) => (
                    <li key={tag} className="tag">
                      {tag}
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
