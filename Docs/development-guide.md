# Guide de développement — MON_CANDIDAT

> Deep scan (2026-12-08)

## Prérequis

- Aucun runtime : HTML/CSS/JS vanilla exécuté par le navigateur.
- Serveur statique local recommandé (évite les restrictions `file://` sur `fetch`/modules) :
  - `python3 -m http.server 8000`
- Connexion internet pour les CDN (Chart.js, Leaflet, tiles OSM, Picsum).

## Démarrage local

```bash
# Landing + actualités
cd Docs/landing_temp/page && python3 -m http.server 8000
#   http://localhost:8000/landing.html
#   http://localhost:8000/actualites.html

# Dashboard
cd Docs/dashboard_temp/page && python3 -m http.server 8001
#   http://localhost:8001/index.html
```

## Structure et conventions

| Prototype | HTML | JS | CSS |
|-----------|------|----|-----|
| Landing | `landing.html`, `actualites.html` | `script.js` (9 IIFE) | `style.css` |
| Dashboard | `index.html` | `app.js` (6 modules) | `styles.css` |

- **Thème** : `data-theme="light|dark"` sur `<html>` ; clés `theme` (landing/actualités) et `adm-theme` (dashboard).
- **Langue** (landing) : dictionnaires `fr`/`en` dans `script.js`, attributs `data-i18n`, clé `lang`.
- **Dashboard** : `DEMO` = données uniques ; `AppStore` persiste dans `localStorage["moncandidat:data:v1"]` ; routeur hash `ROUTES` (`app.js:661`) → `AppModules.<mod>.show(sub)`.
- **Aucune dépendance npm** : styles et scripts globaux, pas de bundler.

## Commandes

| Action | Commande |
|--------|----------|
| Build | **aucune** |
| Test | **aucun** (pas de framework) |
| Lint | **aucun** (ESLint/Prettier non déclarés) |
| Lancer | serveur statique (ci-dessus) |

## Tâches courantes

1. **Modifier la landing** → éditer sections de `landing.html` + `style.css` ; textes traduisibles via `data-i18n` (mettre à jour `translations` dans `script.js`).
2. **Ajouter un article** (blog autonome) → tableau `ARTICLES` inline de `actualites.html`.
3. **Ajouter un article au carrousel landing** → tableau `TITRES`/`METAS`/`LOREM` (`script.js:1092`).
4. **Configurer les formulaires** → renseigner `ENDPOINT` (`script.js:2091`) + brancher la newsletter (aujourd'hui locale).
5. **Ajouter une vue dashboard** → entrée dans `ROUTES`, un `#view-*` dans `index.html`, un module `AppModules.<nom>`.
6. **Personnaliser les coordonnées de soutien** → `SUPPORT_CONFIG` (`script.js:1974`).
7. **Réinitialiser les données démo** → supprimer `localStorage["moncandidat:data:v1"]` (ou incrémenter `KEY` dans `AppStore`).

## Déploiement

- Aucune CI/CD, Docker ou IaC dans le dépôt.
- Les prototypes sont des **démos** : la mise en production passe par une stack dédiée → voir `proposition-technologie.md`.
- Sauvegardes manuelles : `landing_backup.zip`, `dashboard_backup.zip`, `sectins.zip`.

## Tests

Aucun test automatisé. Vérifications manuelles minimales après modification :
- landing : slider, bascule thème + langue, formulaires (validation + toast), modales au clavier (Échap/Tab) ;
- actualités : filtre/grille + modale de lecture ;
- dashboard : navigation des 19 routes, ajout/édition participants, persistance après rechargement, charts + carte.

## Risques connus

- `script.js` (2535 l.) et `app.js` (3323 l.) sont monolithiques ; complexité élevée dans `app.js` (fonctions `renderBoard` cc≈20, une fonction anonyme cc≈40).
- Données DEMO générées en mémoire (`buildDb` gonfle les volumes) : ne pas confondre avec de vraies données.
- `picsum.photos` (images aléatoires) ne doit pas rester en production.
