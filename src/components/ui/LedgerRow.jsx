import Badge from "./Badge.jsx";

const DOT_COLORS = {
  paid: "bg-success shadow-[0_0_0_4px_var(--success-100)]",
  late: "bg-danger shadow-[0_0_0_4px_var(--danger-100)]",
  pending: "bg-pending shadow-[0_0_0_4px_var(--pending-100)]",
};

/**
 * L'élément signature de KerguiPa : une ligne de "registre des loyers".
 * Réutilisé dans le hero (démo vivante), le dashboard, et les visuels
 * marketing — c'est la façon dont KerguiPa représente son propre produit.
 */
export default function LedgerRow({
  name,
  amount,
  status = "pending",
  animated = false,
}) {
  return (
    <div
      className={`grid grid-cols-[auto_1fr_auto_auto] items-center gap-space-3 px-[1rem] py-[0.85rem] border-b border-border-subtle font-mono last:border-b-0 ${animated ? "motion-safe:animate-[pulse-dot_2.4s_ease-in-out_infinite]" : ""}`}
    >
      <span
        className={`w-[10px] h-[10px] rounded-full transition-all duration-600 ${DOT_COLORS[status]}`}
        aria-hidden="true"
      />
      <span className="font-body font-semibold text-primary">{name}</span>
      <span className="text-muted text-step--1">{amount}</span>
      <Badge status={status} />
    </div>
  );
}
