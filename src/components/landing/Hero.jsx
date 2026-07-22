import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Button from "../ui/Button.jsx";
import heroBg from "../../images/imgh.jpg";

export default function Hero() {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center">
      {/* Overlay avec dégradé sombre sophistiqué */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-br from-page/90 via-page/70 to-page/40 backdrop-blur-[1px]" />
      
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
      <div className="relative z-[2] w-full max-w-6xl mx-auto px-space-4 py-space-8 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          className="max-w-3xl"
        >
          {/* Badge de statut */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-space-2 px-space-3 py-space-1 rounded-pill bg-surface-2/60 backdrop-blur-md border border-border-subtle mb-space-5"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-success" />
            </span>
            <span 
              className="font-mono text-step--1 tracking-[0.08em] uppercase text-muted"
              style={{ fontFamily: 'var(--font-family-mono)' }}
            >
              Suivi des loyers · Sénégal
            </span>
          </motion.div>
          
          {/* Titre principal */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="text-step-5 text-6xl font-bold tracking-tight text-primary leading-[1.05] mb-space-4"
            style={{ fontFamily: 'var(--font-family-)' }}
          >
            Sachez qui a payé.
            <br />
            <span className="text-accent">
              Sans envoyer un seul message.
            </span>
          </motion.h1>
          
          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.7 }}
            className="text-step-1 text-muted leading-relaxed mb-space-6 max-w-2xl mx-auto"
            style={{ fontFamily: 'var(--font-family-body)' }}
          >
            KerguiPa relance vos locataires automatiquement par WhatsApp et SMS,
            encaisse via Wave, Orange Money ou Free Money, et vous montre en un
            coup d'œil qui est à jour — et qui ne l'est pas.
          </motion.p>
          
          {/* Boutons d'action */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.9 }}
            className="flex flex-col sm:flex-row gap-space-3 justify-center mb-space-5"
          >
            <Button 
              as={Link} 
              to="/register" 
              variant="gold"
              className="group relative px-space-5 py-space-3 text-step-0 font-semibold bg-accent hover:bg-accent-600 text-page rounded-lg shadow-lifted transition-all duration-300 hover:-translate-y-0.5"
            >
              <span 
                className="relative z-10"
                style={{ fontFamily: 'var(--font-family-body)' }}
              >
                Créer un compte agence
              </span>
            </Button>
            <Button 
              as="a" 
              href="#comment-ca-marche" 
              variant="ghost"
              className="group px-space-5 py-space-3 text-step-0 font-medium text-secondary hover:text-primary bg-surface/50 backdrop-blur-sm border border-border-subtle hover:border-border-subtle-2 rounded-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <span 
                className="flex items-center gap-space-2"
                style={{ fontFamily: 'var(--font-family-body)' }}
              >
                Comment ça marche
                <svg 
                  className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Button>
          </motion.div>
          
          {/* Mention de confiance */}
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
              style={{ fontFamily: 'var(--font-family-mono)' }}
            >
              Gratuit jusqu'à 10 locataires · Sans engagement · Sans carte bancaire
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
        <div className="w-5 h-8 rounded-pill border border-border-subtle flex items-start justify-center p-1.5">
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ 
              duration: 1.8, 
              repeat: Infinity,
              ease: [0.25, 0.1, 0.25, 1]
            }}
            className="w-1 h-1 rounded-full bg-muted"
          />
        </div>
      </motion.div>
    </section>
  );
}