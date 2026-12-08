# Aperçu du projet — MON_CANDIDAT

> Deep scan (2026-12-08)

## Nom et purpose

**MON_CANDIDAT** — dossier numérique d'une campagne électorale au Cameroun (législatives + municipales du **7 février 2027**, circonscription Douala 5e dans les démos). Le dépôt contient :

- le **cadrage** (`prd.md`, `PROJET-Brief.md`, `Architecture.md`),
- les **assets** du candidat (`Images/`),
- **deux prototypes web statiques** (démos) : landing de campagne FR/EN et back‑office démo.

## Résumé exécutif

- Landing riche (slider, carrousels, blog, formulaires, i18n FR/EN, thème clair/sombre) en JS vanilla.
- Dashboard démo : SPA à routeur hash (19 routes, 6 modules), données DEMO, Chart.js, Leaflet, persistance localStorage, auth simulée.
- Zéro backend, build, test, CI. Un webhook n8n est prévu (`ENDPOINT` vide) mais non branché ; newsletter factice.
- **Les deux prototypes sont des démos** ; la production visera une **stack auto-hébergée Astro + Directus (Docker)** (voir `proposition-technologie.md`).

## Stack

| Catégorie | Technologie |
|-----------|-------------|
| Frontend | HTML5 / CSS3 / JavaScript vanilla |
| CDN | Chart.js 4.4.1, Leaflet 1.9.4 (OSM), Picsum (images blog) |
| Données (démo) | localStorage (`moncandidat:data:v1`, `theme`, `lang`, `adm-theme`, `adm-sb`) |
| Automatisation cible | n8n (webhook formulaires) — non branché |
| Backend / BDD | aucun dans le dépôt |

## Type d'architecture

Monolith statique — landing multi‑pages + dashboard SPA hash, deux prototypes indépendants.

## Structure

`monolith`, 1 partie. Détails : [source-tree-analysis.md](./source-tree-analysis.md).

## Documentation

- [Architecture (code)](./architecture.md) · [Architecture cible (produit)](./Architecture.md)
- [Proposition technologique production](./proposition-technologie.md)
- [API](./api-contracts.md) · [Données](./data-models.md) · [Composants](./component-inventory.md)
- [Guide de développement](./development-guide.md) · [Index](./index.md)
- Cadrage : [PRD](./prd.md) · [Brief](./PROJET-Brief.md)
