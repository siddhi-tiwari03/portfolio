import IdCard from './IdCard.jsx'
import HeroArt from './HeroArt.jsx'
import { profile } from '../../data/profile.js'
import './Hero.css'

/*
  `ready` turns true when the loader hands over; the lanyard drops in then.
*/
export default function Hero({ ready = true }) {
  const { hero, resume } = profile

  return (
    <section
      id="top"
      className={`hero${ready ? ' hero--ready' : ''}`}
      aria-labelledby="hero-title"
    >
      <HeroArt />
      <div className="container hero__inner">
        <div className="hero__text">
          <p className="hero__greeting">{hero.greeting}</p>
          <h1 id="hero-title" className="hero__name">
            {profile.name}
          </h1>
          <p className="hero__lead">{profile.intro}</p>

          <dl className="hero__meta">
            {hero.meta.map((item) => (
              <div key={item.label} className="hero__meta-item">
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>

          <div className="hero__actions">
            <a className="btn" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
            </a>
            <a className="btn btn--blue" href={hero.secondaryCta.href}>
              {hero.secondaryCta.label}
            </a>
            {resume && (
              <a className="btn btn--outline" href={resume.url} download={resume.downloadName}>
                {hero.resumeCta}
              </a>
            )}
          </div>
        </div>

        <div className="hero__lanyard-col">
          <IdCard ready={ready} />
        </div>
      </div>
    </section>
  )
}
