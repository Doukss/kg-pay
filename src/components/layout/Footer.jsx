export default function Footer() {
  return (
    <footer className="bg-surface text-muted py-space-6 border-t border-border-subtle">
      <div className="w-full max-w-[var(--container)] mx-auto px-space-4 flex flex-wrap items-end justify-between gap-space-3">
        <div>
          <p className="font-display text-step-1 text-primary mb-space-1">
            <span className="text-accent">Kër</span>guiPa
          </p>
          <p className="text-step--1">
            Le registre de vos loyers, tenu tout seul.
          </p>
        </div>
        <p className="text-step--1 font-mono">
          © {new Date().getFullYear()} KerguiPa — Fait à Dakar, Sénégal.
        </p>
      </div>
    </footer>
  );
}
