import './Badge.css'

const LABELS = {
  paid: 'Payé',
  late: 'En retard',
  pending: 'À venir',
}

export default function Badge({ status = 'pending', children }) {
  return <span className={`badge badge--${status}`}>{children ?? LABELS[status]}</span>
}
