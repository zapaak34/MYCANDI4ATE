# Architecture — MON_CANDIDAT (état du code)

> Deep scan (2026-12-08) · monolith, `project_type_id = web`.
> ⚠️ `Architecture.md` = cible produit/n8n (cadrage). Ce document = **architecture réelle du code**.

## 1. Résumé exécutif

Deux prototypes web statiques autonomes (landing de campagne + back-office démo) dans un même dépôt de contenu. Aucun backend, build, framework ni test. Les deux prototypes sont des **démos** ; la production visera une autre stack (`proposition-technologie.md`).

## 2. Stack

| Catégorie | Technologie | Version | Note |
|-----------|-------------|--------|------|
| Langage | JavaScript vanilla (ES6+) | — | scripts globaux, IIFE |
| Markup | HTML5 | — | `lang`, `data-theme`, ARIA |
| Styles | CSS3 | — | 2 feuilles (~211 Ko), variables CSS |
| Graphes | Chart.js (CDN) | 4.4.1 | line/doughnut/bar |
| Cartes | Leaflet + OSM (CDN) | 1.9.4 | polygones quartiers |
| Persistance | localStorage | — | démo + préférences UI |
| Backend | aucun | — | webhook n8n prévu |

## 3. Patterns d'architecture

### Landing (multi-pages + script monolithique)
- `landing.html` : 9 sections statiques, 79 nœuds `data-i18n`, slider hero, carrousels, 5 modales, 2 formulaires.
- `script.js` : 9 IIFE indépendantes (announce, hero, candidat, programme, agenda, actualite, gallery, participer, soutien) + footer. Chaque module gère son DOM, ses timers et son accessibilité (`prefers-reduced-motion`, focus trap).
- `actualites.html` : page autonome (CSS + JS inline), partage la clé `theme`.

### Dashboard (SPA routeur hash)
```
DEMO (données) → AppStore (localStorage) → shell (thème/nav/sidebar/recherche/routeur)
   → AppModules.{accueil|landing|liste|evenements|actions|profil}.show(sub)
```
- `ROUTES` (19 entrées) → `navigate()` affiche la `#view-*` correspondante et délègue au module.
- Initialisation paresseuse des modules (`__started`), rendu par module.
- Auth/2FA/PIN/mot de passe : **simulation** (aucun serveur).

## 4. Flux de données

```
[Participer landing] --fetch POST(ENDPOINT vide)--> [webhook n8n]  (non branché)
[Newsletter landing] --(local)--> message de succès factice
[Dashboard] --lecture/écriture--> localStorage["moncandidat:data:v1"]
[Dashboard vues] --Chart.js/Leaflet--> rendu graphique (données DEMO)
```

## 5. Conception API

Voir `api-contracts.md` : 1 POST sortant prévu + lien WhatsApp + GET images tiers ; 0 API consommée.

## 6. Composants

Voir `component-inventory.md` (sections, modales, formulaires, modules).

## 7. Arbre des sources

Voir `source-tree-analysis.md`.

## 8. Développement

Voir `development-guide.md` (sans build ni tests, serveur statique).

## 9. Déploiement

Aucun CI/CD/Docker/IaC. Cible production non tranchée (T-1) → voir `proposition-technologie.md`.

## 10. Tests

Aucun automatisé. Checklist manuelle dans `development-guide.md`.

## 11. Dette technique / risques

- Fichiers JS monolithiques (2535 + 3323 l.) ; forte complexité (`app.js` cc≈40).
- `ENDPOINT=''` : parcours « Participer » inerte en l'état.
- Newsletter factice (aucun envoi) — risque de faux sentiment d'inscription.
- Données DEMO gonflées en mémoire (`buildDb`) et images aléatoires (`picsum`) : non production.
- Sections en `sectins.zip` hors tree vivant.
- Sécurité : formulaires sans anti-spam/limitation côté client ; auth 100 % simulée.
