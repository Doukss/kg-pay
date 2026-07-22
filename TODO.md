# Migration CSS → Tailwind — TODO ✅ (COMPLÈTE)

## Étape 1: Configurer le thème Tailwind v4 dans globals.css

- [x] Ajouter `@theme` avec tous les tokens (couleurs, polices, espacements, radius, shadows)

## Étape 2: Migrer les composants UI (fondations)

- [x] Button.jsx — supprimer Button.css, remplacer par Tailwind
- [x] Badge.jsx — supprimer Badge.css, remplacer par Tailwind
- [x] Input.jsx — supprimer Input.css, remplacer par Tailwind
- [x] LedgerRow.jsx — supprimer LedgerRow.css, remplacer par Tailwind

## Étape 3: Migrer les composants Layout

- [x] Navbar.jsx — supprimer Navbar.css, remplacer par Tailwind
- [x] Footer.jsx — supprimer Footer.css, remplacer par Tailwind

## Étape 4: Migrer les composants Landing

- [x] Hero.jsx — supprimer Hero.css, remplacer par Tailwind
- [x] Features.jsx — supprimer Features.css, remplacer par Tailwind
- [x] HowItWorks.jsx — supprimer HowItWorks.css, remplacer par Tailwind
- [x] Pricing.jsx — supprimer Pricing.css, remplacer par Tailwind
- [x] CTA.jsx — supprimer CTA.css, remplacer par Tailwind

## Étape 5: Migrer les composants Auth

- [x] AuthLayout.jsx — supprimer auth.css, remplacer par Tailwind
- [x] LoginPage.jsx — classes Tailwind
- [x] RegisterPage.jsx — classes Tailwind

## Étape 6: Migrer Dashboard

- [x] DashboardPlaceholder.jsx — supprimer dashboard.css, remplacer par Tailwind

## Étape 7: Migrer NotFoundPage

- [x] NotFoundPage.jsx — remplacer les inline styles par Tailwind

## Étape 8: Nettoyer les anciens fichiers CSS

- [x] Supprimer 13 fichiers .css des composants
- [x] Supprimer les classes globales (.container, .section, .eyebrow, .section-heading)
- [x] Ajouter @keyframes pulse-dot dans globals.css

## Étape 9: Tester

- [x] Build réussi (52 modules, 0 erreur)
- [x] CSS généré en sortie : 21.28 kB
