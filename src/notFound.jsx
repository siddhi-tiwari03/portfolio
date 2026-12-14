// Entry point for 404.html (served by Cloudflare Pages for any unknown URL).
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/tokens.css'
import './styles/global.css'
import ErrorPage from './components/ErrorPage/ErrorPage.jsx'
import { profile } from './data/profile.js'

const copy = profile.errors.notFound

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorPage
      code={copy.code}
      title={copy.title}
      text={copy.text}
      actions={[{ label: copy.homeLabel, href: '/' }]}
    />
  </StrictMode>,
)
