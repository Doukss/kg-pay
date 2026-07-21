// -----------------------------------------------------------------------------
// API d'authentification — VERSION SIMULÉE (mock).
//
// Objectif : permettre de développer et démontrer tout le front (landing,
// inscription, connexion, dashboard) sans attendre que le backend Laravel
// soit prêt. Le reste de l'app (AuthContext, pages) ne parle qu'à ce fichier,
// jamais directement à localStorage ou à une IA/API — donc le jour où le
// vrai backend existe, il suffit de réécrire les 3 fonctions ci-dessous pour
// qu'elles fassent de vrais appels fetch() vers VITE_API_URL. Rien d'autre
// dans l'app n'a besoin de changer.
// -----------------------------------------------------------------------------

const STORAGE_KEY = 'kerguipa_session'
const FAKE_LATENCY = 500

function wait(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export async function getSession() {
  await wait(150)
  const raw = localStorage.getItem(STORAGE_KEY)
  return raw ? JSON.parse(raw) : null
}

export async function register({ agencyName, email, phone, password }) {
  await wait(FAKE_LATENCY)
  if (!agencyName || !email || !password) {
    throw new Error('Merci de remplir tous les champs obligatoires.')
  }
  const session = {
    tenantId: `tenant_${Date.now()}`,
    agencyName,
    email,
    phone,
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  return session
}

export async function login({ email, password }) {
  await wait(FAKE_LATENCY)
  if (!email || !password) {
    throw new Error('Merci de saisir votre email et votre mot de passe.')
  }
  // En mode simulé, on accepte toute combinaison et on recrée une session
  // de démonstration cohérente avec l'email saisi.
  const session = {
    tenantId: 'tenant_demo',
    agencyName: email.split('@')[0],
    email,
    phone: '',
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(session))
  return session
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY)
}
