import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <div>
          <p className="footer__brand"><span>Kër</span>guiPa</p>
          <p className="footer__tagline">Le registre de vos loyers, tenu tout seul.</p>
        </div>
        <p className="footer__meta">© {new Date().getFullYear()} KerguiPa — Fait à Dakar, Sénégal.</p>
      </div>
    </footer>
  )
}
