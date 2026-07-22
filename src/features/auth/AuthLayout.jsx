import { Link } from "react-router-dom";

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-page">
      <div className="px-space-6 py-space-6 flex flex-col gap-space-3 max-w-[440px] mx-auto w-full justify-center">
        <Link
          to="/"
          className="font-display text-step-1 font-semibold mb-space-4 text-primary"
        >
          <span className="text-accent">Kër</span>guiPa
        </Link>
        <h1 className="text-step-3 font-semibold">{title}</h1>
        {subtitle && <p className="text-muted mb-space-2">{subtitle}</p>}
        {children}
        {footer && (
          <p className="mt-space-4 text-step--1 text-muted">{footer}</p>
        )}
      </div>
      <div
        className="hidden md:flex bg-surface items-end p-space-7 border-l border-border-subtle"
        aria-hidden="true"
      >
        <blockquote className="text-primary font-display text-step-2 max-w-[420px] m-0">
          « Depuis KerguiPa, je ne relance plus personne à la main. Le registre
          parle pour moi. »
          <footer className="mt-space-3 font-mono text-step--1 text-muted">
            — Agence pilote, Dakar
          </footer>
        </blockquote>
      </div>
    </div>
  );
}
