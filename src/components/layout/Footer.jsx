import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
  Heart,
  MapPin,
  ArrowUpRight,
  Code2,
  MessageCircle,
  BriefcaseBusiness,
  Mail,
} from "lucide-react";

const footerLinks = {
  produit: [
    { label: "Fonctionnalités", href: "#fonctionnalites" },
    { label: "Comment ça marche", href: "#comment-ca-marche" },
    { label: "Tarifs", href: "#tarifs" },
  ],
  ressources: [
    { label: "Centre d'aide", href: "#" },
    { label: "API Documentation", href: "#" },
    { label: "Statut", href: "#" },
  ],
  legal: [
    { label: "Confidentialité", href: "#" },
    { label: "Conditions", href: "#" },
    { label: "Cookies", href: "#" },
  ],
};

const socialLinks = [
  { icon: MessageCircle, href: "#", label: "X (Twitter)" },
  { icon: BriefcaseBusiness, href: "#", label: "LinkedIn" },
  { icon: Code2, href: "#", label: "GitHub" },
  { icon: Mail, href: "mailto:contact@kerguipa.com", label: "Email" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-surface border-t border-border-subtle">
      {/* Dégradé supérieur */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="w-full max-w-[var(--container)] mx-auto px-space-4 py-space-7 md:py-space-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-space-6"
        >
          {/* Colonne Marque */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <Link to="/" className="inline-block group">
              <span
                className="font-display text-step-2 font-bold text-primary hover:text-accent transition-colors duration-300"
                style={{ fontFamily: "var(--font-family-display)" }}
              >
                <span className="text-accent group-hover:text-primary transition-colors duration-300">
                  Kër
                </span>
                guiPa
              </span>
            </Link>

            <p
              className="mt-space-3 text-muted text-step--1 leading-relaxed max-w-xs"
              style={{ fontFamily: "var(--font-family-body)" }}
            >
              Le registre de vos loyers, tenu tout seul. Relances automatiques,
              paiements mobile money, et reçus PDF pour les propriétaires au
              Sénégal.
            </p>

            {/* Localisation */}
            <div className="mt-space-4 flex items-center gap-space-2 text-faint">
              <MapPin className="w-4 h-4 text-accent" strokeWidth={1.5} />
              <span
                className="text-step--1"
                style={{ fontFamily: "var(--font-family-mono)" }}
              >
                Dakar, Sénégal 🇸🇳
              </span>
            </div>

            {/* Réseaux sociaux */}
            <div className="mt-space-4 flex items-center gap-space-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-9 h-9 rounded-lg bg-surface-2 border border-border-subtle hover:border-border-subtle-2 hover:bg-surface-3 flex items-center justify-center text-muted hover:text-accent transition-all duration-300"
                    aria-label={social.label}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.5} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Colonnes de liens */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <motion.div key={category} variants={itemVariants}>
              <h3
                className="text-step--1 font-semibold text-primary mb-space-3 uppercase tracking-[0.06em]"
                style={{ fontFamily: "var(--font-family-mono)" }}
              >
                {category}
              </h3>
              <ul className="flex flex-col gap-space-2">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-space-1 text-step--1 text-muted hover:text-primary transition-colors duration-300 group"
                      style={{ fontFamily: "var(--font-family-body)" }}
                    >
                      {link.label}
                      {link.href.startsWith("http") && (
                        <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                      )}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>

        {/* Séparateur */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="my-space-6 border-t border-border-subtle"
        />

        {/* Barre inférieure */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex flex-col md:flex-row items-center justify-between gap-space-3 text-faint"
        >
          <motion.p
            variants={itemVariants}
            className="text-step--1 flex items-center gap-space-1"
            style={{ fontFamily: "var(--font-family-mono)" }}
          >
            © {currentYear} KerguiPa. Tous droits réservés.
          </motion.p>

          <motion.p
            variants={itemVariants}
            className="text-step--1 flex items-center gap-space-1"
            style={{ fontFamily: "var(--font-family-body)" }}
          >
            Fait avec
            <motion.span
              animate={{
                scale: [1, 1.3, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 1,
              }}
            >
              <Heart className="w-4 h-4 text-danger fill-current" />
            </motion.span>
            à Dakar, Sénégal
          </motion.p>
        </motion.div>
      </div>
    </footer>
  );
}
