# KerguiPa — Front-end

Landing page + authentification (agences) pour KerguiPa, le SaaS de suivi
des paiements de loyers et de relances automatisées (Sénégal).

## Démarrer

```bash
npm install
npm run dev
```

L'app tourne sur `http://localhost:5173`.

Routes disponibles :
- `/` — landing page
- `/register` — inscription d'une agence
- `/login` — connexion
- `/dashboard` — protégé, redirige vers `/login` si non connecté

L'authentification est **simulée** (voir plus bas) : tu peux t'inscrire et te
connecter dès maintenant, sans backend, pour tester tout le parcours.

## Architecture du projet

```
src/
├── components/
│   ├── ui/          → composants génériques réutilisables partout
│   │                  (Button, Input, Badge, LedgerRow)
│   ├── layout/      → Navbar, Footer — utilisés sur toutes les pages publiques
│   └── landing/     → sections propres à la landing page (Hero, Features...)
├── features/        → un dossier par domaine métier, pas par type de fichier
│   ├── auth/        → pages login/register + authApi.js (mock)
│   └── dashboard/   → placeholder du futur tableau de bord
├── pages/           → pages "de premier niveau" qui assemblent des sections
├── context/         → AuthContext (état global de session)
├── styles/          → tokens.css (design system) + globals.css (reset/base)
└── App.jsx          → déclaration des routes
```

### Pourquoi cette organisation ("feature-based")

Plutôt que de tout ranger par type de fichier (`components/`, `pages/`,
`hooks/` mélangeant tous les domaines), chaque **domaine métier** a son
dossier sous `features/` avec tout ce qui lui appartient (page, logique,
appels API). Quand tu ajouteras le module "Locataires & Contrats" du
cahier des charges, il ira dans `features/tenants/` — sans toucher au reste.
Ça reste lisible même quand le projet grossit à 50+ fichiers.

### Le point important : `authApi.js`

Tout le front parle à `src/features/auth/authApi.js`, jamais directement à
`localStorage`. Aujourd'hui ce fichier simule les appels réseau (délai +
`localStorage`). Le jour où ton backend Laravel/Node est prêt, il suffit de
réécrire les 3 fonctions de ce fichier pour faire de vrais `fetch()` vers
`VITE_API_URL` (voir `.env.example`) — **rien d'autre dans l'app ne change**,
ni les pages, ni le contexte d'auth.

### Design system (`src/styles/tokens.css`)

Toutes les couleurs, tailles de police et espacements sont des variables CSS
centralisées. Modifie ce fichier pour ajuster toute l'identité visuelle d'un
coup, plutôt que de chasser des couleurs codées en dur dans chaque composant.

## Prochaines étapes (suite du cahier des charges)

1. `features/tenants/` — CRUD propriétés, locataires, contrats (Module B)
2. `features/dashboard/` — vrai tableau de bord connecté à l'API (Module E)
3. Brancher `authApi.js` et une future `paymentsApi.js` sur le backend réel
4. Ajouter React Query (ou équivalent) pour la gestion du cache serveur une
   fois qu'il y a un vrai backend à interroger

## Stack

- React 18 + Vite
- React Router v6
- CSS pur avec variables (pas de framework CSS — design system maison dans
  `tokens.css`, volontairement simple pour rester lisible sans configuration
  supplémentaire)
