import { useRef } from 'react'
import { projects } from '../../data/projects.js'
import Buta from '../Stitch/Buta.jsx'
import './Projects.css'

/*
  On large screens each project is a full-height cloth that sticks to the top
  while the next one slides over it, like a pile of fabric. A covered cloth
  can't be scrolled to in the usual way, so jumping (or tabbing) to one means
  scrolling to where it sits in the pile.
*/
function scrollToProject(list, index, behavior) {
  let top = list.getBoundingClientRect().top + window.scrollY
  for (let i = 0; i < index; i += 1) top += list.children[i].offsetHeight - 11
  window.scrollTo({ top, behavior })
}

function Media({ project }) {
  const { image, imageAlt, imageSize = [], imageType, imageFocus, steps } = project
  if (!image) return null

  return (
    <div className={`project__media${imageType === 'phone' ? ' project__media--phone' : ''}${steps ? ' project__media--steps' : ''}`}>
      <Buta name={project.motif} className="project__buta" />
      <div className="project__frame">
        <img
          src={image}
          alt={imageAlt}
          width={imageSize[0]}
          height={imageSize[1]}
          style={{ objectPosition: imageFocus }}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  )
}

// What a project without a screenshot does, in the place of the picture
function Features({ features, motif }) {
  return (
    <div className="project__features">
      <Buta name={motif} className="project__buta" />
      <dl>
        {features.map((feature) => (
          <div key={feature.title}>
            <dt>{feature.title}</dt>
            <dd>{feature.text}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

// How it works, step by step, joined by a running stitch
function Steps({ label, steps }) {
  return (
    <div className="project__steps">
      <h4>{label}</h4>
      <ol>
        {steps.map((step) => (
          <li key={step.title}>
            <strong>{step.title}</strong>
            <p>{step.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Project({ project, index }) {
  const { id, title, role, status, description, results, resultsLabel, highlights, tags, links, features } = project
  // Screenshots take turns on the right and the left
  const flipped = project.image && projects.slice(0, index).filter((other) => other.image).length % 2 === 1
  const className = [
    'project cloth cloth--pinked',
    project.light && 'project--light',
    project.steps && 'project--steps',
    flipped && 'project--flipped',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <li
      className={className}
      style={{ '--cloth': `var(--${project.cloth})` }}
      onFocus={(event) => {
        if (!event.target.matches(':focus-visible')) return
        const next = event.currentTarget.nextElementSibling
        const covered = next && next.getBoundingClientRect().top < event.target.getBoundingClientRect().bottom
        if (covered) scrollToProject(event.currentTarget.parentElement, index, 'instant')
      }}
    >
      <article className="project__inner page" aria-labelledby={`${id}-title`}>
        <div className="project__text">
          <h3 id={`${id}-title`} className="project__title">
            {title}
          </h3>
          <p className="project__role">
            {role}
            {status && <span className="project__status">{status}</span>}
          </p>
          <p className="project__description">{description}</p>

          {results && (
            <div className="project__results">
              <p className="project__results-label">{resultsLabel}</p>
              <dl>
                {results.map((item) => (
                  <div key={item.label} className="project__result">
                    <dt>{item.label}</dt>
                    <dd>
                      <span className="sr-only">from </span>
                      {item.from}
                      <span className="project__thread" aria-hidden="true" />
                      <span className="sr-only"> to </span>
                      <strong>{item.to}</strong>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          {highlights && (
            <ul className="project__highlights">
              {highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          )}

          {tags.length > 0 && (
            <ul className="project__tags" aria-label="Technologies">
              {tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          )}

          {links.map((link) => (
            <a key={link.url} className="patch" href={link.url} target="_blank" rel="noopener noreferrer">
              {link.label}
              <span className="sr-only"> ({title}, opens in a new tab)</span>
            </a>
          ))}
        </div>
        <Media project={project} />
        {features && <Features features={features} motif={project.motif} />}
        {project.steps && <Steps label={project.stepsLabel} steps={project.steps} />}
      </article>
    </li>
  )
}

export default function Projects() {
  const listRef = useRef(null)

  return (
    <section id="projects" aria-labelledby="projects-title">
      <div className="projects__top cloth cloth--pinked">
        <div className="page projects__intro">
          <h2 id="projects-title" className="section__title">
            Projects
          </h2>
          <ol className="projects__index">
            {projects.map((project, index) => (
              <li key={project.id}>
                <button type="button" onClick={() => scrollToProject(listRef.current, index)}>
                  <span className="projects__swatch" style={{ background: `var(--${project.cloth})` }} />
                  <span className="projects__name">{project.title}</span>
                  <span className="projects__summary">{project.summary}</span>
                  <span className="projects__role">{project.role}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <ol ref={listRef} className="projects__pile">
        {projects.map((project, index) => (
          <Project key={project.id} project={project} index={index} />
        ))}
      </ol>
    </section>
  )
}
