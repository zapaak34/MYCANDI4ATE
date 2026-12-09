# 🤖 agents.md — MYCANDIDATE

Ce fichier est destiné aux agents de développement (LLM). Il est autosuffisant : tu n'as pas accès à la conversation qui l'a produit. Lis-le en entier avant de toucher au projet.

---

## 1. Règle absolue de périmètre

- Tu travailles **exclusivement** dans `/home/cocow/Desktop/PROJETS/MON_CANDIDAT`.
- **Interdiction** de lire, explorer ou modifier tout fichier ou dossier en dehors de ce répertoire sans autorisation.
- Pour la configuration du profil Hermes, utilise les outils natifs (le MCP `filesystem` ne peut pas sortir de la racine du projet, c'est voulu).

## 2. Langue et communication

- Réponds **toujours en français**, quelle que soit la langue du code, des erreurs ou de la documentation.
- Conserve l'anglais uniquement pour les noms de variables, logs, messages système et code.
- En cas d'ambiguïté : **stoppe**, nomme précisément ce qui est flou, pose une question ciblée. Ne devine jamais silencieusement.
- N'invente rien. Toute information absente des documents de référence se marque **« À compléter »** et ne se comble pas.

## 2bis. Économie de tokens (non négociable)

- Défaut : skill `ponytail` niveau `full` sur toute tâche code/review/refactor ; `lite` si choix utilisateur, `ultra` si demande floue/surcharge.
- Outils : `lean-ctx` uniquement (`ctx_compose` d’abord pour comprendre, puis `ctx_tree/ctx_glob/ctx_search/ctx_read/ctx_shell`) ; jamais d’équivalents natifs. `ctx_read` en `map/signatures` avant `full` ; appels indépendants en parallèle.
- Pas de lecture fichier entière pour exploration ; pas de narration/paraphrase/écho d’output outil. Réponse courte, utile, en français.
- Recherche large/codebase : `task` (explore). Après édition : vérification ciblée (`ctx_shell` test/build/lint pertinent) avant de conclure.

## 3. Le projet

**MYCANDIDATE** : dispositif numérique d'accompagnement d'un candidat ou d'un parti pour les **élections législatives et municipales du dimanche 7 février 2027 au Cameroun**.

- Campagne officielle : **23 janvier au 6 février 2027** (minuit). Scrutin : 7 février 2027.
- Enjeu national : 180 sièges de députés (360 avec les suppléants) et 10 626 postes de conseillers municipaux.
- Le public en ligne est limité : 14,3 M d'internautes, 6,10 M d'identités actives sur les réseaux sociaux (19,8 %), 6 844 400 utilisateurs Facebook. La majorité des électeurs n'est pas sur les réseaux sociaux, d'où la nécessité de canaux de repli (SMS, radio, relais physiques).
- Pays officiellement bilingue : **le produit est en français et en anglais**.

**Les trois blocs du produit**
1. **Site web** informatif, léger, bilingue, avec **newsletter** et **formulaire de contact/adhésion** (consentement obligatoire).
2. **Automatisation des réseaux sociaux avec n8n** : planification, publication, collecte, reporting, **avec validation humaine de chaque contenu politique**.
3. **Prototype d'application mobile** « Ma Circonscription » (nom provisoire) : maquettes d'interface, **pas** une application fonctionnelle.

Une proposition commerciale (offre par packs) et une méthodologie de prospection existent au projet. Elles sont **hors périmètre développement**.

## 4. Documents de référence (à lire avant de coder)

| Document | Emplacement | Usage |
|---|---|---|
| PRD | `Docs/prd.md` | Exigences (F1–F10, NF1–NF9, SM1–SM14, M1–M8, C1–C9, A1–A4) |
| Architecture | `Docs/Architecture.md` | Composants, flux, intégrations, points non tranchés |
| Epics & Stories | `Docs/epics.md` (si présent) | Découpage |
| UX Design | `Docs/ux-design-specification.md` (si présent) | Design system, composants, tokens |
| Contexte projet | `Docs/project-context.md` (si présent) | Règles détaillées pour agents |
| Design specs | `Docs/superpowers/specs/` (à créer si absent) | Un design par feature |
| Plans | `Docs/superpowers/plans/` (à créer si absent) | Plans d'implémentation |
| Suivi SDD | `.superpowers/sdd/` | Tâches, rapports, reviews, progression |

Les identifiants du PRD (F3, SM7…) servent de référence dans specs, plans, commits et tests. **Le PRD fait foi.** Ne construis rien qui n'y figure pas.

## 5. Exigences qui ne se négocient pas

- **Consentement** : case non pré-cochée, preuve (date + texte) enregistrée, double confirmation e-mail pour la newsletter, lien de désinscription dans chaque envoi.
- **Minimisation** : aucun champ hors des champs minimaux définis (formulaire : nom, e-mail ou téléphone, commune, message, consentement).
- **Loi n° 2024/017** (en vigueur depuis le 23 juin 2026) : consentement préalable, opinions politiques = donnée sensible, droit d'opposition, transferts hors du pays encadrés. Ne crée **aucune** liste ou classification de personnes par appartenance politique.
- **Comptes officiels uniquement** : jamais de faux comptes, bots, commentaires achetés, deepfakes non autorisés/étiquetés, ni de messages de masse sans consentement.
- **Humain dans la boucle** : aucune publication politique sans validation ; aucun contenu IA sans relecture ; étiquetage IA quand la plateforme l'exige (TikTok).
- **Ne jamais publier de résultats** avant les instances officielles.
- **Interrupteur d'arrêt** par client et **journal** de chaque publication.
- Comptes de plateformes au nom du parti/candidat, jamais du prestataire. **Données et comptes étanches entre clients.**
- Ne copie ni le drapeau ni les symboles d'État. Palette sobre (2 couleurs + 1 neutre) ou charte officielle du parti.
- La source ne fournit **aucun** tarif, coût, délai ni cible chiffrée non indiqués : ne les invente pas.

## 6. Architecture à suivre

Lis `Docs/Architecture.md`. En bref :
- Site (pages F1–F10) + back-office (rôles administrateur / éditeur / relecteur + journal) + base de contacts (tables `contacts`, `messages`, `inscriptions_newsletter`, `evenements`, `contenus`).
- Formulaires du site → **webhook n8n (workflow C)** → enregistrement avec preuve de consentement → e-mail de confirmation → ajout à la liste après confirmation.
- n8n : A publication planifiée (déclencheur toutes les 15 min), B collecte, C newsletter/formulaire, D veille, E reporting hebdo. Calendrier éditorial source des contenus (statuts « À valider » → « Validé » → « Publié »).
- Intégrations : API Graph Meta, WhatsApp Business Cloud (WhatsApp Trigger), TikTok Content Posting (client non audité = publication privée uniquement, 5 utilisateurs/24 h → brouillon + publication manuelle sinon), YouTube Data API, bot Telegram.
- Performance mobile-first (WebP, cache, pas de vidéo en autoplay), SEO avec Open Graph, e-mail avec SPF/DKIM/DMARC, HTTPS, 2FA admin, sauvegardes quotidiennes externes **testées**.

**Points NON tranchés** (ne décide pas seul ; pose la question) : plateforme du site (WordPress / statique + CMS léger / constructeur hébergé), hébergement (Cameroun ou étranger), n8n Cloud ou auto-hébergé, fournisseurs d'e-mailing et d'audience, stockage du calendrier éditorial, PWA ou native, durée de conservation, cibles de performance et disponibilité.

**Base de données locale** : MYCANDIDATE est en **Supabase local**. Pas de MCP : utilise le CLI `supabase`, `psql` sur le port `55322`, ou le Studio sur `55323`.

⚠️ La relation entre Supabase local, le choix de plateforme du site et la chaîne `npm` (voir §8) n'est pas formalisée dans les documents. Ne fais pas d'hypothèse : demande.

## 7. Maquettes de référence (inspiration, pas des sources de vérité)

Deux pages de démonstration documentées existent : une **landing de campagne** (`Docs/landing_temp/page/`) et un **dashboard de campagne** Douala 5e (`Docs/dashboard_temp/page/`), décrits dans `LANDING_PAGE.md` et `DASHBOARD_PAGE.md`. Elles illustrent des conventions utiles :

- **HTML/CSS/JS natifs**, sans build ni framework, **données de démonstration** isolées en tête de script.
- **Thème sombre par défaut** + thème clair via variables CSS (`data-theme`), script anti-flash dans le `<head>`, préférence en `localStorage` ; **aucune couleur codée en dur dans les composants**.
- Identité verte (`#30B155`, `#79CE67`, `#C2DD6C`, `#FFE3B3`) ; tokens complets dans ces fichiers et dans `Docs/ux-design-specification.md` (si présent).
- Accessibilité : skip-link, `aria-*`, focus visible, navigation clavier, `prefers-reduced-motion`.
- i18n FR/EN par attributs `data-i18n*` ; échappement HTML systématique des données injectées ; validations de formulaire explicites ; toasts pour les retours.

**Précautions**
- Elles contiennent du **contenu de démonstration à ne pas reporter** en production : barre d'annonces e-commerce (livraison offerte, code promo), photos picsum, Lorem ipsum, noms de personnes fictifs.
- Le dashboard contient des modules **non spécifiés dans le PRD** (participants, donateurs, actions terrain, carte) et suit des données **sensibles** (« encartés », carte électorale). **Ne les reproduis pas** sans décision explicite et validation ⚖️.
- Le PRD demande 2 couleurs + 1 neutre ; ces maquettes en utilisent 4 : arbitrage requis avant de les réutiliser.

## 8. Framework Superpowers — workflow SDD

Tout développement suit le **Superpowers-Driven Development** :

```
1. Design Spec    → Docs/superpowers/specs/<feature>-design.md
2. Plan           → Docs/superpowers/plans/<feature>-plan.md
3. Tasks          → .superpowers/sdd/task-N-brief.md
4. Implémentation → code, un commit par tâche
5. Review         → .superpowers/sdd/task-N-report.md + .superpowers/sdd/review-*.diff
6. Progress       → .superpowers/sdd/progress.md
```

**Règles**
1. Toute feature commence par un **Design Spec validé avant la moindre ligne de code**.
2. Toute implémentation suit un **Plan** (tâches + checklist).
3. **Un commit = une tâche.**
4. Chaque tâche produit un rapport `.superpowers/sdd/task-N-report.md`.
5. Review systématique : diffs comparés et documentés dans `.superpowers/sdd/`.
6. Progression dans `.superpowers/sdd/progress.md` (SHA du commit de base, statut par tâche).

**Format des commits** (unique)
- `sdd(<scope>): task-N — <sujet>` (implémentation)
- `sdd(<scope>): spec|plan — <sujet>` (design/plan)
- Inclure l’ID PRD concerné quand pertinent (ex. `F3`, `SM7`).

## 8bis. Routage skills (obligatoire)

- Code/bug/refactor : `ponytail` + `lean-ctx` ; bug -> `systematic-debugging` ; feature -> `brainstorming` puis `writing-plans` puis SDD/TDD selon besoin ; avant “fini” -> `verification-before-completion`.
- UI/design :
  - Nouveau site/page/composant ou redesign nommé -> `hallmark` (brief/tokens/floor ; pas de slop générique).
  - Audit/polish/adapt/animate/critique d’UI existante -> `impeccable` (commande adaptée : `audit`, `polish`, `adapt`, `animate`, etc.).
  - Réutiliser tokens existants (`Docs/*_temp`, `Docs/ux-design-specification.md`) ; pas de couleurs hardcodées.
- Docs/lib/API/framework (Supabase, n8n, Meta/TikTok/YouTube/Telegram APIs, Tailwind, etc.) : `context7` AVANT code/config/fait technique (`resolve-library-id` puis `query-docs`, max 3 appels/question). Si indispo/quota, le dire explicitement.
- Skills annexes : `ponytail-review` (revue diff), `requesting-code-review` (avant merge), `dispatching-parallel-agents` (tâches indépendantes), `writing-skills` (modif skills).

## 8ter. Git (commits obligatoires, push interdit)

- Avant toute modification majeure : `git status` propre + `git pull` fait.
- Après toute modification majeure : **commit** au format §8.
- L'agent **ne pousse jamais** : `git push` est réservé à l'utilisateur, qui décide du moment.
- Ne jamais committer de secrets (`.env`, clés). Pas de `--force`, pas de `--amend` sur un commit déjà poussé.
- Une « modification majeure » = plusieurs fichiers, architecture, schémas/migrations, config de déploiement, ou une feature entière.
- Si le commit échoue ou le dépôt est sale de façon inattendue : stop, signale, ne force rien.
