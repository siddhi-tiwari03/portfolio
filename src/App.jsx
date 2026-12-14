import { useCallback, useState } from 'react'
import Loader from './components/Loader/Loader.jsx'
import Peeker from './components/Peeker/Peeker.jsx'
import ErrorBoundary from './components/ErrorPage/ErrorBoundary.jsx'
import Navbar from './components/Navbar/Navbar.jsx'
import Hero from './components/Hero/Hero.jsx'
import About from './components/About/About.jsx'
import Experience from './components/Experience/Experience.jsx'
import Projects from './components/Projects/Projects.jsx'
import Skills from './components/Skills/Skills.jsx'
import Education from './components/Education/Education.jsx'
import Contact from './components/Contact/Contact.jsx'
import Footer from './components/Footer/Footer.jsx'

// Skip the opening animation for people who ask for reduced motion.
const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/*
  intro: 'loading'   -> loader is playing
         'revealing' -> loader fades, lanyard drops, chibi pops up in the corner
         'done'      -> loader removed
*/
function Site() {
  const [intro, setIntro] = useState(prefersReducedMotion ? 'done' : 'loading')

  const handleReveal = useCallback(() => setIntro('revealing'), [])
  const handleDone = useCallback(() => setIntro('done'), [])

  return (
    <>
      {intro !== 'done' && <Loader onReveal={handleReveal} onDone={handleDone} />}
      {intro !== 'loading' && <Peeker popIn={!prefersReducedMotion} />}

      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <div className="site">
        <main id="main">
          <Hero ready={intro !== 'loading'} />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  )
}

export default function App() {
  return (
    <ErrorBoundary>
      <Site />
    </ErrorBoundary>
  )
}
