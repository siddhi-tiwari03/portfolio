import { experience } from '../../data/experience.js'
import './Experience.css'

export default function Experience() {
  return (
    <section id="experience" className="section cloth cloth--pinked" aria-labelledby="experience-title">
      <div className="page">
        <h2 id="experience-title" className="section__title">
          Experience
        </h2>
        <ol>
          {experience.map((job) => (
            <li key={job.id} className="job">
              <div className="job__head">
                <h3 className="job__company">{job.company}</h3>
                <p className="job__role">
                  {job.role}
                  {job.location && `, ${job.location}`}
                </p>
                <p className="job__period">
                  {job.period}
                  {job.status && <span className="job__status">{job.status}</span>}
                </p>
              </div>
              <div>
                <ul className="job__points">
                  {job.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                {job.tags.length > 0 && (
                  <ul className="job__tags" aria-label="Technologies">
                    {job.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
