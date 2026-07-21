import { Link } from 'react-router-dom'
import Button from '../components/ui/Button.jsx'

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '70vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '1.2rem', textAlign: 'center', padding: '2rem' }}>
      <h1 style={{ fontSize: 'var(--step-4)' }}>Page introuvable</h1>
      <p style={{ color: 'var(--text-muted)' }}>Cette page n'existe pas — ou plus.</p>
      <Button as={Link} to="/" variant="primary">Retour à l'accueil</Button>
    </div>
  )
}
