import { Link } from "react-router-dom";
import Button from "../ui/Button.jsx";

export default function CTA() {
  return (
    <section className="bg-surface py-space-8 border-t border-b border-border-subtle">
      <div className="mx-auto px-space-4 text-center max-w-[560px] flex flex-col items-center gap-space-3">
        <h2 className="text-primary text-step-3 font-semibold">
          Arrêtez de courir après vos locataires.
        </h2>
        <p className="text-muted text-step-1 mb-space-2">
          Créez votre compte agence en deux minutes. C'est gratuit jusqu'à 10
          locataires.
        </p>
        <Button as={Link} to="/register" variant="gold" size="md">
          Créer mon compte agence
        </Button>
      </div>
    </section>
  );
}
