const LABELS = {
  paid: "Payé",
  late: "En retard",
  pending: "À venir",
};

const STYLES = {
  paid: "bg-success-soft text-success",
  late: "bg-danger-soft text-danger",
  pending: "bg-pending-soft text-pending",
};

export default function Badge({ status = "pending", children }) {
  return (
    <span
      className={`inline-flex items-center gap-[0.4rem] font-mono text-[0.78rem] font-semibold px-[0.65rem] py-[0.25rem] rounded-pill ${STYLES[status]}`}
    >
      {children ?? LABELS[status]}
    </span>
  );
}
