# Architecture technique — Site web, automatisation n8n et prototype mobile
## Législatives et municipales du 7 février 2027 (Cameroun)

> Source unique : « Plan d'accompagnement numérique — version de travail du 16 novembre 2026 ». Références [S…] = section « Sources » de la source.
> **Tranché** = explicite dans la source. **Option** = proposé mais non décidé. **À compléter** = absent de la source. **Hors source** = vient d'un autre fichier du projet, à valider.
> Les identifiants F, NF, SM, M, C renvoient à `prd.md`.

---

## 1. Vue d'ensemble

Quatre blocs :

1. **Site web** (informatif, bilingue, newsletter + formulaire) avec back-office.
2. **Automatisation n8n** (publication, collecte, newsletter/formulaire, veille, reporting).
3. **Canaux externes** : Facebook/Instagram, WhatsApp Business, TikTok, YouTube, Telegram.
4. **Prototype mobile** : images de maquettes → Figma (pas d'application fonctionnelle à ce stade).

```
[Visiteur] ──► [Site web FR/EN] ──formulaires──► [Webhook n8n]
                    │                                  │
                    │                    Workflow C : enregistrement + preuve de consentement
                    │                    → e-mail de confirmation → ajout à la liste après confirmation
                    ▼
            [Back-office : admin / éditeur / relecteur + journal]

[Calendrier éditorial : Google Sheets / Airtable]   statut « À valider » → « Validé »
        │
        ▼
[n8n] ── Schedule Trigger (toutes les 15 min)
        ├── lit les contenus « Validé » à publier
        ├── valide le format (longueur, hashtags, mentions légales)
        ├── alerte d'approbation (Telegram / e-mail) = dernier contrôle humain
        └── publie : Facebook · Instagram · YouTube · TikTok (brouillon) · Telegram
                    → statut « Publié » + lien ; erreur → alerte immédiate

[Triggers : Facebook/Instagram, WhatsApp, Telegram] ──► n8n
        ├── enregistre messages/commentaires dans une base
        ├── classe : question / soutien / critique / alerte
        └── alerte l'équipe si mot-clé sensible (violence, rumeur, résultats)

[Reporting : planification hebdomadaire] ──► synthèse (portée, abonnés, clics) ──► e-mail au client
```

## 2. Composants

| Composant | Rôle | Statut |
|---|---|---|
| Site web | Pages de l'arborescence (F1–F10) | Plateforme non tranchée (§3) |
| Back-office | Rôles administrateur / éditeur / relecteur, journal des modifications (F10) | Tranché (technologie : À compléter) |
| Base de données contacts | Modèle minimal (§5) | Tranché (technologie : À compléter) |
| Service d'envoi d'e-mails | Newsletter, confirmation, accusé de réception ; SPF, DKIM, DMARC (NF9) | Fournisseur : À compléter |
| Mesure d'audience | Outil respectueux de la vie privée (NF8) | À compléter |
| n8n | Orchestration des workflows A à E | Tranché ; Cloud ou auto-hébergé : Option |
| Calendrier éditorial | Source des contenus à publier | Google Sheets ou Airtable : Option |
| Base des messages collectés | Stockage des messages et commentaires | Google Sheets ou base : Option |
| Canal d'alerte / approbation | Alertes d'approbation, d'erreur, de veille | Telegram ou e-mail : Option |
| Prototype mobile | Images Leonardo.ai → Figma → prototype cliquable | Livraison (PWA / native) : À compléter |

## 3. Site web — choix technologiques

| Option [Source §2.7] | Avantages | Limites |
|---|---|---|
| WordPress + thème politique | Mise en place rapide, grande communauté, extensions de formulaires et de newsletter | Maintenance et sécurité à surveiller |
| Générateur de site statique + CMS léger | Très rapide, très sûr | Compétences techniques supérieures ; À compléter |
| Constructeur hébergé (Wix, Webflow…) | Aucune maintenance | Dépendance au fournisseur, localisation des données, coûts récurrents ; À compléter |

**Décision : non tranchée.** Contraintes : back-office éditable sans code (F1), rôles + journal (F10), bilingue (F2), pages légères (F8).

**Templates et outils de conception identifiés [Source §1]**

| Outil | Usage | Statut |
|---|---|---|
| ThemeForest, catégorie « Political » (VoteStart, Politicia, Elvotics, Politix, Baxton, Politico HTML) | Thèmes WordPress / HTML | 49–79 USD (WordPress), 17 USD (Politico HTML), hors taxes, à revérifier |
| WordPress.org, thème « Political Campaign » | Thème gratuit | Gratuit ; options payantes À compléter |
| Kadence, Astra, Neve | Thèmes polyvalents | Prix À compléter |
| Envato Elements (kits Elementor, ex. « Dallas – Political Candidate ») | Kits de pages | Abonnement À compléter ; images de démonstration à remplacer ou licencier |
| Wix, Squarespace, Webflow | Constructeurs hébergés | Non vérifié (usage politique, hébergement) : À compléter |
| Canva, Adobe Express, Figma / Figma Community, Envato Elements, Freepik/Unsplash/Pexels, générateurs de logos | Visuels, maquettes | Licences et tarifs : À compléter |

Aucune licence n'a été vérifiée pour un usage politique (C9).

## 4. Intégrations et API

| Plateforme | Contrainte [Source §3.1] |
|---|---|
| Facebook / Instagram | Déclencheur Facebook n8n (pages, groupes, Instagram commentaires/mentions, WhatsApp Business Account) ; publication via l'API Graph de Meta |
| WhatsApp | Nœud **WhatsApp Trigger** avec identifiants WhatsApp Business Cloud (préféré au déclencheur Facebook pour WhatsApp) ; l'application doit être abonnée au compte WhatsApp Business et appartenir à l'entreprise ; numéro WhatsApp Business dédié ; modèles de messages : À compléter |
| TikTok | API Content Posting : un client **non audité** publie en visibilité **privée** uniquement, limité à 5 utilisateurs/24 h, plafond d'environ 15 publications/jour par créateur. Alternatives : audit TikTok, outil de planification déjà audité, ou envoi en brouillon + publication manuelle. Déclaration des contenus IA exigée. Publicité politique interdite |
| Meta (publicité) | Autorisation de l'annonceur + mention « Paid for by » ; exigences Cameroun : À compléter |
| YouTube | Quota API et règles d'envoi : À compléter |
| Telegram | Bot via @BotFather ; limites d'envoi : À compléter |

**Applications développeur à créer** (étape 4 de la source) : application Meta (Facebook Login / Graph API, WhatsApp Cloud API), projet Google (YouTube), application TikTok (Login Kit + Content Posting API). Délais de validation des permissions : À compléter.

## 5. Données

**Modèle minimal [Source §2.6]**

| Table | Champs |
|---|---|
| `contacts` | id, nom, e-mail, téléphone (optionnel), commune, langue, source (formulaire/événement), **date et texte du consentement**, statut (en attente / confirmé / désinscrit) |
| `messages` | id, contact_id, sujet, texte, statut de traitement |
| `inscriptions_newsletter` | id, contact_id, date de confirmation, liste |
| `evenements` | id, titre, lieu, date, lien de diffusion |
| `contenus` | id, type (article, vidéo, communiqué), langue, état de publication |

**Calendrier éditorial** : id, date/heure, plateforme, langue, texte, lien média, hashtags, statut, validateur, mentions légales.

**Règles [Source]** : minimisation ; registre des traitements ; durée de conservation définie (valeur : À compléter) ; droits d'accès, rectification, opposition ; preuve de consentement conservée ; suppression ou conservation selon les consentements après le 7 février. Le client est responsable du traitement, le prestataire est sous-traitant ⚖️.

## 6. Workflows n8n

Trois niveaux de mise en place : installation, comptes et identifiants, workflows.

| Workflow | Déclencheur | Étapes |
|---|---|---|
| A. Publication planifiée | Schedule Trigger (toutes les 15 min) | Lecture calendrier (filtre « Validé » et date ≤ maintenant) → contrôle du format → alerte d'approbation → branches par plateforme → statut « Publié » + lien ; erreur → alerte |
| B. Collecte | Triggers Facebook/Instagram, WhatsApp, Telegram | Normalisation → enregistrement → classification → alerte |
| C. Newsletter et formulaire | Webhook du site | Enregistrement + preuve de consentement → e-mail de confirmation → ajout à la liste après confirmation |
| D. Veille et alertes | Veille de mots-clés | Alerte équipe pour réponse rapide |
| E. Reporting | Planification hebdomadaire | Collecte des indicateurs → rapport → e-mail au client |

**Mise en place [Source §3.3]**
1. **Installer n8n** : n8n Cloud ou auto-hébergement (VPS). Pour limiter les risques de transfert hors du pays, l'auto-hébergement chez un hébergeur offrant des garanties est à étudier ⚖️. Coûts : À compléter. Licence n8n (usage commercial pour clients) : À compléter.
2. **Sécuriser** : HTTPS, authentification, sauvegarde des workflows et des identifiants chiffrés, comptes distincts par client.
3. **Préparer les comptes** (propriété au nom du parti/candidat).
4. **Créer les applications développeur** (§4).
5. **Créer les identifiants n8n** : un par plateforme et par client ; test avec un compte de test.
6. **Construire le calendrier éditorial**.
7-11. **Workflows A à E**.
12. **Tester** : publier d'abord en mode privé ; simuler les erreurs (jeton expiré, média trop lourd, coupure d'internet).
13. **Former** et rédiger la procédure d'urgence.
14. **Plan de repli** : publication manuelle, SMS, radio.

**Garde-fous techniques** : interrupteur d'arrêt par client (variable n8n) (SM7) ; journalisation (SM8) ; respect des limites de fréquence (SM11) ; aucune publication de contenu IA sans relecture (SM9).

## 7. Contraintes d'infrastructure

| Domaine | Contrainte |
|---|---|
| Performance (NF1, F8) | Mobile-first, WebP, cache, pas d'autoplay vidéo ; poids cible À compléter |
| Sécurité (NF2) | HTTPS, mises à jour automatiques, sauvegardes quotidiennes **externes**, 2FA admin, protection spam / force brute |
| Disponibilité (NF3) | Supervision ; plan de repli pour pic de trafic ; cible À compléter |
| Hébergement (NF4) | Cameroun ou étranger : non tranché ; loi 2024/017 : transferts hors territoire encadrés, mesures de souveraineté des données ⚖️ ; sous-traitants concernés : hébergement, e-mailing, n8n ; coûts À compléter |
| E-mail (NF9) | Authentification du domaine SPF, DKIM, DMARC |
| SEO (NF7) | Open Graph pour WhatsApp et Facebook, plan de site |
| Réseau (C3) | Réseaux lents et coupures d'internet : pages légères, canaux de repli (SMS, radio, relais physiques) |
| Langues (F2) | FR et EN |
| Délai (A3) | Site publié en FR/EN avant le 23 janvier 2027 |

## 8. Prototype mobile : chaîne de production

Leonardo.ai (prompt maître + 10 prompts d'écran + prompt négatif ; 9:16 ; écrans sans texte lisible) → import dans Figma comme références → reconstruction avec de vrais composants et textes FR/EN → prototype cliquable testé avec 5 à 10 utilisateurs → décision PWA ou native (À compléter). Backend de l'application : **non spécifié** dans la source.

## 9. Points non tranchés

| # | Point |
|---|---|
| T-1 | Plateforme du site : WordPress, statique + CMS léger, ou constructeur hébergé |
| T-2 | Hébergement : Cameroun ou étranger ; n8n Cloud ou auto-hébergé |
| T-3 | Technologie de la base de données et du back-office |
| T-4 | Fournisseurs d'e-mailing et de mesure d'audience |
| T-5 | Stockage du calendrier éditorial (Google Sheets ou Airtable) et des messages collectés |
| T-6 | Canal d'approbation : Telegram ou e-mail |
| T-7 | Publication TikTok : audit, outil audité, ou brouillon + publication manuelle |
| T-8 | Quotas et règles YouTube, limites Telegram, politique WhatsApp Business |
| T-9 | Licences : n8n, templates, images |
| T-10 | Livraison de l'application : PWA ou native ; backend éventuel |
| T-11 | Durée de conservation des données ; budgets de performance ; disponibilité cible |
| T-12 | **Hors source** : le `agents.md` d'origine indique que MYCANDIDATE tourne sur un Supabase local (psql port 55322, Studio port 55323) et mentionne `npm run test:run` et `npm run build`. Les maquettes de référence sont, elles, en HTML/CSS/JS sans build ni framework. Aucun de ces éléments ne figure dans la source, qui propose WordPress, statique + CMS léger ou constructeur hébergé. Le rapport entre ces choix doit être arbitré par le porteur du projet |
