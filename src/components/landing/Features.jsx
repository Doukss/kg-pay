import { motion } from "framer-motion";
import { 
  Bell, 
  Smartphone, 
  FileText, 
  LayoutDashboard,
  Zap,
  Shield,
  ArrowRight,
  CheckCircle2
} from "lucide-react";

const FEATURES = [
  {
    icon: Bell,
    title: "Relances automatiques",
    text: "WhatsApp d'abord, SMS en secours. Vos locataires sont prévenus avant l'échéance, puis relancés s'ils sont en retard — sans que vous leviez le doigt.",
    stats: "+40%",
    statsLabel: "taux de recouvrement",
  },
  {
    icon: Smartphone,
    title: "Paiement mobile money",
    text: "Chaque relance contient un lien de paiement Wave, Orange Money ou Free Money. Le statut se met à jour tout seul dès que ça arrive.",
    stats: "< 2 min",
    statsLabel: "pour payer",
  },
  {
    icon: FileText,
    title: "Reçus PDF automatiques",
    text: 'Un reçu propre est généré et envoyé au locataire dès la confirmation du paiement. Plus de litige sur "qui a payé quoi".',
    stats: "100%",
    statsLabel: "automatique",
  },
  {
    icon: LayoutDashboard,
    title: "Un dashboard, toutes vos agences",
    text: "Chaque agence a son propre espace isolé et sécurisé. Vous voyez en un coup d'œil qui est payé, en retard, ou à venir ce mois-ci.",
    stats: "∞",
    statsLabel: "agences supportées",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.2,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function Features() {
  return (
    <section className="relative py-space-4 md:py-space-8" id="fonctionnalites">
      {/* Fond décoratif */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-soft/10 to-transparent pointer-events-none" />
      
      <div className="relative w-full max-w-[var(--container)] mx-auto px-space-4">
        {/* En-tête de section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
          className="max-w-[640px] mb-space-7 md:mb-space-8"
        >
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-space-2 px-space-3 py-space-1 rounded-pill bg-accent-soft border border-accent/10 mb-space-4"
          >
            <Zap className="w-4 h-4 text-accent" />
            <span
              className="font-mono text-step--1 tracking-[0.06em] uppercase text-accent"
              style={{ fontFamily: "var(--font-family-mono)" }}
            >
              Fonctionnalités
            </span>
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-step-3 md:text-step-4 font-bold text-primary mt-space-2 leading-[1.1]"
            style={{ fontFamily: "var(--font-family-display)" }}
          >
            Le strict nécessaire,{" "}
            <span className="text-accent">bien fait.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-space-4 text-muted text-step-1 leading-relaxed"
            style={{ fontFamily: "var(--font-family-body)" }}
          >
            Pas de gestion complète du bien, pas de fonctionnalités qui
            traînent. KerguiPa fait une chose : vous dire qui a payé, et
            relancer ceux qui ne l'ont pas fait.
          </motion.p>
        </motion.div>

        {/* Grille des features */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-space-4"
        >
          {FEATURES.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                variants={itemVariants}
                whileHover={{ 
                  y: -4,
                  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }
                }}
                className="group relative bg-surface rounded-lg p-space-5 border border-border-subtle hover:border-border-subtle-2 hover:bg-surface-2 transition-all duration-500 overflow-hidden"
              >
                {/* Effet de glow au hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent-soft/0 via-transparent to-accent-soft/0 group-hover:from-accent-soft/20 group-hover:to-accent-soft/5 transition-all duration-500 pointer-events-none" />
                
                {/* Indicateur de coin */}
                <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-accent-soft/30 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                <div className="relative z-10">
                  {/* Icône */}
                  <div className="w-12 h-12 rounded-lg bg-accent-soft border border-accent/10 flex items-center justify-center mb-space-4 group-hover:scale-110 group-hover:bg-accent/10 transition-all duration-300">
                    <Icon className="w-6 h-6 text-accent" strokeWidth={1.5} />
                  </div>
                  
                  {/* Contenu */}
                  <div className="flex items-start justify-between gap-space-3 mb-space-3">
                    <h3
                      className="text-step-1 font-semibold text-primary group-hover:text-accent transition-colors duration-300"
                      style={{ fontFamily: "var(--font-family-display)" }}
                    >
                      {feature.title}
                    </h3>
                    
                    {/* Statistique */}
                    <div className="flex-shrink-0 text-right">
                      <div className="text-step-0 font-bold text-accent">
                        {feature.stats}
                      </div>
                      <div className="text-step--1 text-faint">
                        {feature.statsLabel}
                      </div>
                    </div>
                  </div>
                  
                  <p
                    className="text-muted text-step--1 leading-relaxed group-hover:text-secondary transition-colors duration-300"
                    style={{ fontFamily: "var(--font-family-body)" }}
                  >
                    {feature.text}
                  </p>
                  
                  {/* Liste des avantages (optionnel) */}
                  <div className="mt-space-3 pt-space-3 border-t border-border-subtle group-hover:border-border-subtle-2 transition-colors duration-300">
                    <div className="flex items-center gap-space-2 text-faint group-hover:text-muted transition-colors duration-300">
                      <CheckCircle2 className="w-4 h-4 text-accent" strokeWidth={1.5} />
                      <span
                        className="text-step--1"
                        style={{ fontFamily: "var(--font-family-body)" }}
                      >
                        Configuration en 2 minutes
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Call-to-action secondaire */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-space-7 text-center"
        >
          <a
            href="#comment-ca-marche"
            className="inline-flex items-center gap-space-2 text-accent hover:text-accent-600 transition-colors duration-300 group"
          >
            <span
              className="text-step-0 font-medium"
              style={{ fontFamily: "var(--font-family-body)" }}
            >
              Voir comment ça marche en détail
            </span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}