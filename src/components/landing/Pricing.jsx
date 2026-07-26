import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Button from "../ui/Button.jsx";
import { 
  Check, 
  Star, 
  Zap, 
  Crown,
  ArrowRight,
  Sparkles
} from "lucide-react";

const PLANS = [
  {
    name: "Découverte",
    description: "Pour tester sans risque",
    price: "Gratuit",
    detail: "Jusqu'à 10 locataires",
    features: [
      "Relances WhatsApp/SMS",
      "Paiement mobile money",
      "Reçus PDF automatiques",
    ],
    variant: "ghost",
    icon: Zap,
    color: "from-blue-500/20 to-blue-500/5",
    borderColor: "border-blue-500/20",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
  },
  {
    name: "Agence",
    description: "Le plus populaire",
    price: "15 000 F",
    detail: "par mois, locataires illimités",
    features: [
      "Tout Découverte",
      "Multi-agents",
      "Export CSV/PDF mensuel",
      "Support WhatsApp prioritaire",
    ],
    variant: "gold",
    featured: true,
    icon: Star,
    color: "from-accent/30 to-accent/10",
    borderColor: "border-accent",
    iconBg: "bg-accent/20",
    iconColor: "text-accent",
  },
  {
    name: "Entreprise",
    description: "Sur mesure",
    price: "Sur devis",
    detail: "Automatisation avancée",
    features: [
      "Intégrations sur mesure",
      "Personnalisation complète",
      "Tout inclus",
      "Garantie SLA",
    ],
    variant: "ghost",
    icon: Crown,
    color: "from-purple-500/20 to-purple-500/5",
    borderColor: "border-purple-500/20",
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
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

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function Pricing() {
  return (
    <section className="relative py-space-4 md:py-space-8" id="tarifs">
      {/* Fond décoratif */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-accent-soft/5 to-transparent pointer-events-none" />
      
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
            <Sparkles className="w-4 h-4 text-accent" />
            <span
              className="font-mono text-step--1 tracking-[0.06em] uppercase text-accent"
              style={{ fontFamily: "var(--font-family-mono)" }}
            >
              Tarifs
            </span>
          </motion.span>
          
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-step-3 md:text-step-4 font-bold text-primary leading-[1.1]"
            style={{ fontFamily: "var(--font-family-display)" }}
          >
            Commencez gratuitement,{" "}
            <span className="text-accent">évoluez sereinement.</span>
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="mt-space-4 text-muted text-step-1 leading-relaxed"
            style={{ fontFamily: "var(--font-family-body)" }}
          >
            Aucune carte requise pour démarrer. Passez au plan Agence quand
            votre portefeuille grandit.
          </motion.p>
        </motion.div>

        {/* Grille des plans */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-3 gap-space-5 max-w-5xl mx-auto items-start"
        >
          {PLANS.map((plan, index) => {
            const Icon = plan.icon;
            return (
              <motion.div
                key={plan.name}
                variants={cardVariants}
                whileHover={plan.featured ? { 
                  y: -8,
                  scale: 1.02,
                  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }
                } : { 
                  y: -4,
                  transition: { duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }
                }}
                className={`relative flex flex-col rounded-xl border-2 transition-all duration-500 overflow-hidden
                  ${plan.featured 
                    ? "bg-surface-2 border-accent shadow-2xl shadow-accent/10 md:-mt-space-2 md:-mb-space-2 z-10" 
                    : `bg-surface ${plan.borderColor} hover:border-border-subtle-2`
                  }`}
              >
                {/* Badge "Populaire" */}
                {plan.featured && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    className="absolute top-0 right-0"
                  >
                    <div className="bg-accent text-page text-step--1 font-semibold px-space-3 py-space-1 rounded-bl-lg flex items-center gap-space-1 shadow-lg">
                      <Star className="w-3 h-3 fill-current" />
                      <span style={{ fontFamily: "var(--font-family-mono)" }}>
                        Populaire
                      </span>
                    </div>
                  </motion.div>
                )}

                {/* Dégradé de fond */}
                <div className={`absolute inset-0 bg-gradient-to-br ${plan.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />

                <div className="relative z-10 p-space-5 flex flex-col h-full">
                  {/* Icône */}
                  <motion.div
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.5, 
                      delay: 0.3 + index * 0.15,
                      type: "spring",
                      stiffness: 200
                    }}
                    className={`w-12 h-12 rounded-xl ${plan.iconBg} border border-current/10 flex items-center justify-center mb-space-4`}
                  >
                    <Icon className={`w-6 h-6 ${plan.iconColor}`} strokeWidth={1.5} />
                  </motion.div>

                  {/* Nom et description */}
                  <div className="mb-space-3">
                    <h3
                      className="text-step-1 font-semibold text-primary mb-space-1"
                      style={{ fontFamily: "var(--font-family-display)" }}
                    >
                      {plan.name}
                    </h3>
                    <p
                      className="text-step--1 text-muted"
                      style={{ fontFamily: "var(--font-family-body)" }}
                    >
                      {plan.description}
                    </p>
                  </div>

                  {/* Prix */}
                  <div className="mb-space-1">
                    <span
                      className="text-step-4 font-bold text-primary"
                      style={{ fontFamily: "var(--font-family-display)" }}
                    >
                      {plan.price}
                    </span>
                  </div>
                  <p
                    className="text-step--1 text-muted mb-space-5"
                    style={{ fontFamily: "var(--font-family-mono)" }}
                  >
                    {plan.detail}
                  </p>

                  {/* Liste des features */}
                  <ul className="flex flex-col gap-space-2 mb-space-5 flex-1">
                    {plan.features.map((feature) => (
                      <motion.li
                        key={feature}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.4, 
                          delay: 0.5 + index * 0.1 
                        }}
                        className="flex items-start gap-space-2 text-step--1 text-secondary"
                      >
                        <Check className="w-4 h-4 text-accent flex-shrink-0 mt-0.5" strokeWidth={2} />
                        <span style={{ fontFamily: "var(--font-family-body)" }}>
                          {feature}
                        </span>
                      </motion.li>
                    ))}
                  </ul>

                  {/* Bouton d'action */}
                  <Button
                    as={Link}
                    to="/register"
                    variant={plan.variant}
                    className={`w-full justify-center text-step-0 font-semibold rounded-lg transition-all duration-300
                      ${plan.featured 
                        ? "bg-accent hover:bg-accent-600 text-page shadow-lg shadow-accent/30 hover:shadow-accent/40 hover:-translate-y-0.5" 
                        : plan.variant === "ghost" 
                          ? "bg-surface-2 hover:bg-surface-3 text-primary border border-border-subtle hover:border-border-subtle-2" 
                          : ""
                      }`}
                  >
                    <span
                      className="flex items-center gap-space-2"
                      style={{ fontFamily: "var(--font-family-body)" }}
                    >
                      Commencer gratuitement
                      {plan.featured && (
                        <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                      )}
                    </span>
                  </Button>

                  {/* Mention de garantie */}
                  {plan.featured && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: 0.8 }}
                      className="mt-space-3 text-step--1 text-faint text-center"
                      style={{ fontFamily: "var(--font-family-body)" }}
                    >
                      ✨ Sans engagement · Annulez à tout moment
                    </motion.p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        {/* Mention de confiance en bas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-space-7 flex flex-wrap items-center justify-center gap-space-4 text-step--1 text-faint"
        >
          <div className="flex items-center gap-space-2">
            <div className="w-2 h-2 rounded-full bg-success" />
            <span style={{ fontFamily: "var(--font-family-body)" }}>
              Paiement sécurisé
            </span>
          </div>
          <div className="w-1 h-1 rounded-full bg-border-subtle hidden sm:block" />
          <div className="flex items-center gap-space-2">
            <div className="w-2 h-2 rounded-full bg-success" />
            <span style={{ fontFamily: "var(--font-family-body)" }}>
              Sans engagement
            </span>
          </div>
          <div className="w-1 h-1 rounded-full bg-border-subtle hidden sm:block" />
          <div className="flex items-center gap-space-2">
            <div className="w-2 h-2 rounded-full bg-success" />
            <span style={{ fontFamily: "var(--font-family-body)" }}>
              Support prioritaire 24/7
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}