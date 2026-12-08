# Proposition technologique — production du site MON_CANDIDAT

> Révisée le 2026-12-08 · **sans WordPress** · **auto-hébergement intégral sur le VPS du client** (Docker prêt).
> **Périmètre :** l'application de *production*. Les prototypes `landing_temp/` et `dashboard_temp/` **restent des démos** (référence visuelle/fonctionnelle).

## 1. Décision (recommandation tranchée)

**Stack auto-hébergée en Docker : Astro (site statique) + Directus (CMS) + PostgreSQL + n8n + Matomo, derrière Caddy.**

| Brique | Technologie | Rôle |
|---|---|---|
| Site public | **Astro** (`output: static`, i18n fr/en) | Pages ultra-légères, SEO/OG (F8, NF1, NF7) |
| Admin/CMS | **Directus** (Studio no-code) | Édition (F1), rôles/policies (F10), i18n par collections de traduction, panneau Activité |
| Base | **PostgreSQL** (+ Redis) | Contenus, utilisateurs, contacts, preuves de consentement |
| Automatisation | **n8n** auto-hébergé | Formulaires, double opt-in, workflows réseaux sociaux (SM1–SM14) |
| Audience | **Matomo** auto-hébergé | Mesure respectueuse (NF8) |
| Reverse proxy | **Caddy** | TLS auto, routage sous-domaines, cache |

> Faits vérifiés via Context7 : Directus (policies/permissions, Docker Postgres+Redis, i18n par collections de traduction), Astro (i18n natif, sortie statique). **À valider :** suffisance du journal Activité pour F10, existence/configuration de la 2FA Directus, Pagefind.

## 2. Pourquoi ce choix (contraintes)

- **Auto-hébergement** : tout tourne sur le VPS du client → données localisées (NF4), pas de dépendance à un constructeur.
- **F1 (édition sans code)** : Studio Directus destiné à une équipe non technique.
- **F10 (rôles + journal)** : policies/roles Directus + panneau Activité (workflow `draft → review → published`).
- **F2 (bilingue)** : collections de traduction Directus + routage i18n Astro (FR racine, EN `/en/`).
- **F8/NF1 (léger)** : sortie statique servie par Caddy, sans runtime applicatif pour le public.
- **n8n** : formulaires → webhooks signés ; double opt-in et publication sociale automatisés avec validation humaine.
- **Délai (23/01/2027)** : socle Docker reproductible, contenu piloté par CMS, pas de développement d'une app custom complète.

## 3. Alternatives écartées

| Option | Écartée parce que |
|--------|-------------------|
| WordPress | **Exclu par le client.** |
| Payload (Node) | Viable mais admin/process Node plus lourd à opérer ; Directus offre un Studio no-code plus adapté. |
| Statique + CMS git (Decap) | Rôles/journal et édition « sans code » faibles. |
| Constructeur hébergé (Wix/Webflow) | Non auto-hébergé, verrou fournisseur, localisation des données. |
| App custom Next.js/Supabase | Coût/délai ; F1/F10 à reconstruire ; pertinent pour l'app mobile future, pas pour ce site. |

## 4. Impact sur les points non tranchés

- **T-1 (plateforme)** → Astro + Directus auto-hébergés (cette reco).
- **T-2 (hébergement)** → **VPS du client** (Docker) ; un seul sous-traitant (fournisseur VPS) → DPA ; sauvegardes externes quotidiennes.
- **T-3 (BDD + back-office)** → PostgreSQL unique (Directus) ; contacts/consentement en collection `subscribers` ; calendrier social dans n8n.
- **T-4 (e-mailing)** → SMTP authentifié (fournisseur ou auto-hébergé type listmonk) — à figer ; SPF/DKIM/DMARC (NF9).
- **T-5 (audience)** → Matomo auto-hébergé.

## 5. Ce qui reste à décider / vérifier

1. **Journal d'audit Directus** (`directus_activity`) suffisant pour F10 — à valider.
2. **2FA Directus** (NF2) — à valider/paramétrer.
3. **Mécanisme de rebuild** sécurisé (Directus Flow → webhook → build Astro) + repli cron/manuel.
4. **Prestataire e-mailing** et configuration SPF/DKIM/DMARC.
5. **Cibles perf/dispo/KPI** (A-3) et **avis juridique** loi 2024/017 (⚖️).
6. **Portage du design** des démos vers le thème Astro (référence, pas copie).

## 6. Portée des démos (inchangée)

Les prototypes restent la **référence de design/fonctionnel** ; ils ne sont pas la base de production. Limites connues : `ENDPOINT` non configuré, newsletter factice, backend absent, images `picsum`.
