import { Link } from 'react-router-dom'
import './auth.css'

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="auth">
      <div className="auth__panel">
        <Link to="/" className="auth__brand"><span>Kër</span>guiPa</Link>
        <h1 className="auth__title">{title}</h1>
        {subtitle && <p className="auth__subtitle">{subtitle}</p>}
        {children}
        {footer && <p className="auth__footer">{footer}</p>}
      </div>
      <div className="auth__side" aria-hidden="true">
        <blockquote>
          « Depuis KerguiPa, je ne relance plus personne à la main. Le registre parle pour moi. »
          <footer>— Agence pilote, Dakar</footer>
        </blockquote>
      </div>
    </div>
  )
}
