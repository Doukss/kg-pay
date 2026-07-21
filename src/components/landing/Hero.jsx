import { Link } from "react-router-dom";
import Button from "../ui/Button.jsx";
import heroBg from "../../images/imgh.jpg";

import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay" />
      <img className="hero__bg" src={heroBg} alt="" aria-hidden="true" />
      <div className="container hero__inner">
        <div className="hero__copy">
          <span className="eyebrow">Suivi des loyers · Sénégal</span>
          <h1>
            Sachez qui a payé.
            <br />
            <span className="hero__accent">Sans envoyer un seul message.</span>
          </h1>
          <p className="hero__lede">
            KerguiPa relance vos locataires automatiquement par WhatsApp et SMS,
            encaisse via Wave, Orange Money ou Free Money, et vous montre en un
            coup d'œil qui est à jour — et qui ne l'est pas.
          </p>
          <div className="hero__actions">
            <Button as={Link} to="/register" variant="gold">
              Créer un compte agence
            </Button>
            <Button as="a" href="#comment-ca-marche" variant="ghost">
              Voir comment ça marche
            </Button>
          </div>
          <p className="hero__note">
            Gratuit jusqu'à 10 locataires. Aucune carte requise.
          </p>
        </div>
      </div>
    </section>
  );
}
