import { projects } from '../../data/projects.js'
import './Projects.css'

function ProjectCard({ project }) {
  const { title, role, status, description, highlights, tags, links, image, imageAlt } = project

  return (
    <article className="project-card">
      {image ? (
        <img
          className="project-card__image"
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
        />
      ) : (
        <div
          className="project-card__image project-card__image--placeholder"
          role="img"
          aria-label={`Image placeholder for ${title}`}
        >
          <span aria-hidden="true">Image placeholder</span>
        </div>
      )}

      <div className="project-card__body">
        <h3 className="project-card__title">{title}</h3>
        <p className="project-card__role">
          {role}
          {status && <span className="project-card__status">{status}</span>}
        </p>
        <p>{description}</p>

        {highlights.length > 0 && (
          <ul className="project-card__highlights">
            {highlights.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        )}

        {tags.length > 0 && (
          <ul className="tag-list" aria-label="Technologies">
            {tags.map((tag) => (
              <li key={tag} className="tag">
                {tag}
              </li>
            ))}
          </ul>
        )}

        {links.length > 0 && (
          <ul className="project-card__links">
            {links.map((link) => (
              <li key={link.url}>
                <a href={link.url} target="_blank" rel="noopener noreferrer">
                  {link.label}
                  <span className="sr-only"> for {title} (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="section" aria-labelledby="projects-title">
      <div className="container">
        <h2 id="projects-title" className="section__title">
          Projects
        </h2>

        <div className="projects__grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
