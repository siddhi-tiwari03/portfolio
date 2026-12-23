import { useRef } from 'react'
import { profile } from '../../data/profile.js'
import Needle from '../Stitch/Needle.jsx'
import { useClothSewing } from './useClothSewing.js'
import './Hero.css'

// `ready` turns true when the loader opens; the sewing starts then.
export default function Hero({ ready }) {
  const { hero, name, resume } = profile
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const boxRef = useRef(null)
  const needleRef = useRef(null)
  const flowersRef = useRef(null)
  const onClick = useClothSewing({
    scripts: hero.scripts,
    ready,
    sectionRef,
    canvasRef,
    boxRef,
    needleRef,
    flowersRef,
  })

  return (
    <section ref={sectionRef} id="top" className="hero cloth" aria-labelledby="hero-title" onClick={onClick}>
      <canvas ref={canvasRef} className="hero__canvas" aria-hidden="true" />
      <div ref={flowersRef} className="hero__flowers" aria-hidden="true" />
      <Needle ref={needleRef} />

      <div className="hero__layout page">
        <h1 id="hero-title" className="sr-only">
          {name}
        </h1>
        <div ref={boxRef} className="hero__name-space" />

        <div className="hero__foot">
          <p className="hero__lead" data-no-sew>
            {hero.lead}
          </p>
          <div className="hero__actions" data-no-sew>
            {hero.actions.map((action) => (
              <a key={action.href} className="patch" href={action.href}>
                {action.label}
              </a>
            ))}
            {resume && (
              <a className="patch" href={resume.url} download={resume.downloadName}>
                {hero.resumeLabel}
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
