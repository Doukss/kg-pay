import { useAuth } from '../../context/AuthContext.jsx'
import Button from '../../components/ui/Button.jsx'
import './dashboard.css'

export default function DashboardPlaceholder() {
  const { tenant, logout } = useAuth()

  return (
    <div className="dash">
      <div className="container dash__inner">
        <div className="dash__header">
          <div>
            <p className="eyebrow">Tableau de bord</p>
            <h1>Bienvenue, {tenant?.agencyName}</h1>
          </div>
          <Button variant="ghost" size="sm" onClick={logout}>Se déconnecter</Button>
        </div>

        <div className="dash__placeholder">
          <p>
            C'est ici que viendra le vrai tableau de bord : liste des locataires,
            statuts de paiement, historique et export. Prochaine étape : brancher
            le module « Gestion des biens et locataires » (Module B du cahier des
            charges) sur cette page.
          </p>
        </div>
      </div>
    </div>
  )
}
