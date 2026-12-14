import { useRef } from 'react'
import Chibi from '../Chibi/Chibi.jsx'
import { useCursorLook } from '../Chibi/useCursorLook.js'
import { profile } from '../../data/profile.js'
import './ErrorPage.css'

/*
  Friendly error screen: the chibi peeks out of her hole looking worried.
  Used by 404.html (page not found) and by <ErrorBoundary /> (the site crashed).

  actions: [{ label, href }] or [{ label, onClick }]; the first one is the main button.
*/
export default function ErrorPage({ code, title, text, actions = [] }) {
  const svgRef = useRef(null)
  const look = useCursorLook(svgRef)

  return (
    <div className="error-page">
      <header className="error-page__top">
        <a className="error-page__brand" href="/">
          <img src="/favicon.svg" alt="" width="36" height="36" />
          {profile.name}
        </a>
      </header>

      <main className="error-page__main">
        <div className="error-page__pit" aria-hidden="true">
          <div className="error-page__hole" />
          <div className="error-page__window">
            <Chibi ref={svgRef} look={look} mood="oops" className="error-page__chibi" />
          </div>
        </div>

        {code && <p className="error-page__code">{code}</p>}
        <h1 className="error-page__title">{title}</h1>
        <p className="error-page__text">{text}</p>

        <div className="error-page__actions">
          {actions.map((action, index) => {
            const className = `btn${index === 0 ? '' : ' btn--blue'}`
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
