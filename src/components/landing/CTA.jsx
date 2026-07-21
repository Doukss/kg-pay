import { Link } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import './CTA.css'

export default function CTA() {
  return (
    <section className="cta">
      <div className="container cta__inner">
        <h2>Arrêtez de courir après vos locataires.</h2>
        <p>Créez votre compte agence en deux minutes. C'est gratuit jusqu'à 10 locataires.</p>
        <Button as={Link} to="/register" variant="gold" size="md">Créer mon compte agence</Button>
      </div>
    </section>
  )
}
