---
stepsCompleted: [1, 2, 3, 4, 5, 6, 7, 8]
inputDocuments:
  - Docs/prd.md
  - Docs/PROJET-Brief.md
  - Docs/Architecture.md
  - Docs/prd-validation-report.md
  - Docs/project-overview.md
  - Docs/architecture.md
  - Docs/data-models.md
  - Docs/api-contracts.md
workflowType: 'architecture'
project_name: 'MON_CANDIDAT'
user_name: 'Coco'
date: '2026-12-08'
lastStep: 8
status: 'complete'
completedAt: '2026-12-08'
mode: 'autonome (menus A/P/C = C)'
revision: 'T-1 revu : suppression WordPress, stack auto-hébergée Docker'
---

# Document de décision d'architecture — MON_CANDIDAT

> Décisions tranchées à partir du PRD et des contraintes de `Architecture.md`, **sans WordPress**, sur un **VPS Docker auto-hébergé**. Les affirmations techniques ont été vérifiées via Context7 (Directus, Astro) ; les points non vérifiés sont marqués « à valider ».

## 1. Analyse du contexte projet

### 1.1 Exigences fonctionnelles (périmètre retenu)

| Groupe | Exigences | Implications |
|---|---|---|
| Site public éditable | F1, F2, F5, F6, F7, F8, F9 | Site généré en statique + CMS headless pour l'édition, i18n FR/EN |
| Collecte consentie | F3, F4 | Formulaires → webhook n8n, double opt-in, stockage des preuves de consentement |
| Back-office | F10 | Rôles admin/éditeur/relecteur + journal d'activité (CMS) |
| Réseaux sociaux | SM1–SM14 | n8n auto-hébergé + validation humaine |
| App mobile | M1–M8 | **Maquettes seulement** |

### 1.2 Exigences non fonctionnelles

NF1 (léger/mobile), NF2 (HTTPS, 2FA, sauvegardes, anti-spam), NF3 (supervision/pic), NF4 (hébergement + loi 2024/017), NF5 (minimisation/registre), NF6 (accessibilité), NF7 (SEO/OG), NF8 (audience respectueuse), NF9 (SPF/DKIM/DMARC).

### 1.3 Échelle et complexité

- Domaine : web (site statique + CMS headless + automatisation).
- Complexité : moyenne ; données personnelles sensibles (opinions politiques) → conformité forte.
- Composants : générateur de site, CMS, PostgreSQL, n8n, Matomo, reverse proxy, e-mailing.

### 1.4 Contraintes structurantes

**Auto-hébergement intégral sur le VPS du client (Docker prêt)** · **pas de WordPress** · délai site FR/EN avant le **23/01/2027** · compétence intermédiaire · bilingue · rôles/journal · loi 2024/017 · n8n.

`A-9` : modules dashboard sensibles (participants/donateurs) **exclus**. `agents.md` (Supabase local) : indice d'écosystème JS, cohérent avec la stack retenue, mais **non repris tel quel** (pas de Supabase imposé).

## 2. Socle (starter) retenu

**Stack auto-hébergée, entièrement sur le VPS, via Docker Compose :**

| Brique | Technologie | Rôle | Statut doc |
|---|---|---|---|
| Site public | **Astro** (`output: static`, i18n fr/en natif) | Pages générées statiques, ultra-légères (F8/NF1) | ✅ vérifié Context7 |
| Admin/CMS | **Directus** (Studio no-code) | Édition (F1), rôles/policies (F10), i18n par collections de traduction, journal Activité | ✅ vérifié (à valider : détail journal) |
| Base | **PostgreSQL** (+ Redis pour cache Directus) | Contenus, utilisateurs, contacts, preuves de consentement | ✅ vérifié (compose officiel) |
| Automatisation | **n8n** auto-hébergé | Formulaires, double opt-in, workflows SM1–SM14 | ✅ |
| Audience | **Matomo** auto-hébergé | Mesure respectueuse (NF8) | ✅ |
| Reverse proxy | **Caddy** (TLS auto) | HTTPS, routage par sous-domaine, cache | ✅ |
| Recherche | **Pagefind** (intégration Astro) | Recherche statique (F7) | à valider |

**Design** : le thème Astro reprend la palette/typographie des démos (`Docs/landing_temp`, `Docs/dashboard_temp`) comme référence visuelle.

## 3. Décisions d'architecture

### 3.1 Décisions critiques

#### D-T1 — Plateforme : **Astro (statique) + Directus (CMS auto-hébergé)** ✅
- **Rationnel :** Astro fournit des pages statiques très légères (F8/NF1) ; Directus offre une interface d'édition **sans code** (F1), des **rôles/policies** (F10) et l'i18n par traductions (F2) ; l'ensemble est **auto-hébergé** (exigence client), sans WordPress.
- **Écartées (1 ligne) :**
  - *WordPress* — exclu par le client.
  - *Payload* — viable mais process Node + admin plus lourd à opérer ; Directus retenu pour son Studio no-code et ses policies.
  - *Statique + CMS git (Decap)* — F10/journal faibles, édition moins « sans code ».
  - *Constructeur hébergé* — non auto-hébergé, verrou fournisseur.

#### D-T2 — Hébergement : **VPS du client + Docker Compose + Caddy** ✅
- Tout tourne sur le VPS (Postgres, Directus, n8n, Matomo, site). Données **localisées** sur l'infrastructure choisie (NF4).
- Le fournisseur du VPS reste un sous-traitant → **DPA** à établir ; sauvegardes externes quotidiennes.
- TLS automatique (Caddy/Let's Encrypt), pare-feu + limitation de débit + fail2ban (NF2).

#### D-T3 — Données / back-office : **PostgreSQL unique (Directus)** ✅
- Contenus : collections Directus + collections de traduction ; contacts : collection `subscribers` (email, prénom, circonscription, `consent_at`, `consent_text`, `consent_ip`, `status`, `confirm_token`).
- Journal : **panneau Activité de Directus** (`directus_activity`) — à valider comme journal d'audit suffisant.
- Calendrier éditorial + publications sociales : n8n (PostgreSQL dédié ou même instance, schéma séparé).

#### D-T4 — E-mailing : **SMTP authentifié (SPF/DKIM/DMARC)** ✅
- Envoi des confirmations/accusés via n8n et un fournisseur SMTP **ou** un service auto-hébergé (ex. listmonk) — **à figer**. Si souveraineté stricte → auto-hébergé.

#### D-T5 — Audience : **Matomo auto-hébergé** ✅ (NF8).

#### D-T6 — Publication du site : **rebuild statique déclenché par Directus** ✅
- Directus Flow « contenu modifié » → webhook interne → rebuild Astro (`npm run build`) → bascule du `dist`.
- **Repli :** rebuild planifié (cron nocturne) + déclenchement manuel. Point d'intégration à implémenter (story dédiée).

### 3.2 Alternatives évaluées

| Alternative | Verdict | Raison |
|---|---|---|
| Astro + Directus (retenu) | ✅ | Auto-hébergé, F1/F10 natifs, statique léger |
| Astro + Payload | ❌ | Plus lourd à opérer, pas de gain décisif |
| Statique + Decap | ❌ | Rôles/journal faibles |
| WordPress | ❌ | Exclu par le client |
| Constructeur hébergé | ❌ | Non auto-hébergé |

### 3.3 Points « à valider » (non vérifiés)

- Directus : niveau de détail du **journal d'audit** (`directus_activity`) pour F10.
- Directus : **2FA** (TFA) pour administrateurs (NF2).
- Pagefind + Astro (version et intégration).
- Rebuild webhook (mécanisme et sécurité du secret).

## 4. Patterns d'implémentation et règles de cohérence

### 4.1 Nommage
- **Astro/TS :** composants `PascalCase`, fichiers `kebab-case`, variables `camelCase`.
- **Collections Directus :** `snake_case` pluriel (`articles`, `programmes`, `events`, `medias`, `subscribers`), traductions `_translations`, clé `languages_code`.
- **Champs méta :** `snake_case` (`published_at`, `consent_at`, `status`).
- **URL :** FR à la racine, EN sous `/en/` ; slugs `kebab-case` par langue.
- **Workflows n8n :** `A_publication`, `B_collecte`, `C_newsletter`, `D_veille`, `E_reporting`.

### 4.2 Structure
- `site/` (Astro) séparé de `directus/` (config/snapshots) et `n8n/` (workflows JSON).
- Pas de logique métier dans les composants Astro : accès Directus via `src/lib/directus.ts`.
- Schéma Directus versionné par **snapshot** (export/import).

### 4.3 Formats
- Dates ISO 8601 UTC ; affichage localisé FR/EN.
- Webhooks : JSON `snake_case`, horodatage UTC ISO, **HMAC** (secret partagé) + `submission_id` (idempotence).
- Réponse webhook : `{ ok: bool, id: string, error?: string }`.
- Statuts de contenu : `draft` → `review` → `published` (workflow éditorial).

### 4.4 Communication
- Formulaires Astro → **n8n webhook signé** ; n8n écrit dans Directus (collection `subscribers`) via API.
- Directus → rebuild site (webhook interne signé).
- n8n ne publie jamais sans validation humaine (SM2) ; chaque publication journalisée (SM8).

### 4.5 Processus
- Validation serveur (n8n + Directus) : jamais uniquement côté client.
- Auth : 2FA admin (à valider Directus), moindre privilège via policies.
- Erreurs : message générique + log ; pas de détail technique exposé.
- I18n : chaînes UI via Astro i18n ; contenus via collections de traduction Directus.

## 5. Structure du projet et frontières

```
moncandidat/
├── docker-compose.yml          # caddy, postgres, redis, directus, n8n, matomo, web, deploy-webhook
├── .env.example
├── Caddyfile                   # TLS auto + routage sous-domaines
├── site/                       # Astro (statique, i18n fr/en)
│   ├── astro.config.mjs
│   ├── package.json
│   ├── src/
│   │   ├── i18n/{ui.ts,utils.ts}
│   │   ├── lib/directus.ts
│   │   ├── layouts/ components/ styles/ pages/
│   │   └── content/            # (optionnel) content collections
│   └── public/
├── directus/
│   ├── snapshots/schema.yaml   # export du schéma
│   └── extensions/             # hooks éventuels
├── n8n/
│   ├── workflows/A_publication.json … E_reporting.json
│   └── README.md
├── matomo/                     # volume + config
├── scripts/
│   ├── backup.sh               # pg_dump + uploads → stockage externe
│   ├── restore-test.sh
│   └── deploy-webhook/         # petit service de rebuild Astro
└── docs/
    ├── runbook.md              # backup/restore, incidents, arrêt d'urgence
    └── registre-traitements.md # NF5
```

### 5.1 Correspondance exigences → composants

| Exigence | Composant |
|---|---|
| F1, F2 | Directus Studio + collections de traduction + Astro i18n |
| F3, F4, SM4 | Formulaires Astro → n8n (C_newsletter) → collection `subscribers` |
| F5, F6, F7, F9 | Composants Astro + Pagefind + collection `events` |
| F8, NF1 | Astro statique + Caddy cache + images WebP |
| F10 | Rôles/policies Directus + panneau Activité |
| SM1–SM14 | `n8n/workflows/*` + validation humaine |
| NF2 | 2FA Directus (à valider) + fail2ban + sauvegardes |
| NF4, NF5 | VPS auto-hébergé + DPA fournisseur + registre |
| NF7 | Astro SEO + balises Open Graph |
| NF8 | Matomo auto-hébergé |

### 5.2 Frontières
- **Site ↔ CMS :** lecture API Directus au build (lecture seule publique filtrée).
- **Formulaires ↔ n8n :** webhooks signés ; n8n écrit dans Directus via API à privilèges limités.
- **Données sensibles :** hors site public ; accès admin uniquement (policies).

## 6. Validation de l'architecture

### 6.1 Cohérence ✅
Stack JS/PHP-free homogène (Astro + Directus + Postgres + n8n), auto-hébergée, TLS via Caddy.

### 6.2 Couverture des exigences ⚠️
F1–F10, SM1–SM14, NF1–NF9 couverts par composants. **Gaps = paramètres/points à valider**, pas des exigences manquantes.

### 6.3 Gaps / risques

| # | Gap | Type | Traitement |
|---|---|---|---|
| G1 | Journal d'audit Directus suffisant pour F10 ? | Important | Valider en story 4.1 |
| G2 | 2FA Directus (NF2) | Important | Valider en story 4.2 |
| G3 | Mécanisme de rebuild sécurisé (D-T6) | Important | Story dédiée |
| G4 | Prestataire e-mailing + SPF/DKIM/DMARC | Important | Trancher avant prod |
| G5 | Avis juridique loi 2024/017 ⚖️ | Critique (légal) | Juriste |
| G6 | Cibles perf/dispo/KPI (A-3) | Important | Fixer avant prod |
| G7 | App mobile = maquettes | Périmètre | Figma ultérieur |

### 6.4 Préparation à l'implémentation
Décisions versionnées, patterns et structure définis ; implémentation possible après validation G1–G4.

## 7. Synthèse (TL;DR)

1. **Site = Astro statique** (FR racine, EN sous `/en/`), design repris des démos.
2. **Admin = Directus auto-hébergé** (Studio no-code, rôles/policies, i18n, journal Activité).
3. **Base = PostgreSQL** unique (+ Redis cache), contacts/consentement en collection `subscribers`.
4. **Automatisation = n8n auto-hébergé** (formulaires, double opt-in, SM1–SM14).
5. **Tout sur le VPS Docker du client** + Caddy (TLS), sauvegardes externes, fail2ban, Matomo.
6. **Publication** par rebuild statique déclenché par Directus (repli cron/manuel).
7. **Aucun WordPress, aucun constructeur hébergé.**

*Document prêt pour `bmad-create-epics-and-stories` (révision).*
