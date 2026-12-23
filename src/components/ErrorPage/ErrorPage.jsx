import { useRef } from 'react'
import Chibi from '../Chibi/Chibi.jsx'
import { useCursorLook } from '../Chibi/useCursorLook.js'
import { profile } from '../../data/profile.js'
import './ErrorPage.css'

/*
  Friendly error screen: the chibi peeks over a hem looking worried.
  Used by 404.html (page not found) and by <ErrorBoundary /> (the site crashed).

  actions: [{ label, href }] or [{ label, onClick }]; the first one is the main button.
*/
export default function ErrorPage({ code, title, text, actions = [] }) {
  const svgRef = useRef(null)
  const look = useCursorLook(svgRef)

  return (
    <div className="error-page cloth">
      <header className="error-page__top page">
        <a className="error-page__brand" href="/">
          <img src="/favicon.svg" alt="" width="36" height="36" />
          {profile.name}
        </a>
      </header>

      <main className="error-page__main page">
        <div className="error-page__peek" aria-hidden="true">
          <Chibi ref={svgRef} look={look} mood="oops" />
        </div>
        <span className="error-page__hem" aria-hidden="true" />

        {code && <p className="error-page__code">{code}</p>}
        <h1 className="error-page__title">{title}</h1>
        <p className="error-page__text">{text}</p>

        <div className="error-page__actions">
          {actions.map((action, index) => {
            const className = `patch${index === 0 ? '' : ' error-page__second'}`
            return action.href ? (
              <a key={action.label} className={className} href={action.href}>
                {action.label}
              </a>
            ) : (
              <button key={action.label} type="button" className={className} onClick={action.onClick}>
                {action.label}
              </button>
            )
          })}
        </div>
      </main>
    </div>
  )
}
