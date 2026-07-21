import './Features.css'

const FEATURES = [
  {
    title: 'Relances automatiques',
    text: "WhatsApp d'abord, SMS en secours. Vos locataires sont prévenus avant l'échéance, puis relancés s'ils sont en retard — sans que vous leviez le doigt.",
  },
  {
    title: 'Paiement mobile money',
    text: 'Chaque relance contient un lien de paiement Wave, Orange Money ou Free Money. Le statut se met à jour tout seul dès que ça arrive.',
  },
  {
    title: 'Reçus PDF automatiques',
    text: 'Un reçu propre est généré et envoyé au locataire dès la confirmation du paiement. Plus de litige sur "qui a payé quoi".',
  },
  {
    title: 'Un dashboard, toutes vos agences',
    text: 'Chaque agence a son propre espace isolé et sécurisé. Vous voyez en un coup d\'œil qui est payé, en retard, ou à venir ce mois-ci.',
  },
]

export default function Features() {
  return (
    <section className="section features" id="fonctionnalites">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Fonctionnalités</span>
          <h2>Le strict nécessaire, bien fait.</h2>
          <p>Pas de gestion complète du bien, pas de fonctionnalités qui traînent. KerguiPa fait une chose : vous dire qui a payé, et relancer ceux qui ne l'ont pas fait.</p>
        </div>

        <div className="features__grid">
          {FEATURES.map((f) => (
            <div className="feature-card" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
