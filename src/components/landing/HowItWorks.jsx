import './HowItWorks.css'

const STEPS = [
  {
    n: '01',
    title: 'Ajoutez vos locataires',
    text: 'Nom, téléphone, montant du loyer, jour d\'échéance. Deux minutes par contrat.',
  },
  {
    n: '02',
    title: 'KerguiPa relance à votre place',
    text: 'À J-3, à l\'échéance, puis en cas de retard — par WhatsApp puis SMS.',
  },
  {
    n: '03',
    title: 'Le paiement arrive, le statut change',
    text: 'Wave, Orange Money ou Free Money. La case passe au vert, le reçu part tout seul.',
  },
]

export default function HowItWorks() {
  return (
    <section className="section how" id="comment-ca-marche">
      <div className="container">
        <div className="section-heading">
          <span className="eyebrow">Comment ça marche</span>
          <h2>Trois étapes, puis c'est automatique.</h2>
        </div>

        <ol className="how__steps">
          {STEPS.map((s) => (
            <li className="how__step" key={s.n}>
              <span className="how__number">{s.n}</span>
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
