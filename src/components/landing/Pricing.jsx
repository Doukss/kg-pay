import { Link } from 'react-router-dom'
import Button from '../ui/Button.jsx'
import './Pricing.css'

const PLANS = [
  {
    name: 'Découverte',
    price: 'Gratuit',
    detail: "Jusqu'à 10 locataires",
    features: ['Relances WhatsApp/SMS', 'Paiement mobile money', 'Reçus PDF automatiques'],
    variant: 'ghost',
  },
  {
    name: 'Agence',
    price: '15 000 F',
    detail: 'par mois, locataires illimités',
    features: ['Tout Découverte', 'Multi-agents', 'Export CSV/PDF mensuel', 'Support WhatsApp prioritaire'],
    variant: 'gold',
    featured: true,
  },
   {
    name: 'Entreprise',
    price: 'Sur devis ',
    detail: 'Automatisation avancée',
    features: ['Intégrations sur mesure', 'Personnalisation compléte', 'Tout inclus', 'Garantie SLA'],
    variant: 'ghost',
  },
]

export default function Pricing() {
  return (
    <section className="section pricing" id="tarifs">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Tarifs</span>
          <h2>Commencez gratuitement.</h2>
          <p>Aucune carte requise pour démarrer. Passez au plan Agence quand votre portefeuille grandit.</p>
        </div>

        <div className="pricing__grid">
          {PLANS.map((p) => (
            <div className={`pricing-card ${p.featured ? 'pricing-card--featured' : ''}`} key={p.name}>
              <h3>{p.name}</h3>
              <p className="pricing-card__price">{p.price}</p>
              <p className="pricing-card__detail">{p.detail}</p>
              <ul className="pricing-card__features">
                {p.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
              <Button as={Link} to="/register" variant={p.variant}>Créer un compte agence</Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
