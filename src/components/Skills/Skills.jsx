import { skills } from '../../data/skills.js'
import './Skills.css'

export default function Skills() {
  return (
    <section
      id="skills"
      className="section section--alt"
      aria-labelledby="skills-title"
    >
      <div className="container">
        <h2 id="skills-title" className="section__title">
          Skills
        </h2>

        <div className="skills__grid">
          {skills.map((skillGroup) => (
            <div key={skillGroup.group} className="skills__group">
              <h3 className="skills__group-title">{skillGroup.group}</h3>
              <ul className="tag-list">
                {skillGroup.items.map((item) => (
                  <li key={item} className="tag">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
