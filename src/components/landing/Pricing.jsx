import { Link } from "react-router-dom";
import Button from "../ui/Button.jsx";

const PLANS = [
  {
    name: "Découverte",
    price: "Gratuit",
    detail: "Jusqu'à 10 locataires",
    features: [
      "Relances WhatsApp/SMS",
      "Paiement mobile money",
      "Reçus PDF automatiques",
    ],
    variant: "ghost",
  },
  {
    name: "Agence",
    price: "15 000 F",
    detail: "par mois, locataires illimités",
    features: [
      "Tout Découverte",
      "Multi-agents",
      "Export CSV/PDF mensuel",
      "Support WhatsApp prioritaire",
    ],
    variant: "gold",
    featured: true,
  },
  {
    name: "Entreprise",
    price: "Sur devis ",
    detail: "Automatisation avancée",
    features: [
      "Intégrations sur mesure",
      "Personnalisation compléte",
      "Tout inclus",
      "Garantie SLA",
    ],
    variant: "ghost",
  },
];

export default function Pricing() {
  return (
    <section className="py-space-8" id="tarifs">
      <div className="w-full max-w-[var(--container)] mx-auto px-space-4">
        <div className="max-w-[640px] mb-space-6">
          <span className="inline-flex items-center gap-space-2 font-mono text-step--1 tracking-[0.06em] uppercase text-faint">
            Tarifs
          </span>
          <h2 className="text-step-3 font-semibold mt-space-2">
            Commencez gratuitement.
          </h2>
          <p className="mt-space-3 text-muted text-step-1">
            Aucune carte requise pour démarrer. Passez au plan Agence quand
            votre portefeuille grandit.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-5 max-w-[760px]">
          {PLANS.map((p) => (
            <div
              className={`border rounded-lg p-space-5 flex flex-col gap-space-3 bg-surface ${p.featured ? "bg-surface-2 border-accent" : "border-border-subtle"}`}
              key={p.name}
            >
              <h3 className="text-step-1 font-semibold">{p.name}</h3>
              <p className="font-display text-step-3 font-semibold text-primary">
                {p.price}
              </p>
              <p className="font-mono text-step--1 text-muted">{p.detail}</p>
              <ul className="flex flex-col gap-space-2 text-step--1 my-space-2 text-secondary">
                {p.features.map((f) => (
                  <li
                    key={f}
                    className="before:content-['—'] before:text-accent before:mr-[0.3em]"
                  >
                    {f}
                  </li>
                ))}
              </ul>
              <Button as={Link} to="/register" variant={p.variant}>
                Créer un compte agence
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
