import { useCallback, useState } from 'react'
import ErrorBoundary from './components/ErrorPage/ErrorBoundary.jsx'
import Nav from './components/Nav/Nav.jsx'
import Hero from './components/Hero/Hero.jsx'
import Projects from './components/Projects/Projects.jsx'
import Experience from './components/Experience/Experience.jsx'
import Design from './components/Design/Design.jsx'
import Skills from './components/Skills/Skills.jsx'
import About from './components/About/About.jsx'
import Contact from './components/Contact/Contact.jsx'
import Loader from './components/Loader/Loader.jsx'
import BackToTop from './components/BackToTop/BackToTop.jsx'

export default function App() {
  const [ready, setReady] = useState(false)
  const open = useCallback(() => setReady(true), [])

  return (
    <ErrorBoundary>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Loader onOpen={open} />
      <Nav />
      <main id="main">
        <Hero ready={ready} />
        <Projects />
        <Experience />
        <Design />
        <Skills />
        <About />
        <Contact />
      </main>
      <BackToTop />
    </ErrorBoundary>
  )
}
