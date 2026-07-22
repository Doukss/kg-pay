import { Link } from "react-router-dom";
import Button from "../ui/Button.jsx";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-page/75 backdrop-blur-[10px] h-[80px]">
      <div className="w-full max-w-[var(--container)] mx-auto px-space-4 flex items-center justify-between gap-space-4 py-space-3 h-full">
        <Link
          to="/"
          className="font-display text-step-1 font-semibold text-primary"
        >
          <span className="text-accent">Kër</span>guiPa
        </Link>

        <nav
          className="hidden md:flex gap-space-5 text-step--1 font-semibold text-secondary"
          aria-label="Navigation principale"
        >
          <a
            href="#fonctionnalites"
            className="hover:text-primary transition-colors"
          >
            Fonctionnalités
          </a>
          <a
            href="#comment-ca-marche"
            className="hover:text-primary transition-colors"
          >
            Comment ça marche
          </a>
          <a href="#tarifs" className="hover:text-primary transition-colors">
            Tarifs
          </a>
        </nav>

        <div className="flex items-center gap-space-2">
          <Button as={Link} to="/login" variant="ghost" size="sm">
            Se connecter
          </Button>
          <Button as={Link} to="/register" variant="primary" size="sm">
            Créer un compte
          </Button>
        </div>
      </div>
    </header>
  );
}
