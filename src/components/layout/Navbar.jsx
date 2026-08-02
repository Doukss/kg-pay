import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Button from "../ui/Button.jsx";
import { useAuth } from "../../context/AuthContext.jsx";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "#fonctionnalites", label: "Fonctionnalités" },
    { href: "#comment-ca-marche", label: "Comment ça marche" },
    { href: "#tarifs", label: "Tarifs" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? "bg-page/85 backdrop-blur-xl shadow-soft border-b border-border-subtle"
          : "bg-page/60 backdrop-blur-md"
      }`}
    >
      <div className="w-full max-w-[var(--container)] mx-auto px-space-4 flex items-center justify-between h-[80px]">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link
            to="/"
            className="font-display text-step-1 font-bold text-primary hover:text-accent transition-colors duration-300 relative group"
            style={{ fontFamily: "var(--font-family-display)" }}
          >
            <span className="text-accent group-hover:text-primary transition-colors duration-300">
              Kër
            </span>
            guiPa
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-accent group-hover:w-full transition-all duration-300" />
          </Link>
        </motion.div>

        {/* Navigation Desktop */}
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="hidden md:flex items-center gap-space-1"
          aria-label="Navigation principale"
        >
          {navLinks.map((link, index) => (
            <motion.a
              key={link.href}
              href={link.href}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
              className="relative px-space-3 py-space-2 text-step--1 font-medium text-secondary hover:text-primary transition-colors duration-300 rounded-lg hover:bg-surface/50 group"
              style={{ fontFamily: "var(--font-family-body)" }}
            >
              {link.label}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[2px] bg-accent group-hover:w-3/4 transition-all duration-300 rounded-full" />
            </motion.a>
          ))}
        </motion.nav>

        {/* Actions Desktop */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="hidden md:flex items-center gap-space-2"
        >
          {isAuthenticated ? <Button
            as={Link}
            to="/dashboard"
            variant="primary"
            size="sm"
            className="text-step--1 font-semibold bg-accent hover:bg-accent-600 text-page rounded-lg shadow-lg shadow-accent/20"
          >
            Tableau de bord
          </Button> : <><Button
            as={Link}
            to="/login"
            variant="ghost"
            size="sm"
            className="text-step--1 font-medium text-secondary hover:text-primary transition-colors duration-300"
          >
            <span style={{ fontFamily: "var(--font-family-body)" }}>
              Se connecter
            </span>
          </Button>
          <Button
            as={Link}
            to="/register"
            variant="primary"
            size="sm"
            className="text-step--1 font-semibold bg-accent hover:bg-accent-600 text-page rounded-lg shadow-lg shadow-accent/20 hover:shadow-accent/30 transition-all duration-300 hover:-translate-y-[1px]"
          >
            <span style={{ fontFamily: "var(--font-family-body)" }}>
              Créer un compte
            </span>
          </Button>
          </>}
        </motion.div>

        {/* Bouton Menu Mobile */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.5 }}
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden relative w-10 h-10 flex items-center justify-center rounded-lg hover:bg-surface/50 transition-colors duration-300"
          aria-label="Menu principal"
          aria-expanded={isMobileMenuOpen}
        >
          <div className="relative w-5 h-4">
            <motion.span
              animate={isMobileMenuOpen ? "open" : "closed"}
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: 45, y: 6 },
              }}
              transition={{ duration: 0.3 }}
              className="absolute top-0 left-0 w-full h-[2px] bg-primary rounded-full"
            />
            <motion.span
              animate={isMobileMenuOpen ? "open" : "closed"}
              variants={{
                closed: { opacity: 1 },
                open: { opacity: 0 },
              }}
              transition={{ duration: 0.2 }}
              className="absolute top-1/2 -translate-y-1/2 left-0 w-full h-[2px] bg-primary rounded-full"
            />
            <motion.span
              animate={isMobileMenuOpen ? "open" : "closed"}
              variants={{
                closed: { rotate: 0, y: 0 },
                open: { rotate: -45, y: -6 },
              }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-0 left-0 w-full h-[2px] bg-primary rounded-full"
            />
          </div>
        </motion.button>
      </div>

      {/* Menu Mobile */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="md:hidden overflow-hidden bg-surface/95 backdrop-blur-xl border-b border-border-subtle"
          >
            <div className="px-space-4 py-space-4 flex flex-col gap-space-3">
              {navLinks.map((link, index) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.1 }}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-step-0 font-medium text-secondary hover:text-primary transition-colors duration-300 py-space-2 px-space-3 rounded-lg hover:bg-surface-2/50"
                  style={{ fontFamily: "var(--font-family-body)" }}
                >
                  {link.label}
                </motion.a>
              ))}
              <div className="flex flex-col gap-space-2 pt-space-3 border-t border-border-subtle">
                {isAuthenticated ? <Button
                  as={Link}
                  to="/dashboard"
                  variant="primary"
                  size="sm"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full justify-center text-step-0 font-semibold bg-accent hover:bg-accent-600 text-page"
                >
                  Tableau de bord
                </Button> : <><Button
                  as={Link}
                  to="/login"
                  variant="ghost"
                  size="sm"
                  className="w-full justify-center text-step-0 font-medium"
                >
                  <span style={{ fontFamily: "var(--font-family-body)" }}>
                    Se connecter
                  </span>
                </Button>
                <Button
                  as={Link}
                  to="/register"
                  variant="primary"
                  size="sm"
                  className="w-full justify-center text-step-0 font-semibold  bg-accent hover:bg-accent-600 text-page rounded-lg shadow-lg"
                >
                  <span style={{ fontFamily: "var(--font-family-body)" }}>
                    Créer un compte
                  </span>
                </Button>
                </>}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
