# Modèles de données — MON_CANDIDAT

> Deep scan (2026-12-08) · source : `app.js` (`DEMO`, `SCHEMAS`, `AppStore`), `script.js`, `actualites.html`.
> Persistance réelle = `localStorage`. Aucune base de données dans le dépôt.

## 1. Clés `localStorage` (exact)

| Clé | Fichier | Contenu | Écrit par |
|-----|---------|---------|-----------|
| `theme` | landing `script.js:53`, actualites inline | `"light"` \| `"dark"` | boutons thème landing/actualités |
| `lang` | landing `script.js:234` | `"fr"` \| `"en"` | bouton langue landing |
| `moncandidat:data:v1` | dashboard `app.js:405` | `{ demo: DEMO, stores: {...} }` (JSON) | `AppStore.save()` sur `pagehide`/`beforeunload`/`visibilitychange` |
| `adm-theme` | dashboard `app.js:472` | `"light"` \| `"dark"` | bascule thème dashboard |
| `adm-sb` | dashboard `app.js:567` | `"collapsed"` \| `"expanded"` | sidebar |

> `AppStore` fusionne l'état sauvegardé dans `DEMO` en place (`merge`). Pas de migration : `shortcut` documenté → incrémenter la version de `KEY` pour repartir des données démo.

## 2. Entités DEMO (dashboard `app.js:14`)

| Clé `DEMO` | Contenu | Champs principaux |
|------------|---------|-------------------|
| `accueil.web` | trafic web | visitors{humans,robots,crawlers}, participants, potentials, topArticles[], series/pie/bar |
| `accueil.social` | réseaux | totals{posts,likes,comments}, byNetwork{TikTok,Facebook,X,Instagram}, series/pie/bar |
| `accueil.stats` | électorat | age{}, sex{}, party{}, voterCard, resident5, series/pie/bar |
| `accueil.quarters` | quartiers carte | name, color, pop, poly[[lat,lng]…] |
| `accueil.events` / `agenda` | points carte | type, lat, lng, label |
| `landing.hero.slides` | hero | id, title, subtitle, buttonText, images[] |
| `landing.candidat` | contenu | welcome, bio{image,text}, team, deputies |
| `landing.programme` | événements | events[], agenda[] |
| `landing.actualite.allArticles` | blog | id, title, date, featured |
| `landing.galerie` | médias | videos[], images[] |
| `landing.participer` | formulaire | form{fields[]}, questions[] |
| `liste.participants[]` | personnes | nom, prenom, email, tel, ville, residence, age, scrutateur, benevole, donateur, carte, creePar, id |
| `liste.donateurs[]` | dons | + montant, methode, date, recu |
| `liste.archives[]` | archivés | + origine, archivedAt |
| `evenements.events[]` / `agenda[]` | événements | id, date, heure, lieu, quartier, intitule |
| `actions.taches[]` | tâches terrain (Eisenhower) | id, titre, quartierId, quadrant(ui/ni/un/nn), type, date, responsable, done |
| `profil` | compte connecté | nom, initiales, email, role (Superadmin), circonscription, telephone, sessions[] |

**Schémas d'affichage** (`SCHEMAS`, `app.js:2001`) : `participants`, `donateurs`, `archives` (colonnes typées : `bool`, `money`, `src`).

**Génération démo** : `buildDb()` duplique les enregistrements (`inflate:true`, copies 12/10/8) pour simuler du volume.

## 3. Payload « Participer » (landing → n8n)

Voir `api-contracts.md` §1 : `identite`, `situation_electorale` (q1..q3 + age), `engagement` (q4, q5 max 3, amelioration ≤25), `consentement` (donne, horodatage ISO, texte).

## 4. Modèle cible backend (non implémenté, `Architecture.md` §5)

| Table | Champs |
|-------|--------|
| `contacts` | id, nom, e-mail, téléphone, commune, langue, source, **date + texte du consentement**, statut (en attente/confirmé/désinscrit) |
| `messages` | id, contact_id, sujet, texte, statut |
| `inscriptions_newsletter` | id, contact_id, date de confirmation, liste |
| `evenements` | id, titre, lieu, date, lien de diffusion |
| `contenus` | id, type (article/vidéo/communiqué), langue, état de publication |

Le formulaire landing collecte déjà presque tous les champs de `contacts` + la preuve de consentement ; le participant du dashboard y correspond champ à champ.

## 5. Migrations / ORM

Aucun dossier `migrations/`, `prisma/`, `*.sql`. Persistance uniquement navigateur. `agents.md` (hors source) mentionne un Supabase local — **non présent dans ce dépôt**.
