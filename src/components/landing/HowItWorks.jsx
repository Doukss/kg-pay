const STEPS = [
  {
    n: "01",
    title: "Ajoutez vos locataires",
    text: "Nom, téléphone, montant du loyer, jour d'échéance. Deux minutes par contrat.",
  },
  {
    n: "02",
    title: "KerguiPa relance à votre place",
    text: "À J-3, à l'échéance, puis en cas de retard — par WhatsApp puis SMS.",
  },
  {
    n: "03",
    title: "Le paiement arrive, le statut change",
    text: "Wave, Orange Money ou Free Money. La case passe au vert, le reçu part tout seul.",
  },
];

export default function HowItWorks() {
  return (
    <section className="py-space-8" id="comment-ca-marche">
      <div className="w-full max-w-[var(--container)] mx-auto px-space-4">
        <div className="max-w-[640px] mb-space-6">
          <span className="inline-flex items-center gap-space-2 font-mono text-step--1 tracking-[0.06em] uppercase text-faint">
            Comment ça marche
          </span>
          <h2 className="text-step-3 font-semibold mt-space-2">
            Trois étapes, puis c'est automatique.
          </h2>
        </div>

        <ol className="grid grid-cols-1 md:grid-cols-3 gap-space-5">
          {STEPS.map((s) => (
            <li
              className="flex flex-col gap-space-2 pt-space-4 border-t-2 border-border-subtle-2"
              key={s.n}
            >
              <span className="font-mono text-step-2 text-accent">{s.n}</span>
              <div>
                <h3 className="text-step-1 font-semibold">{s.title}</h3>
                <p className="text-muted">{s.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
