import { Link } from "react-router-dom";
import Button from "../ui/Button.jsx";
import "./Navbar.css";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <Link to="/" className="navbar__brand">
          <span className="navbar__mark">Kër</span>guiPa
        </Link>

        <nav className="navbar__links" aria-label="Navigation principale">
          <a href="#fonctionnalites">Fonctionnalités</a>
          <a href="#comment-ca-marche">Comment ça marche</a>
          <a href="#tarifs">Tarifs</a>
        </nav>

        <div className="navbar__actions">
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
