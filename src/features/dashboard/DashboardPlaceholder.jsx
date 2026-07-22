import { useAuth } from "../../context/AuthContext.jsx";
import Button from "../../components/ui/Button.jsx";

export default function DashboardPlaceholder() {
  const { tenant, logout } = useAuth();

  return (
    <div className="min-h-screen bg-page">
      <div className="w-full max-w-[var(--container)] mx-auto px-space-4 pt-space-6">
        <div className="flex justify-between items-center mb-space-5">
          <div>
            <p className="inline-flex items-center gap-space-2 font-mono text-step--1 tracking-[0.06em] uppercase text-faint">
              Tableau de bord
            </p>
            <h1 className="text-step-3 mt-space-1">
              Bienvenue, {tenant?.agencyName}
            </h1>
          </div>
          <Button variant="ghost" size="sm" onClick={logout}>
            Se déconnecter
          </Button>
        </div>

        <div className="bg-surface border border-dashed border-border-subtle-2 rounded-lg px-space-6 py-space-6 text-muted max-w-[640px]">
          <p>
            C'est ici que viendra le vrai tableau de bord : liste des
            locataires, statuts de paiement, historique et export. Prochaine
            étape : brancher le module « Gestion des biens et locataires »
            (Module B du cahier des charges) sur cette page.
          </p>
        </div>
      </div>
    </div>
  );
}
