const FEATURES = [
  {
    title: "Relances automatiques",
    text: "WhatsApp d'abord, SMS en secours. Vos locataires sont prévenus avant l'échéance, puis relancés s'ils sont en retard — sans que vous leviez le doigt.",
  },
  {
    title: "Paiement mobile money",
    text: "Chaque relance contient un lien de paiement Wave, Orange Money ou Free Money. Le statut se met à jour tout seul dès que ça arrive.",
  },
  {
    title: "Reçus PDF automatiques",
    text: 'Un reçu propre est généré et envoyé au locataire dès la confirmation du paiement. Plus de litige sur "qui a payé quoi".',
  },
  {
    title: "Un dashboard, toutes vos agences",
    text: "Chaque agence a son propre espace isolé et sécurisé. Vous voyez en un coup d'œil qui est payé, en retard, ou à venir ce mois-ci.",
  },
];

export default function Features() {
  return (
    <section className="py-space-8" id="fonctionnalites">
      <div className="w-full max-w-[var(--container)] mx-auto px-space-4">
        <div className="max-w-[640px] mb-space-6">
          <span className="inline-flex items-center gap-space-2 font-mono text-step--1 tracking-[0.06em] uppercase text-faint">
            Fonctionnalités
          </span>
          <h2 className="text-step-3 font-semibold mt-space-2">
            Le strict nécessaire, bien fait.
          </h2>
          <p className="mt-space-3 text-muted text-step-1">
            Pas de gestion complète du bien, pas de fonctionnalités qui
            traînent. KerguiPa fait une chose : vous dire qui a payé, et
            relancer ceux qui ne l'ont pas fait.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-4">
          {FEATURES.map((f) => (
            <div
              className="bg-surface rounded-lg p-space-5 border border-border-subtle"
              key={f.title}
            >
              <h3 className="text-step-1 font-semibold mb-space-2">
                {f.title}
              </h3>
              <p className="text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
