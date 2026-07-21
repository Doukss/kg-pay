import './LedgerRow.css'
import Badge from './Badge.jsx'

/**
 * L'élément signature de KerguiPa : une ligne de "registre des loyers".
 * Réutilisé dans le hero (démo vivante), le dashboard, et les visuels
 * marketing — c'est la façon dont KerguiPa représente son propre produit.
 */
export default function LedgerRow({ name, amount, status = 'pending', animated = false }) {
  return (
    <div className={`ledger-row ${animated ? 'ledger-row--animated' : ''}`}>
      <span className={`ledger-row__dot ledger-row__dot--${status}`} aria-hidden="true" />
      <span className="ledger-row__name">{name}</span>
      <span className="ledger-row__amount">{amount}</span>
      <Badge status={status} />
    </div>
  )
}
