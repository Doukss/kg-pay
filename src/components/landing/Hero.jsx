import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../ui/Button.jsx";
import heroBg from "../../images/imgh.jpg";

export default function Hero() {
  return (
    <section className="relative min-h-[calc(100vh-80px)] overflow-hidden flex items-center justify-center bg-page">
      <img
        src={heroBg}
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-page/85 via-page/70 to-page/90" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,162,75,0.14),transparent_40rem)]" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: [0.25, 0.1, 0.25, 1] }}
        className="relative z-10 w-full max-w-[850px] mx-auto px-space-4 py-space-8 text-center flex flex-col items-center"
      >
        <div className="inline-flex items-center gap-space-2 px-space-3 py-space-1 rounded-pill border border-accent/30 bg-page/55 backdrop-blur-sm text-accent font-mono text-step--1 tracking-[0.06em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
          Gestion locative au Sénégal
        </div>

        <h1 className="mt-space-5 text-step-5 font-bold tracking-[-0.04em] leading-[0.98] text-primary">
          Vos loyers, <span className="text-accent">sans les relances.</span>
        </h1>
        <p className="mt-space-4 max-w-[640px] text-step-1 leading-relaxed text-secondary">
          Kër guiPa relance vos locataires, suit les paiements Mobile Money et garde votre agence à jour — automatiquement.
        </p>

        <div className="mt-space-5 flex flex-col sm:flex-row items-center justify-center gap-space-3">
          <Button as={Link} to="/register" variant="gold" className="w-full sm:w-auto justify-center bg-accent hover:bg-accent-600 text-page shadow-lifted">
            Créer mon compte gratuitement
          </Button>
          <Button as="a" href="#comment-ca-marche" variant="ghost" className="w-full sm:w-auto justify-center border border-border-subtle-2 bg-page/40 backdrop-blur-sm text-secondary hover:text-primary hover:bg-surface">
            Voir comment ça marche <span aria-hidden="true">→</span>
          </Button>
        </div>

        <div className="mt-space-5 flex flex-wrap justify-center gap-x-space-4 gap-y-space-2 text-step--1 text-secondary">
          <span>✓ Gratuit jusqu’à 10 locataires</span>
          <span>✓ Sans carte bancaire</span>
          <span>✓ Configuration en 2 minutes</span>
        </div>
      </motion.div>

      <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-page to-transparent pointer-events-none" />
    </section>
  );
}
