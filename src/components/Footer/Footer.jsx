import { profile } from '../../data/profile.js'
import './Footer.css'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          &copy; {year} {profile.name}
        </p>
        <p>{profile.domain}</p>
      </div>
    </footer>
  )
}
