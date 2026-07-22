import { Link } from "react-router-dom";
import Button from "../components/ui/Button.jsx";

export default function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center gap-[1.2rem] text-center px-space-4">
      <h1 className="text-step-4">Page introuvable</h1>
      <p className="text-muted">Cette page n'existe pas — ou plus.</p>
      <Button as={Link} to="/" variant="primary">
        Retour à l'accueil
      </Button>
    </div>
  );
}
