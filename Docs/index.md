# Index de la documentation — MON_CANDIDAT

> Mis à jour le 2026-12-08 · deep scan (workflow `bmad-document-project` v1.2.0)

## Aperçu du projet

- **Type :** monolith (1 partie)
- **Langage principal :** JavaScript vanilla (HTML5/CSS3)
- **Architecture :** landing multi‑pages + dashboard SPA hash (démos) ; production → stack auto‑hébergée Astro + Directus (voir proposition)
- **Circonscription (démos) :** Douala 5e · scrutin 7 février 2027

## Référence rapide

- **Stack :** vanilla JS ; Chart.js 4.4.1 + Leaflet 1.9.4 (CDN) ; localStorage
- **Entrées :** `landing_temp/page/landing.html`, `landing_temp/page/actualites.html`, `dashboard_temp/page/index.html`
- **Réseau :** landing → `POST ENDPOINT` (vide) vers n8n ; dashboard → 0 appel

## Documentation générée

- [Aperçu du projet](./project-overview.md)
- [Architecture — état du code](./architecture.md)
- [Proposition technologique (production)](./proposition-technologie.md)
- [Analyse de l'arbre source](./source-tree-analysis.md)
- [Inventaire des composants UI](./component-inventory.md)
- [Guide de développement](./development-guide.md)
- [Contrats d'API](./api-contracts.md)
- [Modèles de données](./data-models.md)

## Documentation existante

- [Architecture cible produit](./Architecture.md) — site + n8n + canaux + mobile
- [PRD](./prd.md) · [Brief / plan d'accompagnement](./PROJET-Brief.md) · [PROMPT](./PROMPT.md)
- [Proposition de projet numérique](./Proposition%20de%20projet%20numérique.md)
- [Agents](../agents.md) · [Hero (prompt)](./landing_temp/Prompts/hero.md) · [SCRIPT VRM](../SCRIPT%20VRM.md)

## Démarrage

1. Lire [project-overview.md](./project-overview.md) puis [PROJET-Brief.md](./PROJET-Brief.md).
2. Lancer la landing : `cd Docs/landing_temp/page && python3 -m http.server 8000`.
3. Lancer le dashboard : `cd Docs/dashboard_temp/page && python3 -m http.server 8001`.
4. Détails : [development-guide.md](./development-guide.md).

## Artefacts BMAD (planification)

- [Validation PRD](./prd-validation-report.md)
- [Architecture décisionnelle](../_bmad-output/planning-artifacts/architecture.md) — T-1 Astro+Directus auto-hébergés, T-2 VPS Docker, T-3 PostgreSQL
- [Epics & Stories](../_bmad-output/planning-artifacts/epics.md) — 7 epics, 34 stories
- [Rapport de readiness](../_bmad-output/planning-artifacts/implementation-readiness-report-2026-12-08.md)
- [Sprint status](../_bmad-output/implementation-artifacts/sprint-status.yaml)

## Points ouverts (production)

- T-1 plateforme → **retenue : Astro (statique) + Directus (CMS), auto-hébergés en Docker** ([proposition](./proposition-technologie.md))
- T-2 hébergement / localisation données (loi 2024/017) · T-3 base + back‑office
- Configurer `ENDPOINT` (n8n) et brancher la newsletter
