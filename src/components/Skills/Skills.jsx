import { others, othersLabel, stages, stagesLabel } from '../../data/skills.js'
import Buta from '../Stitch/Buta.jsx'
import './Skills.css'

export default function Skills() {
  return (
    <section id="skills" className="skills section cloth cloth--pinked" aria-labelledby="skills-title">
      <div className="page">
        <h2 id="skills-title" className="section__title">
          Skills
        </h2>
        <p className="skills__label">{stagesLabel}</p>
        <ol className="skills__stages">
          {stages.map((stage, i) => (
            <li key={stage.title} className="skills__stage">
              <Buta name={stage.motif} seed={i + 3} className="skills__buta" />
              <h3 className="skills__name">{stage.title}</h3>
              <ul>
                {stage.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="skills__label skills__label--others">{othersLabel}</p>
        <dl className="skills__others">
          {others.map((group) => (
            <div key={group.title}>
              <dt>{group.title}</dt>
              <dd>{group.items.join(', ')}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
