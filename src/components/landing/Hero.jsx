import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../ui/Button.jsx";
import heroBg from "../../images/imgh.jpg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center">
      {/* Overlay avec dégradé sombre sophistiqué */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-br from-page/95 via-page/75 to-page/50 backdrop-blur-[1px]" />

      {/* Image d'arrière-plan avec parallax subtil */}
      <motion.img
        initial={{ scale: 1.05 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.8, ease: [0.25, 0.1, 0.25, 1] }}
        className="absolute inset-0 w-full h-full object-cover z-0 saturate-[0.6] contrast-[1.1] brightness-[0.7]"
        src={heroBg}
        alt=""
        aria-hidden="true"
      />

      {/* Contenu principal */}
      <div className="relative z-[2] w-full max-w-6xl mx-auto px-space-2 py-space-4 md:py-space-6 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          className="max-w-4xl flex flex-col items-center gap-y-space-7"
        >
          {/* Badge de statut - centré */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-space-2 px-space-3 py-space-1 rounded-pill bg-surface-2/60 backdrop-blur-md border border-border-subtle"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
            </span>
            <span
              className="font-mono text-step--1 tracking-[0.08em] uppercase text-muted"
              style={{ fontFamily: "var(--font-family-mono)" }}
            >
              Suivi des loyers · Sénégal
            </span>
          </motion.div>

          {/* Titre principal - agrandi et mis en valeur */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-[clamp(3.5rem,5vw,5rem)] font-black tracking-[-0.03em] text-primary leading-[0.95] max-w-4xl"
            style={{ fontFamily: "var(--font-family-body)" }}
          >
            Une seule intégration
            <br />
            <span className="relative inline-block mt-space-2">
              <span className="bg-gradient-to-r from-accent/35 via-accent/35 to-accent-600/35 bg-clip-text text-transparent">
                pour toute l'Afrique.
              </span>
              {/* Ligne décorative sous le texte accentué */}
              <motion.span
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 1.2,
                  delay: 1.2,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-[3px] bg-gradient-to-r from-transparent via-accent to-transparent rounded-full"
              />
            </span>
          </motion.h1>

          {/* Description - centrée avec espace augmenté */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="text-step-1  text-muted leading-relaxed max-w-2xl mx-auto text-center"
            style={{ fontFamily: "var(--font-family-body)" }}
          >
            KerguiPay relance vos locataires automatiquement par WhatsApp et
            SMS, encaisse via Wave, Orange Money ou Free Money, et vous montre
            en un coup d'œil qui est à jour — et qui ne l'est pas.
          </motion.p>

          {/* Boutons d'action - centrés avec espace augmenté */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-space-3 justify-center items-center"
          >
            <Button
              as={Link}
              to="/register"
              variant="gold"
              className="group relative  text-step-0 font-semibold bg-accent hover:bg-accent-600 text-page rounded-lg shadow-lifted transition-all duration-300 hover:-translate-y-0.5 hover:shadow-2xl"
            >
              <span
                className="relative z-10"
                style={{ fontFamily: "var(--font-family-body)" }}
              >
                Créer un compte agence
              </span>
            </Button>
            <Button
              as="a"
              href="#comment-ca-marche"
              variant="ghost"
              className="group px-space-5  text-step-0 font-medium text-secondary hover:text-primary bg-surface/50 backdrop-blur-sm border border-border-subtle hover:border-border-subtle-2 rounded-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <span
                className="flex items-center gap-space-2"
                style={{ fontFamily: "var(--font-family-body)" }}
              >
                Comment ça marche
                <svg
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </span>
            </Button>
          </motion.div>

          {/* Mention de confiance - centrée avec espace augmenté */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.1 }}
            className="flex items-center justify-center gap-space-2 text-faint"
          >
            <svg
              className="w-4 h-4 text-success flex-shrink-0"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
              />
            </svg>
            <span
              className="font-mono text-step--1"
              style={{ fontFamily: "var(--font-family-mono)" }}
            >
              Gratuit jusqu'à 10 locataires · Sans engagement · Sans carte
              bancaire
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Indicateur de scroll */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.3 }}
        className="absolute bottom-space-4 left-1/2 -translate-x-1/2 z-[2]"
      >
        
      </motion.div>
    </section>
  );
}
