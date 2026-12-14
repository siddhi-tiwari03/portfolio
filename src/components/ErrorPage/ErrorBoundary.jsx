import { Component } from 'react'
import ErrorPage from './ErrorPage.jsx'
import { profile } from '../../data/profile.js'

// If anything in the site throws while rendering, show the friendly error page
// instead of a blank screen.
export default class ErrorBoundary extends Component {
  state = { hasError: false }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  componentDidCatch(error, info) {
    console.error('Site crashed:', error, info?.componentStack)
  }

  render() {
    if (!this.state.hasError) return this.props.children
    const copy = profile.errors.crash
    return (
      <ErrorPage
        title={copy.title}
        text={copy.text}
        actions={[
          { label: copy.reloadLabel, onClick: () => window.location.reload() },
          { label: copy.homeLabel, href: '/' },
        ]}
      />
    )
  }
}
