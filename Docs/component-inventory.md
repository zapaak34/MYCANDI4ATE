# Inventaire des composants UI — MON_CANDIDAT

> Deep scan (2026-12-08) · inventaire par section/modal/module, sans framework UI (aucun Bootstrap/Tailwind).

## Landing — `landing_temp/page/`

### Structure de page (`landing.html`, 1776 l.)
| Section | Rôle |
|---------|------|
| `.announcement-bar` | bandeau d'annonces rotatif (minuteur `animationend`) |
| `header.site-header` / `.topbar` | nav principale, sous-menus, menu mobile, bascule thème + langue |
| `#accueil` (`.hero`) | slider 4 textes / 5 visuels, fond synchronisé, autoplay 5 s |
| `.candidate` / `#carousel` | carrousel candidat : bio, suppléants, équipe (fenêtre glissante) |
| `.programme` | onglets auto-rotatifs (5 s) avec pause survol/focus |
| `.actu` | carrousel actualités (cards, boucle, modale de lecture) |
| `.avis` | témoignages (posts) |
| `.gallery` | galerie |
| `footer.site-footer` | newsletter + liens |

### Formulaires
| Id | Rôle | Réseau |
|----|------|--------|
| `#participerForm` | questionnaire campagne + identité (modale) | 1 `fetch` POST (ENDPOINT vide) |
| `#newsletter-form` | abonnement e-mail | **aucun** (local) |

### Modales (`<dialog>` ou `role=dialog`)
| Id | Rôle |
|----|------|
| `#intro-dialog` | mot de bienvenue (marquee + lecture) |
| `#bio-dialog` | biographie |
| `#support-modal` (`#support-open`) | moyens de soutien + lien WhatsApp |
| `#participer-modal` | « Vos informations » (identité) |
| `#actu-modal` | lecture d'article |

### Modules JS (`script.js`, 9 IIFE)
`announce`, `hero`, `candidat` (carrousel + intro + bio), `programme`, `agenda`, `actualite`, `(gallery carousel)`, `participer`, `soutien`, `footer`.
- i18n : dictionnaires `fr`/`en` (~79 attributs `data-i18n`), clé `lang`.
- Thème : `data-theme`, clé `theme`, meta `theme-color`.

### `actualites.html` (autonome)
Inline CSS + JS ; 10 articles (`cat`, `date`, `dateISO`, `author`, `avatar`, `title`, `excerpt`, `image`, `alt`, `body[]`), article « featured » + grille, modale de lecture, bascule thème partagée (`theme`).

## Dashboard — `dashboard_temp/page/`

### Coquille (`index.html`, 634 l.)
| Composant | Détail |
|-----------|--------|
| Routeur hash | 19 routes (`#/accueil/dashboard`, `#/participants/…`, `#/landing/…`, `#/evenements/…`, `#/actions/…`, `#/profil`) |
| Navbar | thème, notifications, menu avatar, déconnexion (simulée) |
| Sidebar | groupes dépliables, état `adm-sb` (desktop + mobile) |
| Recherche | `#search-form` → vue participants |

### Vues (`#view-*`)
`accueil` (dashboard + circonscription), `landing`, `liste`, `events`, `actions`, `profil`.

### Formulaires
| Id | Rôle |
|----|------|
| `#search-form` | recherche participants |
| `#recordForm` | ajout/édition participants/donateurs/archives (modale `#listeModalScrim`, champs générés par `FIELDS`) |
| `#itemForm` | ajout événement/agenda |
| `#taskForm` | tâche terrain (matrice Eisenhower) |
| `#pwdForm` | changement de mot de passe (force calculée, **démo**) |
| `#pinForm` | code PIN 4-6 chiffres (**démo**) |

### Visualisations
- `#lineChart`, `#pieChart`, `#barChart` (Chart.js) — 3 catégories (web/social/stats) via `segCat`.
- `#map` (Leaflet) — polygones quartiers, marqueurs événements/agenda, liste `#qlist` cliquable.

### Modules JS (`app.js`, 6)
`AppModules.accueil | landing | liste | evenements | actions | profil` ; persistance `AppStore` (`moncandidat:data:v1`).

## Design system

Aucun framework. Styles custom : `landing style.css` (~139 Ko) et `dashboard styles.css` (~72 Ko) avec variables CSS (`--brand-*`, `--bg`, `--accent`…). Thème clair/sombre via `data-theme`. Iconographie SVG inline. Accessibilité : `role`, `aria-*`, focus trap dans les modales, `prefers-reduced-motion`.

## Réutilisable vs spécifique

- **Spécifique campagne** : contenus landing, données DEMO, templates d'affiches (`Images/`).
- **Réutilisable (patterns)** : routeur hash, persistance localStorage, modales accessibles, thème — à factoriser seulement lors du passage en production (cf. `proposition-technologie.md`).
