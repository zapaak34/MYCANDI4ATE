# Analyse de l'arbre source — MON_CANDIDAT

> Deep scan (2026-12-08) · racine : `/home/cocow/Desktop/PROJETS/MON_CANDIDAT`

```
MON_CANDIDAT/
├── Docs/                          # Connaissance projet (project_knowledge)
│   ├── Architecture.md            # Cible produit : site + n8n + canaux + mobile
│   ├── prd.md                     # PRD — législatives/municipales 2027
│   ├── PROJET-Brief.md            # Plan d'accompagnement numérique (source unique)
│   ├── PROMPT.md                  # Prompt initial
│   ├── Proposition de projet numérique.md
│   ├── artefacts/                 # PDF/JPEG de référence
│   │
│   ├── landing_temp/              # ★ PROTOTYPE landing (démo)
│   │   ├── landing_backup.zip · sectins.zip
│   │   ├── Prompts/candidat.md
│   │   └── page/
│   │       ├── landing.html       # 1776 l. [ENTRY] — 9 sections, 2 formulaires, 5 modales
│   │       ├── actualites.html    # 1060 l. [ENTRY] — autonome (CSS+JS inline, 10 articles)
│   │       ├── script.js          # 2535 l. — 9 IIFE : hero, i18n, carrousels, formulaires
│   │       ├── style.css          # ~139 Ko
│   │       └── images/            # hero/, Galerie/, deck-slide-5.webp, hero-slides.json
│   │
│   ├── dashboard_temp/            # ★ PROTOTYPE dashboard (démo)
│   │   ├── dashboard_backup.zip · sectins.zip · prmpt_l0g0.md
│   │   └── page/
│   │       ├── index.html         # 634 l. [ENTRY] — shell SPA, 6 vues, 6 formulaires
│   │       ├── app.js             # 3323 l. — DEMO + AppStore + shell/routeur + 6 modules
│   │       └── styles.css         # ~72 Ko
│   │
│   ├── api-contracts.md           # (généré) endpoints réels (deep)
│   ├── data-models.md             # (généré) localStorage + entités DEMO (deep)
│   ├── component-inventory.md     # (généré) sections/modales/modules (deep)
│   ├── architecture.md            # (généré) architecture du code (deep)
│   ├── development-guide.md       # (généré)
│   ├── project-overview.md        # (généré)
│   ├── proposition-technologie.md # (généré) reco stack production
│   ├── index.md                   # index maître
│   ├── project-scan-report.json   # état workflow
│   └── .archive/                  # états précédents
│
├── Images/                        # assets candidat (logos, galerie, bio, affiches, social)
├── actualites.md · agents.md · hero.md · SCRIPT VRM.md · opencode.json
├── _bmad/ · .impeccable/ · .gemini/   # outillage
```

## Points d'entrée

| Entrée | Rôle | Réseau au chargement |
|--------|------|----------------------|
| `landing_temp/page/landing.html` | Landing campagne FR/EN | CDN images locales ; formulaires → webhook n8n (non configuré) |
| `landing_temp/page/actualites.html` | Blog / actualités | `picsum.photos` (images) |
| `dashboard_temp/page/index.html` | Back-office SPA (démo) | Chart.js + Leaflet + tiles OSM |

## Dossiers critiques

- `Docs/landing_temp/page/` — code source landing
- `Docs/dashboard_temp/page/` — code source dashboard
- `Images/` — assets statiques partagés
- `Docs/*.md` — cadrage (PRD, architecture, brief)

## Points d'intégration

- landing → n8n : `fetch(ENDPOINT)` (`script.js:2450`, ENDPOINT vide)
- landing → WhatsApp : deep link `wa.me` (support)
- dashboard → backend : **aucun** (données DEMO + localStorage)
- CDN : Chart.js, Leaflet, OSM tiles, Picsum

## Remarques

- `sectins/` remplacés par `sectins.zip` (archives non analysées).
- Aucun `package.json`, build, test, lint ou CI.
