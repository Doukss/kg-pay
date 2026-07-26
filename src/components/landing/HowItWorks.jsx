import { motion } from "framer-motion";
import { 
  UserPlus, 
  MessageSquare, 
  Wallet,
  ArrowRight,
  Sparkles
} from "lucide-react";

const STEPS = [
  {
    n: "01",
    icon: UserPlus,
    title: "Ajoutez vos locataires",
    text: "Nom, téléphone, montant du loyer, jour d'échéance. Deux minutes par contrat.",
    color: "from-blue-500/20 to-blue-500/5",
    iconBg: "bg-blue-500/10",
    iconColor: "text-blue-400",
  },
  {
    n: "02",
    icon: MessageSquare,
    title: "KerguiPa relance à votre place",
    text: "À J-3, à l'échéance, puis en cas de retard — par WhatsApp puis SMS.",
    color: "from-accent/20 to-accent/5",
    iconBg: "bg-accent/10",
    iconColor: "text-accent",
  },
  {
    n: "03",
    icon: Wallet,
    title: "Le paiement arrive, le statut change",
    text: "Wave, Orange Money ou Free Money. La case passe au vert, le reçu part tout seul.",
    color: "from-emerald-500/20 to-emerald-500/5",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-400",
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

const stepVariants = {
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

export default function HowItWorks() {
  return (
    <section className="relative py-space-4 md:py-space-8 overflow-hidden" id="comment-ca-marche">
      {/* Dégradé de fond */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-surface/30 to-transparent pointer-events-none" />
      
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
              Comment ça marche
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
            Trois étapes, puis c'est{" "}
            <span className="relative inline-block">
              automatique.
              <motion.span
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="absolute -bottom-1 left-0 w-full h-[3px] bg-accent rounded-full origin-left"
              />
            </span>
          </motion.h2>
        </motion.div>

        {/* Timeline des étapes */}
        <motion.ol
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="relative grid grid-cols-1 md:grid-cols-3 gap-space-5 md:gap-space-6"
        >
          {/* Ligne de connexion desktop */}
          <div className="hidden md:block absolute top-16 left-[calc(16.67%+2rem)] right-[calc(16.67%+2rem)] h-[2px]">
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="w-full h-full bg-gradient-to-r from-blue-400/30 via-accent/30 to-emerald-400/30 origin-left"
            />
          </div>

          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <motion.li
                key={step.n}
                variants={stepVariants}
                className="relative group"
              >
                {/* Carte */}
                <div className="relative bg-surface rounded-lg border border-border-subtle hover:border-border-subtle-2 p-space-5 transition-all duration-500 hover:bg-surface-2 overflow-hidden">
                  {/* Dégradé de fond au hover */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`} />
                  
                  {/* Effet de brillance */}
                  <div className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-br from-white/5 to-transparent rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                  
                  <div className="relative z-10">
                    {/* Numéro + Icône */}
                    <div className="flex items-center justify-between mb-space-4">
                      <motion.span
                        initial={{ scale: 0 }}
                        whileInView={{ scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.5, 
                          delay: 0.5 + index * 0.2,
                          type: "spring",
                          stiffness: 200
                        }}
                        className="font-mono text-step-3 font-bold text-faint/20 group-hover:text-accent/10 transition-colors duration-500 select-none"
                        style={{ fontFamily: "var(--font-family-mono)" }}
                      >
                        {step.n}
                      </motion.span>
                      
                      <motion.div
                        initial={{ rotate: -10, scale: 0 }}
                        whileInView={{ rotate: 0, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ 
                          duration: 0.5, 
                          delay: 0.7 + index * 0.2,
                          type: "spring",
                          stiffness: 200
                        }}
                        className={`w-12 h-12 rounded-xl ${step.iconBg} border border-current/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                      >
                        <Icon className={`w-6 h-6 ${step.iconColor}`} strokeWidth={1.5} />
                      </motion.div>
                    </div>
                    
                    {/* Contenu */}
                    <h3
                      className="text-step-1 font-semibold text-primary group-hover:text-accent transition-colors duration-300 mb-space-2"
                      style={{ fontFamily: "var(--font-family-display)" }}
                    >
                      {step.title}
                    </h3>
                    
                    <p
                      className="text-muted text-step--1 leading-relaxed group-hover:text-secondary transition-colors duration-300"
                      style={{ fontFamily: "var(--font-family-body)" }}
                    >
                      {step.text}
                    </p>
                    
                    {/* Temps estimé */}
                    <div className="mt-space-4 pt-space-3 border-t border-border-subtle group-hover:border-border-subtle-2 transition-colors duration-300">
                      <div className="flex items-center gap-space-2 text-faint group-hover:text-muted transition-colors duration-300">
                        <div className={`w-1.5 h-1.5 rounded-full ${step.iconColor}`} />
                        <span
                          className="text-step--1"
                          style={{ fontFamily: "var(--font-family-mono)" }}
                        >
                          {index === 0 ? "⏱ ~2 min" : index === 1 ? "🤖 Automatique" : "⚡ Instantané"}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
                
                {/* Flèche de connexion (mobile) */}
                {index < STEPS.length - 1 && (
                  <div className="md:hidden flex justify-center my-space-3">
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: 0.8 + index * 0.2 }}
                    >
                      <ArrowRight className="w-6 h-6 text-accent/30 rotate-90" />
                    </motion.div>
                  </div>
                )}
              </motion.li>
            );
          })}
        </motion.ol>
        
        {/* Badge de confiance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-space-7 flex justify-center"
        >
          <div className="inline-flex items-center gap-space-3 px-space-4 py-space-2 rounded-pill bg-surface border border-border-subtle">
            <div className="flex -space-x-2">
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="w-6 h-6 rounded-full bg-accent/20 border-2 border-surface flex items-center justify-center"
                >
                  <div className="w-2 h-2 rounded-full bg-accent" />
                </div>
              ))}
            </div>
            <span
              className="text-step--1 text-muted"
              style={{ fontFamily: "var(--font-family-body)" }}
            >
              <strong className="text-primary">+500</strong> agences nous font confiance
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}