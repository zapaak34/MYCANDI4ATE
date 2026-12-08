---
stepsCompleted: [1, 2, 3, 4]
inputDocuments:
  - Docs/prd.md
  - _bmad-output/planning-artifacts/architecture.md
  - Docs/prd-validation-report.md
  - Docs/Architecture.md
project_name: 'MON_CANDIDAT'
mode: 'autonome'
revision: 'T-1 revu : Astro + Directus auto-hébergés (sans WordPress)'
---

# MON_CANDIDAT — Décomposition en Epics et Stories

## Vue d'ensemble

Décomposition des exigences du PRD (`Docs/prd.md`) et des décisions d'architecture (`architecture.md`, révision sans WordPress) en epics orientés valeur utilisateur et stories implémentables par un agent dev unique. Périmètre : site public bilingue + collecte consentie + back-office + automatisation n8n. **App mobile = maquettes uniquement** (M1–M8). **Tout auto-hébergé sur le VPS Docker du client.**

## Inventaire des exigences

### Exigences fonctionnelles

```
F1  Pages éditables sans code par une équipe non technique
F2  Site bilingue FR/EN avec bascule de langue
F3  Newsletter : e-mail, prénom, circonscription, consentement non pré-coché, double opt-in, désinscription
F4  Formulaire contact/adhésion : champs minimaux, consentement, anti-spam, accusé de réception
F5  Partage en un clic WhatsApp/Facebook/X/Telegram + boutons de suivi social
F6  Agenda avec export calendrier et liens vers lives
F7  Recherche interne simple (optionnel)
F8  Version légère des pages (cible chiffrée à fixer)
F9  Page "signaler une fausse information"
F10 Back-office : rôles administrateur/éditeur/relecteur + journal des modifications
SM1  Publication planifiée des contenus validés
SM2  Contrôle humain avant publication
SM3  Collecte et classification des messages/commentaires + alerte mots-clés
SM4  Newsletter/formulaire : preuve de consentement, confirmation, ajout après confirmation
SM5  Veille et alertes mots-clés
SM6  Reporting hebdomadaire
SM7  Interrupteur d'arrêt global
SM8  Journalisation de chaque publication
SM9  Aucun contenu IA sans relecture ; étiquetage IA si requis
SM10 Pas de collecte de données non nécessaires
SM11 Respect des limites d'API
SM12 Procédure d'urgence écrite
SM13 Plan de repli (publication manuelle, SMS, radio)
SM14 Comptes officiels au nom du parti/candidat, identifiants par plateforme
M1–M8 Maquettes d'écrans de l'app mobile "Ma Circonscription" (livrable design)
```

### Exigences non fonctionnelles

```
NF1 Performance mobile-first, WebP, cache, pas d'autoplay (budgets à fixer)
NF2 Sécurité : HTTPS, MAJ, sauvegardes externes quotidiennes, 2FA admin, anti-spam/brute force
NF3 Disponibilité : supervision, plan de pic
NF4 Hébergement, loi 2024/017, DPA, registre des transferts
NF5 Données : minimisation, registre, conservation, droits
NF6 Accessibilité : contraste, alt, clavier
NF7 SEO + Open Graph (WhatsApp/Facebook)
NF8 Mesure d'audience respectueuse
NF9 E-mailing authentifié (SPF, DKIM, DMARC)
A1  Programme atteignable et partageable en <3 actions depuis mobile
A2  Inscription newsletter avec preuve de consentement
A3  Site FR/EN publié avant le 23 janvier 2027
A4  Sauvegarde restaurable testée
```

### Exigences additionnelles (Architecture)

```
AR1 Stack auto-hébergée Docker : Astro (statique) + Directus + PostgreSQL + Redis + n8n + Matomo + Caddy
AR2 Thème Astro reprenant le design des démos
AR3 Accès Directus centralisé dans site/src/lib/directus.ts
AR4 i18n : Astro (FR racine, EN /en) + collections de traduction Directus
AR5 Webhooks signés (HMAC) Astro→n8n, n8n→Directus ; idempotence via submission_id
AR6 Rôles/policies Directus + panneau Activité
AR7 Matomo auto-hébergé
AR8 VPS client + DPA fournisseur + sauvegardes externes
AR9 Calendrier éditorial et publications sociales stockés par n8n (PostgreSQL, schéma séparé)
AR10 Publication par rebuild Astro déclenché par Directus (repli cron/manuel)
```

### Exigences UX (démos + PRD §7.1)

```
UX1 Mobile-first responsive
UX2 Contraste élevé + navigation clavier complète
UX3 2 couleurs de marque + 1 neutre max (A-8)
UX4 Partage WhatsApp prioritaire avec OG correct
UX5 Respect de prefers-reduced-motion
UX6 Textes alternatifs ; aucune vidéo en autoplay
```

### Carte de couverture FR → Epic

```
F1  → Epic 1 + Epic 2 · F2 → Epic 1 · F3/F4 → Epic 3 · F5 → Epic 1 · F6 → Epic 2
F7  → Epic 1 · F8 → Epic 6 · F9 → Epic 2 · F10 → Epic 4
SM1–SM14 → Epic 5 · M1–M8 → Epic 7
NF1 → Epic 6 · NF2/NF3/NF4/NF5 → Epic 4 · NF6 → Epic 6 · NF7 → Epic 1 · NF8 → Epic 6 · NF9 → Epic 3
A1/A3 → Epic 1 · A2 → Epic 3 · A4 → Epic 4
```

## Liste des epics

### Epic 1 — Socle du site public bilingue (auto-hébergé)
Un électeur consulte un site statique léger FR/EN, partage, recherche ; l'équipe publie via Directus.
**FRs :** F1, F2, F5, F7, A1, A3, NF7

### Epic 2 — Contenus de campagne structurés
L'équipe gère programme, agenda, actualités, médias, circonscription et signalement.
**FRs :** F1 (contenus), F6, F9

### Epic 3 — Collecte de contacts consentie
Un sympathisant s'inscrit (double opt-in) ou envoie une adhésion ; preuve de consentement conservée.
**FRs :** F3, F4, SM4, A2, NF9

### Epic 4 — Administration fiable et conformité
Rôles/journal, sécurité, sauvegardes, conformité données.
**FRs :** F10, NF2, NF3, NF4, NF5, A4

### Epic 5 — Automatisation des réseaux sociaux (n8n)
Planification, validation humaine, collecte, reporting, arrêt d'urgence.
**FRs :** SM1–SM14

### Epic 6 — Performance, accessibilité et mesure
Site rapide, accessible, référencé, mesuré sans cookies tiers.
**FRs :** F8, NF1, NF6, NF8

### Epic 7 — Maquettes de l'application mobile
Écrans de l'app « Ma Circonscription » prêts pour Figma/test.
**FRs :** M1–M8 (livrable design)

---

## Epic 1 : Socle du site public bilingue (auto-hébergé)

### Story 1.1 : Déployer la stack Docker auto-hébergée
As an administrateur,
I want déployer la stack complète sur mon VPS,
So that le site et ses services tournent sur mon infrastructure.

**Acceptance Criteria:**

**Given** un VPS avec Docker
**When** `docker compose up` démarre Caddy, PostgreSQL, Redis, Directus, n8n et Matomo
**Then** chaque service est sain (healthchecks) et accessible via HTTPS
**And** les secrets sont dans `.env` (hors versionnement) (AR1, AR8)

### Story 1.2 : Créer le site Astro et porter le design des démos
As a visiteur,
I want un site rapide fidèle au design,
So that la campagne présente une image cohérente.

**Acceptance Criteria:**

**Given** le projet Astro en `output: static`
**When** je lance le build et consulte le site
**Then** les sections (accueil, programme, agenda, actualités, circonscription) s'affichent (AR2)
**And** la palette/typographie reprennent les démos (UX3)
**And** le HTML/CSS livré est léger (F8, NF1)

### Story 1.3 : Activer le bilingue FR/EN
As an éditeur,
I want publier chaque page en FR et EN,
So that le site couvre les deux langues.

**Acceptance Criteria:**

**Given** la configuration i18n Astro (fr défaut, en sous `/en/`)
**When** un visiteur bascule la langue
**Then** l'URL et le contenu changent de langue (F2)
**And** les contenus proviennent des collections de traduction Directus
**And** les balises `hreflang` sont présentes (AR4)

### Story 1.4 : Construire la navigation et l'arborescence
As a visiteur,
I want naviguer dans l'arborescence prévue,
So that je trouve vite le programme et le contact.

**Acceptance Criteria:**

**Given** les pages Accueil, Candidat, Programme, Circonscription, Actualités, Agenda, Médias, Débats, Newsletter, Contact, FAQ, Transparence, Légal
**When** je consulte le menu
**Then** chaque entrée mène à sa page dans la langue courante
**And** le parcours mobile atteint le programme et le partage en <3 actions (A1)

### Story 1.5 : Automatiser la publication du site
As an éditeur,
I want que le site se reconstruise après une modification,
So that les contenus publiés apparaissent sans action technique.

**Acceptance Criteria:**

**Given** un Flow Directus sur création/mise à jour de contenu publié
**When** le Flow se déclenche
**Then** un webhook interne signé lance le rebuild Astro (AR10)
**And** en cas d'échec, un rebuild planifié et un déclenchement manuel existent
**And** le rebuild n'expose pas de secret (G3)

### Story 1.6 : Ajouter le partage social et les balises Open Graph
As a sympathisant,
I want partager une page en un clic,
So that le message circule sur WhatsApp et Facebook.

**Acceptance Criteria:**

**Given** une page publique
**When** je clique un bouton de partage WhatsApp/Facebook/X/Telegram
**Then** l'URL de la page est préremplie (F5)
**And** l'aperçu Open Graph est correct sur WhatsApp/Facebook (NF7)
**And** les boutons de suivi social sont visibles

### Story 1.7 : Mettre en place la recherche statique
As a visiteur,
I want rechercher un contenu,
So that je retrouve une information précise.

**Acceptance Criteria:**

**Given** Pagefind intégré au build Astro
**When** je recherche un terme
**Then** les résultats pertinents s'affichent dans la langue courante (F7)
**And** la recherche fonctionne sans serveur applicatif

---

## Epic 2 : Contenus de campagne structurés

### Story 2.1 : Modéliser les collections Directus et leurs traductions
As an administrateur,
I want structurer les contenus,
So that l'équipe édite sans code.

**Acceptance Criteria:**

**Given** Directus Studio
**When** je crée les collections `programmes`, `events`, `articles`, `medias` + `*_translations`
**Then** les champs requis (titre, résumé, date, image, langue) existent (F1)
**And** chaque collection a une vue liste et détail
**And** le schéma est exporté en snapshot versionné

### Story 2.2 : Publier le programme par thème avec téléchargement PDF
As an électeur,
I want lire le programme et télécharger le PDF,
So that je comprends les propositions.

**Acceptance Criteria:**

**Given** des programmes classés par thème
**When** j'ouvre la page Programme
**Then** les thèmes et contenus s'affichent dans la bonne langue
**And** un bouton télécharge le PDF officiel (NF6 : document accessible)

### Story 2.3 : Gérer l'agenda avec export calendrier et liens live
As an électeur,
I want ajouter un événement à mon calendrier et ouvrir le live,
So that je ne rate pas les rendez-vous.

**Acceptance Criteria:**

**Given** un événement daté
**When** je clique « ajouter au calendrier »
**Then** un fichier ICS est généré
**And** le lien live (si présent) s'ouvre (F6)

### Story 2.4 : Publier actualités et médias
As an électeur,
I want consulter actualités et médias,
So that je suis informé.

**Acceptance Criteria:**

**Given** des actualités/médias publiés
**When** je consulte les archives
**Then** la liste paginée s'affiche dans la bonne langue
**And** chaque média a un texte alternatif et aucune lecture automatique (UX6)

### Story 2.5 : Créer la page de signalement de fausse information
As a visiteur,
I want signaler une fausse information,
So that l'équipe réagisse.

**Acceptance Criteria:**

**Given** la page « Signaler une fausse information »
**When** j'envoie un signalement avec consentement
**Then** un accusé de réception s'affiche
**And** le signalement est transmis à l'équipe (F9)
**And** l'envoi est refusé sans consentement

---

## Epic 3 : Collecte de contacts consentie

### Story 3.1 : Configurer la newsletter avec double opt-in
As a sympathisant,
I want m'inscrire à la newsletter,
So that je reçois les informations de campagne.

**Acceptance Criteria:**

**Given** le formulaire (e-mail, prénom, circonscription, consentement non pré-coché)
**When** je m'inscris
**Then** un e-mail de confirmation est envoyé (SM4)
**And** mon statut passe à « confirmé » après clic
**And** chaque envoi contient un lien de désinscription (F3)

### Story 3.2 : Configurer le formulaire de contact/adhésion
As a sympathisant,
I want envoyer une adhésion,
So that l'équipe me recontacte.

**Acceptance Criteria:**

**Given** les champs nom, e-mail ou téléphone, commune, message, consentement
**When** j'envoie sans consentement
**Then** l'envoi est refusé
**When** j'envoie avec consentement
**Then** un accusé de réception est envoyé (F4)
**And** une protection anti-spam bloque les envois automatisés

### Story 3.3 : Conserver la preuve de consentement
As an administrateur,
I want conserver la preuve de consentement,
So that je respecte la loi 2024/017.

**Acceptance Criteria:**

**Given** une inscription ou un message
**When** il est enregistré
**Then** date/heure, texte de consentement, IP et origine sont stockés (A2)
**And** une procédure d'accès/rectification/opposition existe (NF5)

### Story 3.4 : Authentifier le domaine d'envoi (SPF/DKIM/DMARC)
As an administrateur,
I want authentifier le domaine e-mail,
So that les e-mails arrivent en boîte de réception.

**Acceptance Criteria:**

**Given** un domaine et un SMTP (fournisseur ou auto-hébergé)
**When** SPF, DKIM et DMARC sont configurés
**Then** un test de délivrabilité passe (NF9)
**And** les e-mails transactionnels sont envoyés

### Story 3.5 : Relier les formulaires à n8n et Directus
As an administrateur,
I want transmettre les soumissions via n8n,
So that les contacts alimentent la collection `subscribers`.

**Acceptance Criteria:**

**Given** un webhook n8n signé (HMAC)
**When** une soumission est validée
**Then** un POST JSON `snake_case` avec `submission_id` est envoyé (AR5)
**And** n8n écrit dans la collection Directus via une API à privilèges limités
**And** les doublons sont dédupliqués et un échec n'expose pas d'erreur technique

---

## Epic 4 : Administration fiable et conformité

### Story 4.1 : Configurer rôles, workflow éditorial et journal
As an administrateur,
I want assigner les rôles et consulter le journal,
So that les responsabilités sont tracées.

**Acceptance Criteria:**

**Given** les policies Directus (administrateur, éditeur, relecteur)
**When** j'assigne un rôle
**Then** les permissions correspondantes s'appliquent (F10)
**And** le workflow `draft → review → published` empêche l'éditeur de publier seul
**And** chaque modification apparaît dans le panneau Activité (G1 à valider)

### Story 4.2 : Sécuriser l'administration (2FA, anti-brute force)
As an administrateur,
I want sécuriser les connexions,
So that le site résiste aux attaques.

**Acceptance Criteria:**

**Given** 2FA activée pour les administrateurs (si Directus le permet — à valider)
**When** un admin se connecte
**Then** un second facteur est exigé (NF2)
**And** le reverse proxy limite les tentatives et fail2ban bannit les IP abusives

### Story 4.3 : Sauvegardes externes et test de restauration
As an administrateur,
I want sauvegarder et restaurer,
So that je ne perds pas de données.

**Acceptance Criteria:**

**Given** une sauvegarde quotidienne (pg_dump + uploads) vers un stockage externe
**When** je restaure sur un environnement de test
**Then** base et fichiers sont restaurés avec succès (A4)
**And** la procédure est écrite dans `docs/runbook.md`

### Story 4.4 : Documenter la conformité données et le DPA
As a responsable de projet,
I want un registre des traitements et un DPA,
So that la loi 2024/017 est respectée.

**Acceptance Criteria:**

**Given** le VPS auto-hébergé
**When** le DPA fournisseur et le registre sont établis
**Then** la localisation des données est documentée (NF4)
**And** minimisation et durée de conservation sont définies (NF5)
**And** une procédure de réponse aux droits existe

### Story 4.5 : Superviser la disponibilité et le plan de pic
As an administrateur,
I want surveiller le site et prévoir les pics,
So that le site reste disponible.

**Acceptance Criteria:**

**Given** une supervision (uptime)
**When** un service tombe
**Then** une alerte est reçue (NF3)
**And** un plan de repli (cache/CDN interne, page statique) est documenté

---

## Epic 5 : Automatisation des réseaux sociaux (n8n)

### Story 5.1 : Calendrier éditorial et publication planifiée
As an éditeur,
I want planifier des contenus validés,
So that ils se publient automatiquement.

**Acceptance Criteria:**

**Given** un calendrier éditorial (id, date, plateforme, langue, texte, média, hashtags, statut)
**When** un contenu « Validé » arrive à échéance
**Then** il est publié et le statut passe à « Publié » avec lien (SM1)
**And** une erreur déclenche une alerte immédiate

### Story 5.2 : Imposer la validation humaine
As a responsable,
I want valider chaque contenu,
So that rien n'est publié sans contrôle.

**Acceptance Criteria:**

**Given** un contenu « À valider »
**When** il attend publication
**Then** une alerte d'approbation est envoyée (SM2)
**And** la publication n'a lieu qu'après validation
**And** la validation est journalisée (SM8)

### Story 5.3 : Collecter et classifier les interactions
As an équipe,
I want collecter et classer les messages,
So that je réponds vite aux signaux sensibles.

**Acceptance Criteria:**

**Given** des messages Facebook/Instagram/WhatsApp/Telegram
**When** ils sont collectés
**Then** ils sont classés (question/soutien/critique/alerte) (SM3)
**And** un mot-clé sensible déclenche une alerte
**And** aucune donnée non nécessaire n'est stockée (SM10)

### Story 5.4 : Veille et reporting hebdomadaire
As a responsable,
I want recevoir veille et reporting,
So that je pilote la campagne.

**Acceptance Criteria:**

**Given** des mots-clés surveillés
**When** un terme sensible apparaît
**Then** une alerte est envoyée (SM5)
**And** un rapport hebdomadaire (portée, abonnés, clics) est envoyé (SM6)

### Story 5.5 : Arrêt d'urgence et plan de repli
As a responsable,
I want tout arrêter en un clic,
So that je limite un incident.

**Acceptance Criteria:**

**Given** l'interrupteur d'arrêt global
**When** il est activé
**Then** toutes les publications sont suspendues (SM7)
**And** la procédure d'urgence et le plan de repli (SMS/radio/manuel) sont écrits (SM12, SM13)
**And** les comptes restent au nom du parti avec identifiants séparés (SM14)

### Story 5.6 : Respecter les limites d'API et l'étiquetage IA
As an administrateur,
I want respecter les plateformes,
So that les comptes ne sont pas bloqués.

**Acceptance Criteria:**

**Given** des appels API sociaux
**When** les limites approchent
**Then** les envois sont espacés (SM11)
**And** tout contenu IA est relu et étiqueté si requis (SM9)

---

## Epic 6 : Performance, accessibilité et mesure

### Story 6.1 : Optimiser le poids des pages
As an électeur sur réseau lent,
I want des pages légères,
So that le site se charge vite.

**Acceptance Criteria:**

**Given** Astro statique + cache Caddy + images WebP
**When** je charge une page texte
**Then** le poids reste dans la cible fixée (F8, NF1)
**And** aucune vidéo ne se lance automatiquement

### Story 6.2 : Garantir l'accessibilité
As an électeur en situation de handicap,
I want naviguer au clavier et lire les images,
So that le site est utilisable par tous.

**Acceptance Criteria:**

**Given** les pages publiques
**When** je navigue au clavier
**Then** tous les éléments interactifs sont atteignables et visibles au focus (NF6)
**And** le contraste respecte le seuil (UX2)
**And** chaque image a un texte alternatif (UX6)

### Story 6.3 : Mesure d'audience respectueuse
As a responsable,
I want mesurer l'audience sans cookies tiers,
So that je respecte la vie privée.

**Acceptance Criteria:**

**Given** Matomo auto-hébergé
**When** un visiteur consulte le site
**Then** les statistiques sont collectées sans cookie tiers par défaut (NF8)
**And** la bannière cookies (si nécessaire) est conforme

### Story 6.4 : SEO et aperçus de partage
As a responsable,
I want un bon référencement et des aperçus corrects,
So that le site gagne en visibilité.

**Acceptance Criteria:**

**Given** titres, métas et plan de site
**When** une page est partagée
**Then** l'aperçu WhatsApp/Facebook est correct (NF7)
**And** un sitemap XML et des balises canoniques sont présents

---

## Epic 7 : Maquettes de l'application mobile

### Story 7.1 : Produire les écrans de l'application (M1–M8)
As a client,
I want les maquettes des écrans,
So that je puisse les tester.

**Acceptance Criteria:**

**Given** les prompts et un candidat fictif
**When** les visuels 9:16 sont générés
**Then** les écrans Accueil, Programme, Profil, Agenda, Actualités, Bénévoles, Débats, Notifications, Espace militant, Onboarding existent (M1–M8)
**And** aucun texte lisible ni symbole d'État n'apparaît
**And** les écrans sont importables dans Figma (FR/EN)

### Story 7.2 : Préparer le prototype cliquable et le test utilisateur
As a client,
I want un prototype cliquable testé,
So that je valide l'expérience avant développement.

**Acceptance Criteria:**

**Given** les maquettes dans Figma
**When** le prototype est assemblé
**Then** il est testé avec 5 à 10 utilisateurs
**And** les retours sont consignés
**And** le mode de livraison (PWA/native) reste à trancher (A-11)

## Validation finale

- **Couverture FR :** F1–F10, SM1–SM14, M1–M8, A1–A4, NF1–NF9 couverts.
- **Dépendances :** epics autonomes ; stories dépendantes uniquement des précédentes.
- **Architecture :** stack auto-hébergée en Story 1.1 ; collections créées au besoin (Story 2.1) ; webhooks signés (Story 3.5) ; rebuild sécurisé (Story 1.5).
- **Gaps reportés :** journal d'audit Directus (G1), 2FA Directus (G2), prestataire e-mail (G4), cibles perf/KPI (G6), avis juridique (G5).
