# Plan d'accompagnement numérique — Législatives et municipales du 7 février 2027 (Cameroun)

> **Version de travail du 16 novembre 2026.**
> Les références entre crochets (ex. **[S3]**) renvoient à la section « Sources » en fin de document.
> Toute information non trouvée dans des sources vérifiables est marquée **« À compléter »**.
> Ce document ne constitue pas un avis juridique : les points marqués ⚖️ doivent être validés par un juriste camerounais.

---

## Sommaire

0. [Contexte, chiffres clés et calendrier](#0-contexte-chiffres-clés-et-calendrier)
1. [Plateformes de templates](#1-plateformes-de-templates)
2. [PRD et architecture du site web](#2-prd-et-architecture-du-site-web)
3. [Gestion des réseaux sociaux avec n8n](#3-gestion-des-réseaux-sociaux-avec-n8n)
5. [Liste de prospects : méthodologie](#5-liste-de-prospects--méthodologie)
6. [Opportunités de revenus](#6-opportunités-de-revenus)
7. [Cadre légal et conformité (synthèse)](#7-cadre-légal-et-conformité-synthèse)
8. [Rétroplanning proposé](#8-rétroplanning-proposé)
9. [Sources](#9-sources)

---

## 0. Contexte, chiffres clés et calendrier

### 0.1 Le scrutin

| Élément | Information | Source |
|---|---|---|
| Date du vote | Dimanche **7 février 2027**, législatives et municipales le même jour | [S2] [S3] |
| Décret de convocation | Signé le 9 novembre 2026 (décret n° 2026/345 selon un média) | [S3] |
| Horaires des bureaux de vote | 8h à 18h (selon un média ; à confirmer auprès d'ELECAM) | [S3] |
| Campagne officielle | **23 janvier au 6 février 2027 à minuit** (2 semaines) | [S1] |
| Enjeu | 360 députés (titulaires et suppléants) et 10 626 postes de conseillers municipaux | [S4] |
| Dépôt des candidatures | ELECAM dispose de 15 jours pour recevoir les dossiers d'investiture ; dépôt à l'agence départementale ou à la Direction générale des élections (art. 164-1) | [S5] |
| Résultats 2020 | Le RDPC avait obtenu 152 des 180 sièges | [S6] |
| Contexte politique | Appel au boycott lancé par Issa Tchiroma Bakary le 13 novembre 2026 ; le RDPC a lancé ses investitures le même jour | [S7] |

Il reste environ **83 jours** avant le scrutin et environ **68 jours** avant l'ouverture de la campagne officielle (calcul à partir du 16 novembre 2026).

### 0.2 Le public en ligne

| Indicateur | Valeur | Source |
|---|---|---|
| Utilisateurs d'internet | 14,3 millions (octobre 2026) | [S10] |
| Identités actives sur les réseaux sociaux | 6,10 millions, soit 19,8 % de la population (octobre 2026) | [S10] |
| Utilisateurs Facebook | 6 844 400, soit 21,9 % de la population (septembre 2026) ; 25-34 ans = première tranche d'âge ; 57,8 % d'hommes | [S11] |
| Répartition TikTok, YouTube, Instagram, WhatsApp | **À compléter** (consulter le rapport DataReportal complet) | [S10] |

**Implication stratégique** : la majorité des électeurs n'est pas active sur les réseaux sociaux. Un dispositif uniquement numérique touchera surtout des urbains de 18-34 ans. Il doit être complété par du SMS, de la radio, du contact de terrain et des relais locaux (voir section 6).

### 0.3 Les partis et les acteurs

- Environ 360 à 369 partis légalisés selon le ministère de l'Administration territoriale (MINAT) et la presse ; seule une dizaine est réellement active et 8 étaient représentés à l'Assemblée nationale en 2025 [S9].
- La liste fournie (députés 2020-2025, document du Secrétariat général du RDPC) donne la répartition suivante des 180 sièges :

| Parti | Sièges 2020 (selon le document fourni) |
|---|---|
| RDPC | 152 |
| UNDP | 7 |
| SDF | 5 |
| PCRN | 5 |
| UDC | 4 |
| FSNC | 3 |
| MDR | 2 |
| UMS | 2 |
| **Total** | **180** |

| Région | Sièges | Région | Sièges |
|---|---|---|---|
| Adamaoua | 10 | Nord | 12 |
| Centre | 28 | Nord-Ouest | 20 |
| Est | 11 | Ouest | 25 |
| Extrême-Nord | 29 | Sud | 11 |
| Littoral | 19 | Sud-Ouest | 15 |

> Remarque : le MRC n'apparaît pas dans cette liste. Son statut pour 2027 fait l'objet de débats dans la presse [S7]. **À compléter** : situation officielle des candidatures MRC (source à utiliser : listes publiées par ELECAM).

### 0.4 Principes directeurs du dispositif

1. **Neutralité de prestataire** : adopter une charte (pas de désinformation, pas de faux comptes, pas de contenu haineux) applicable à tous les clients, quel que soit le parti. Décider à l'avance de la politique de conflits d'intérêts si l'on sert plusieurs partis concurrents (étanchéité des données, des équipes et des comptes).
2. **Comptes officiels uniquement** : le MINAT et le Conseil national de la communication ont annoncé en 2025 une surveillance renforcée des réseaux sociaux ; les autorités ont affirmé avoir démantelé un réseau de diffusion de faux résultats avant la présidentielle d'octobre 2025 [S12]. Tout dispositif d'amplification artificielle (faux profils, bots) est donc à écarter, pour des raisons juridiques et de réputation.
3. **Résilience aux coupures** : des perturbations d'internet ont été signalées en octobre 2025 [S12]. Prévoir des canaux de repli (SMS, radio, relais physiques).
4. **Données personnelles** : la loi n° 2024/017 est entrée en vigueur le 23 juin 2026 [S8]. Elle s'applique pleinement à ce projet (voir section 7).

---

## 1. Plateformes de templates

> **Méthode** : les plateformes ci-dessous ont été identifiées par recherche. Les prix de ThemeForest et les thèmes WordPress sont sourcés. Pour toutes les autres plateformes, les tarifs et surtout **les conditions de licence pour un usage politique** n'ont pas été vérifiés : **À compléter** avant tout achat. Aucun visuel n'est reproduit ici : les liens renvoient aux catalogues officiels.

### 1.1 Sites web

| Plateforme | Type de modèles | Pertinence politique | Prix constatés | Source |
|---|---|---|---|---|
| **ThemeForest (Envato Market)** | Thèmes WordPress et modèles HTML dédiés (ex. VoteStart, Politicia, Elvotics, Politix, Baxton, Politico HTML) | Élevée : catégorie « Political » avec modules événements, newsletter, dons | De 49 à 79 USD pour les thèmes WordPress listés ; modèle HTML Politico à 17 USD (tarifs hors taxes, constatés lors de la recherche, à revérifier) | [S21] |
| **WordPress.org (thème « Political Campaign »)** | Thème gratuit avec options payantes | Élevée pour un budget minimal ; thème pour partis, mouvements et ONG | Gratuit ; options payantes **À compléter** | [S21] |
| **Thèmes polyvalents (Kadence, Astra, Neve)** | Thèmes génériques avec bibliothèques de démos importables | Moyenne : sobres, rapides, adaptables à un site politique | **À compléter** | [S21] |
| **Envato Elements (kits Elementor)** | Kits de pages prêts à importer (ex. kit « Dallas – Political Candidate ») | Élevée ; attention : les images de démonstration exigent une licence ou doivent être remplacées | Abonnement **À compléter** | [S21] |
| **Wix, Squarespace, Webflow** | Constructeurs hébergés | **À compléter** (non vérifié dans cette recherche, notamment conditions d'usage politique et hébergement hors du Cameroun) | **À compléter** | — |

### 1.2 Bannières, logos et publications sociales

| Plateforme | Usage | Points de vigilance |
|---|---|---|
| **Canva** | Posts, bannières, couvertures, vidéos courtes, kit de marque partagé | Vérifier la licence pour contenus politiques et l'usage commercial des éléments ; tarifs **À compléter** |
| **Adobe Express** | Alternative à Canva, modèles sociaux | Idem ; **À compléter** |
| **Figma (et Figma Community)** | Design système, maquettes de site et d'application, modèles communautaires | Vérifier la licence de chaque fichier communautaire ; gratuit/payant **À compléter** |
| **Envato Elements** | Modèles After Effects, Premiere, Photoshop, logos, mockups | Licence « projet » à déclarer par client ; **À compléter** |
| **Freepik, Unsplash, Pexels (images)** | Photos et illustrations | Préférer des photos locales réelles et libres de droits (contexte camerounais) ; vérifier chaque licence |
| **Générateurs de logos (Looka, etc.)** | Logos rapides | Éviter pour un parti existant (identité déjà déposée) ; **À compléter** |

### 1.3 Règles de sobriété pour un usage politique

- Palette de 2 couleurs maximum + 1 couleur neutre ; reprendre la charte officielle du parti si elle existe, sans copier le drapeau ni les symboles d'État.
- Une seule police pour les titres, une pour le texte ; contraste élevé pour la lisibilité sur petits écrans et sous le soleil.
- Photos réelles du candidat et de sa circonscription plutôt que visuels de banque d'images.
- Mention obligatoire du parti et du candidat sur chaque visuel ⚖️ (voir section 7 pour les règles de propagande).
- Modèles par format : carré 1:1 (feed), vertical 9:16 (TikTok, Reels, Stories, statut WhatsApp), horizontal 16:9 (YouTube, couverture Facebook).

---



---

## 3. Gestion des réseaux sociaux avec n8n

> **Principes** : automatiser la **planification, la publication, la collecte et le reporting** ; garder un humain dans la boucle pour valider chaque contenu politique. Ne jamais automatiser de faux comptes, de commentaires artificiels ni de messages de masse sans consentement.
> **À vérifier avant de commencer** : la licence de n8n pour un usage commercial au profit de clients (**À compléter**) et les conditions d'utilisation des API de chaque plateforme.

### 3.1 Contraintes par plateforme (constats sourcés)

| Plateforme | Ce qu'il faut savoir | Source |
|---|---|---|
| **Facebook / Instagram** | n8n propose un déclencheur Facebook couvrant pages, groupes, Instagram (commentaires, mentions) et WhatsApp Business Account ; la publication passe par l'API Graph de Meta | [S13] |
| **WhatsApp** | n8n recommande le nœud **WhatsApp Trigger** avec les identifiants WhatsApp Business Cloud, plus complet que le déclencheur Facebook pour WhatsApp ; l'application doit être abonnée au compte WhatsApp Business et appartenir à votre entreprise | [S13] |
| **TikTok** | L'API Content Posting existe, mais un client **non audité** ne peut publier qu'en visibilité **privée** et est limité à 5 utilisateurs par 24 h ; un plafond d'environ 15 publications/jour par créateur s'applique. Alternatives : obtenir l'audit TikTok, utiliser un outil de planification déjà audité, ou envoyer la vidéo en « brouillon » pour publication manuelle | [S14] [S15] |
| **Publicité** | TikTok interdit la publicité politique payante ; Meta l'autorise sous réserve d'autorisation de l'annonceur et d'une mention « Paid for by » (exigences variables selon les pays : **À compléter** pour le Cameroun) | [S16] |
| **YouTube** | **À compléter** : vérifier le quota d'API et les règles d'envoi de vidéos de l'API YouTube Data | — |
| **Telegram** | **À compléter** : créer un bot via @BotFather et vérifier les limites d'envoi | — |

### 3.2 Architecture cible

```
[Calendrier éditorial : Google Sheets / Airtable]
        │  (statut : « À valider » → « Validé »)
        ▼
[n8n] ── Schedule Trigger (toutes les 15 min)
        ├── Lit les contenus « Validé » à publier
        ├── Valide le format (longueur, hashtags, mentions légales)
        ├── Envoie une alerte d'approbation (Telegram / e-mail) pour le dernier contrôle humain
        └── Publie par plateforme (branches Facebook, Instagram, YouTube, TikTok/brouillon, Telegram)
        
[Entrées sociales] ── Triggers (Facebook/Instagram, WhatsApp, Telegram)
        ├── Enregistre messages et commentaires dans une base
        ├── Classe : question / soutien / critique / alerte
        └── Alerte l'équipe si mot-clé sensible (violence, rumeur, résultats)

[Reporting] ── Schedule hebdomadaire → synthèse (portée, abonnés, clics) → e-mail au client
```

### 3.3 Étapes de mise en place

| # | Étape | Détail |
|---|---|---|
| 1 | **Installer n8n** | Choisir entre n8n Cloud et auto-hébergement (VPS). Pour limiter les risques de transfert hors du pays, étudier l'auto-hébergement chez un hébergeur offrant des garanties ⚖️ [S8]. Coûts d'hébergement **À compléter**. Voir la documentation officielle docs.n8n.io. |
| 2 | **Sécuriser** | HTTPS, authentification, sauvegarde des workflows et des identifiants chiffrés, comptes distincts par client. |
| 3 | **Préparer les comptes** | Pages Facebook et comptes Instagram professionnels, chaîne YouTube, compte TikTok, bot Telegram, numéro WhatsApp Business dédié. Propriété des comptes au nom du parti/candidat, pas du prestataire. |
| 4 | **Créer les applications développeur** | Application Meta (Facebook Login/Graph API, WhatsApp Cloud API), projet Google (YouTube), application TikTok (Login Kit + Content Posting API) [S14]. Les validations de permissions peuvent prendre du temps : délais **À compléter**. |
| 5 | **Créer les identifiants dans n8n** | Un identifiant par plateforme, par client. Tester avec un compte de test. |
| 6 | **Construire le calendrier éditorial** | Colonnes : id, date/heure, plateforme, langue, texte, lien média, hashtags, statut, validateur, mentions légales. |
| 7 | **Workflow A : publication planifiée** | Schedule Trigger → lecture du calendrier (filtre « Validé » et date ≤ maintenant) → branches par plateforme → mise à jour du statut (« Publié » + lien de la publication) → en cas d'erreur, alerte immédiate. |
| 8 | **Workflow B : collecte** | Déclencheurs Facebook (page, Instagram), WhatsApp et Telegram → normalisation du message → enregistrement (Google Sheets ou base) → classification → alerte. |
| 9 | **Workflow C : newsletter et formulaire** | Webhook du site → enregistrement avec preuve de consentement → e-mail de confirmation → ajout à la liste après confirmation. |
| 10 | **Workflow D : veille et alertes** | Veille de mots-clés (nom du candidat, circonscription, termes sensibles) → alerte à l'équipe pour réponse rapide (fausses informations). |
| 11 | **Workflow E : reporting** | Collecte hebdomadaire des indicateurs, génération d'un rapport, envoi au client. |
| 12 | **Tester** | Publier d'abord en mode privé ; simuler les erreurs (jeton expiré, média trop lourd, coupure d'internet). |
| 13 | **Former** | Une personne côté client valide et publie ; procédure d'urgence écrite (qui peut tout arrêter). |
| 14 | **Plan de repli** | En cas de coupure ou de blocage d'API : publication manuelle, SMS, radio. Des perturbations d'internet ont été signalées en octobre 2025 [S12]. |

### 3.4 Bonnes pratiques

- Un **interrupteur d'arrêt** par client (variable dans n8n) pour suspendre toutes les publications en un clic.
- Journaliser chaque publication (qui a validé, quand).
- Aucun contenu généré par IA sans relecture humaine ; étiqueter les contenus générés par IA lorsque la plateforme l'exige (TikTok exige une déclaration pour les vidéos générées par IA [S15]).
- Pas de collecte de données personnelles non nécessaires dans les groupes et commentaires ⚖️.
- Respecter les limites de fréquence des API ; éviter le spam, source de blocage de compte.

### 3.5 Groupes de discussion et débats en ligne

| Canal | Usage | Règles proposées |
|---|---|---|
| **WhatsApp (groupes et chaînes)** | Diffusion d'informations aux sympathisants | Consentement explicite pour ajouter une personne ; ne jamais ajouter sans accord ; règles de modération affichées ; un administrateur par commune. Utiliser WhatsApp Business Cloud pour les envois automatisés : conditions d'envoi et modèles de messages **À compléter** (politique WhatsApp Business) |
| **Telegram** | Diffusion et canaux publics | Canal en lecture seule + groupe modéré |
| **Facebook** | Groupes par circonscription, lives | Modération active, charte de conduite |
| **Débats en ligne** | Débat sur le projet du candidat (live Facebook/YouTube) | Règles : modérateur neutre, questions envoyées à l'avance, sous-titres en français et en anglais ; **⚖️ vérifier la compatibilité avec le calendrier de campagne** (voir section 7) |

---



---

## 5. Liste de prospects : méthodologie

> **Cadre** : le résultat attendu est une **méthode reproductible**, pas une liste de contacts personnels. Aucun numéro de téléphone ou adresse n'a été inventé ni collecté depuis des sources non vérifiables. Les champs correspondants sont **À compléter** après vérification sur des sources officielles ou après contact direct.

### 5.1 Segments de prospects

| Segment | Exemples | Volume indicatif | Source de départ |
|---|---|---|---|
| Directions nationales des partis | RDPC, PCRN, MRC, FSNC, UNDP, SDF, UDC, UMS, MDR | Environ 360 à 369 partis légalisés ; une dizaine réellement actifs [S9] | Liste des partis légalisés du MINAT ; sites et pages officielles des partis |
| Candidats têtes de liste (législatives) | 180 sièges de députés à pourvoir (360 avec les suppléants) [S4] | Dépend des listes validées : **À compléter** | Listes déposées auprès d'ELECAM et publiées après validation [S5] |
| Candidats et têtes de liste municipales | 10 626 postes de conseillers municipaux dans 360 communes [S4] [S8] | Dépend des listes validées : **À compléter** | Idem |
| Élus sortants (2020-2025) | 180 députés (liste fournie) | 180 | Document fourni (Secrétariat général du RDPC) ; pages publiques de l'Assemblée nationale (**À compléter**) |
| Coalitions et mouvements | Coalitions de l'opposition, mouvements citoyens | **À compléter** | Presse ; pages publiques |
| Partenaires de mise en œuvre | Médias, radios, agences de communication, organisations de la société civile (observation, lutte contre la désinformation) | **À compléter** | Annuaires professionnels, associations |

> Les noms de la liste fournie des députés sortants sont des informations publiques, mais elles datent de 2020 et ne disent rien sur les candidatures de 2027. Elles ne contiennent **ni adresse ni téléphone**.

### 5.2 Méthode de recherche pas à pas

| Étape | Action | Outils | Règle |
|---|---|---|---|
| 1 | Dresser la liste des partis légalisés et actifs | Communiqués du MINAT, presse [S9] | Noter la source et la date |
| 2 | Suivre les calendriers d'investiture (RDPC, autres partis) et le dépôt des candidatures [S5] [S7] | Presse, site d'ELECAM, pages de partis | Mettre à jour hebdomadairement |
| 3 | Trouver les coordonnées **institutionnelles** (siège, secrétariat, permanence de circonscription, page officielle, adresse e-mail publique) | Sites officiels, pages Facebook publiques, Journal officiel, annuaires professionnels | N'utiliser que des coordonnées publiées par la structure elle-même pour un usage professionnel |
| 4 | Vérifier : confirmer chaque coordonnée par une seconde source ou par un appel de présentation | Appel, message d'approche | Ne pas conserver de numéros personnels non confirmés |
| 5 | Qualifier : taille de l'équipe, présence numérique existante (site, réseaux, activité), besoins | Observation des pages publiques | Grille de score ci-dessous |
| 6 | Enregistrer dans un tableau (CRM) | Google Sheets, Airtable, n8n | Voir modèle ci-dessous |
| 7 | Prospecter avec consentement et option de refus | E-mail, WhatsApp, appel | Chaque message comporte une identification et un moyen de refus ⚖️ |

### 5.3 Modèle de fiche prospect

| Champ | Contenu |
|---|---|
| Identifiant | PRO-0001 |
| Type | Parti / candidat / mouvement / média |
| Nom de la structure | |
| Responsable à contacter (fonction) | |
| Circonscription ou commune | |
| Adresse (siège ou permanence) | **À compléter** |
| Téléphone professionnel | **À compléter** |
| E-mail professionnel | **À compléter** |
| Présence numérique actuelle | Site / Facebook / TikTok / YouTube / Instagram |
| Source de la coordonnée | URL ou document + date de consultation |
| Base de contact | Coordonnée publique professionnelle / consentement reçu |
| Statut | À contacter / Contacté / Rendez-vous / Proposition / Signé / Refus |
| Date de dernière vérification | |
| Opposition au démarchage | Oui/Non |

### 5.4 Grille de qualification (sur 20, à ajuster)

| Critère | Points |
|---|---|
| Parti ou candidat avec investiture confirmée | 0 à 5 |
| Présence numérique faible ou absente (opportunité) | 0 à 5 |
| Capacité de financement connue ou probable | 0 à 5 |
| Accessibilité du décideur | 0 à 5 |

### 5.5 Respect du cadre légal ⚖️

- La loi n° 2024/017 interdit le traitement de données personnelles sans le consentement préalable de la personne et protège les données sensibles, parmi lesquelles les opinions politiques [S8]. Une liste de personnes classées par appartenance politique est donc **à haut risque**.
- La loi prévoit un droit d'opposition, notamment à la prospection directe [S8].
- Interdits : achat de fichiers de numéros, collecte massive de numéros sur les réseaux sociaux, ajout de personnes à des groupes sans accord.
- Autorisé en principe : coordonnées professionnelles publiées par la structure elle-même, avec identification de l'expéditeur et possibilité de refus. **À valider avec un juriste** et, le cas échéant, avec l'Autorité de protection des données (APDP) [S8].

---

## 6. Opportunités de revenus

> **Lecture** : chaque opportunité s'appuie sur une expérience étrangère documentée, avec ses limites. Les tarifs camerounais (en FCFA) sont **À compléter** : aucun n'a été trouvé dans les sources. Les prix indiens ci-dessous sont des **repères de marché étranger**, non transposables tels quels.
> **Règle d'or** : n'accepter que des missions légales et transparentes. Les consultants indiens interrogés évoquent des demandes « contraires à l'éthique » de partis passant par des numéros étrangers et des comptes anonymes [S18] ; un prestataire sérieux les refuse.

### 6.1 Ce qui a fonctionné ailleurs

| Pays | Ce qui a été fait | Résultat/enseignement | Source |
|---|---|---|---|
| **Indonésie 2024** | Campagne « gemoy » sur TikTok : danses, jingles, avatars en dessins animés générés par IA, ton positif pour séduire les jeunes (52 % à plus de 56 % de l'électorat selon les sources) | Le candidat a obtenu 59 % ; les analystes soulignent que cette stratégie a contribué à sa popularité mais n'était pas le seul facteur | [S17] |
| **Inde 2024** | Appels et vidéos personnalisés par clonage vocal, diffusés par téléphone et WhatsApp, traduits en plusieurs langues ; avatars numériques ; hologrammes par code QR | Les partis auraient dépensé environ 50 millions USD en contenus IA ; une agence évoque 10 millions de messages personnalisés pour 50 lakh roupies (≈ 59 500 USD) contre 5 crore pour un meeting (≈ 595 000 USD). Risques : deepfakes, avis de la Commission électorale | [S18] |
| **Sénégal 2024** | Le Pastef, marginalisé par les médias traditionnels, a basculé vers le numérique (Facebook, TikTok, X, YouTube, WhatsApp) et les créateurs de contenu | Victoire en mars 2024 ; mais l'État a aussi restreint internet et les réseaux sociaux à plusieurs reprises (risque de coupure) | [S20] |
| **Nigeria 2023** | Mouvement « Obidient » : applications de mobilisation (Townhall), applications de suivi des votes, groupes WhatsApp, collecte de fonds en ligne | Forte mobilisation en ligne, mais la victoire n'a pas suivi ; des observateurs rappellent les limites des réseaux sociaux. En 2026, une plateforme « Obidient Connect » vise à organiser les bureaux de vote et à transmettre les résultats certifiés | [S19] |

### 6.2 Catalogue de services

| # | Service | Inspiré de | Adaptation au Cameroun | Risques juridiques / réputationnels | Modèle de revenu |
|---|---|---|---|---|---|
| 1 | **Pack identité numérique** : site, charte, kit de visuels, newsletter, pages sociales | Partis sans présence en ligne ; thèmes politiques disponibles à 49-79 USD [S21] | Très demandé selon le constat de départ (partis sans site ni réseaux) ; forfait par candidat ou par parti | Faible ; respecter la loi sur les données [S8] | Forfait de création + abonnement mensuel (**À compléter**, FCFA) |
| 2 | **Studio de vidéos courtes** (TikTok, Reels, YouTube Shorts, statuts WhatsApp) | Indonésie, Sénégal [S17] [S20] | Contenus bilingues, langues locales ; **organique uniquement sur TikTok** (publicité politique interdite) [S16] | Désinformation, diffamation ; respect des règles de campagne ⚖️ | Production par lot, abonnement quotidien/hebdomadaire (**À compléter**) |
| 3 | **Gestion des réseaux sociaux automatisée (n8n)** | Voir section 3 | Planification, modération, reporting | Faible si comptes officiels et validation humaine | Abonnement mensuel (**À compléter**) |
| 4 | **Publicité payante Meta / YouTube** avec autorisation d'annonceur | Meta exige autorisation et mention « Paid for by » [S16] | Gestion des autorisations, ciblage par commune, suivi des dépenses de campagne | Conformité aux règles de la plateforme (**À compléter** pour le Cameroun) et aux règles de financement ⚖️ | Frais de gestion + pourcentage du budget publicitaire (**À compléter**) |
| 5 | **Messagerie WhatsApp/SMS avec consentement** : lettres d'information, rappels d'événements, réponses aux questions | Inde (WhatsApp, appels personnalisés) [S18] | Beaucoup d'électeurs hors réseaux sociaux : SMS et appels vocaux sont essentiels [S10] ; segmentation par commune | Consentement et droit d'opposition [S8] ; refuser tout envoi de masse sans accord | Coût par message + abonnement (**À compléter**) |
| 6 | **Contenu localisé par IA, avec accord du candidat** : traduction et doublage dans plusieurs langues, sous-titres | Modi : discours clonés en 8 langues ; agences indiennes [S18] | Français, anglais, langues nationales (**À compléter** : faisabilité) ; étiquetage « généré par IA » | **Élevé** : deepfakes, dispositions de la plateforme, climat de surveillance ; accord écrit et étiquetage obligatoires | Tarifs indiens indicatifs : clonage vocal ≈ 60 000 roupies (720 USD), avatar numérique ≈ 1 lakh (1 200 USD), intégration WhatsApp jusqu'à 2 lakh (2 400 USD) [S18] ; **À compléter** pour le Cameroun |
| 7 | **Application de mobilisation des militants et bénévoles** | Obidient Townhall (Nigeria) [S19] | Annuaire des bénévoles par commune, missions, formation, relais d'information | Données personnelles et données politiques sensibles [S8] | Licence ou développement sur mesure (**À compléter**) |
| 8 | **Remontée interne des résultats par bureau de vote** (outil réservé aux délégués du parti) | Nigeria : applications de suivi des votes [S19] | À réserver à un usage interne ; les autorités ont dénoncé en 2025 la diffusion de faux résultats avant la proclamation officielle [S12] : **ne pas publier de résultats avant les instances officielles** | Très sensible ⚖️ ; risque de poursuites pour diffusion de résultats | Prestation événementielle + formation des délégués (**À compléter**) |
| 9 | **Collecte de dons et cotisations par mobile money** | Nigeria : financement participatif, dons de la diaspora [S19] ; un candidat camerounais a annoncé une levée de fonds par mobile money en 2025 [S22] | Intégration des opérateurs de paiement (**À compléter**) | ⚖️ Très sensible : règles de financement des partis et des campagnes (art. 276 du Code électoral pour le financement public) [S22] ; le financement privé est jugé peu encadré par certains auteurs [S23], donc **vérification juridique indispensable** | Commission ou forfait (**À compléter**) |
| 10 | **Cellule de veille et de réponse rapide aux rumeurs** | Désinformation massive autour de la présidentielle d'octobre 2025 (faux procès-verbaux, deepfakes) [S12] | Veille 24h/24 pendant la campagne, fiches de démenti validées par le candidat, relais WhatsApp | Réponse factuelle uniquement ; ne jamais contre-attaquer par de fausses informations | Abonnement de veille pendant la campagne (**À compléter**) |
| 11 | **Annuaire « connaître ses candidats »** par commune et circonscription | 360 communes et 10 626 conseillers à élire [S4] | Pages standardisées par commune (liste, programme, contact), modèle reproductible pour de nombreux candidats municipaux | Faible ; données publiques uniquement | Forfait par commune ou abonnement groupé (**À compléter**) |
| 12 | **Diffusion en direct et débats en ligne** | Facebook Live, groupes WhatsApp dans les campagnes camerounaises [S24] | Réalisation, modération, sous-titrage, replays | Modération pour éviter incitation à la haine ⚖️ | Prestation par événement (**À compléter**) |
| 13 | **Audit et mise en conformité données personnelles** | Loi n° 2024/017 en vigueur depuis juin 2026 ; formations organisées en 2025 ; des experts appellent à créer une profession d'auditeurs [S8] | Registre des traitements, mentions de consentement, procédure d'exercice des droits ; à proposer aux partis et aux candidats | Faible ; nécessite un partenariat avec un juriste | Forfait d'audit + accompagnement (**À compléter**) |
| 14 | **Formation des équipes** | Voir tous les cas ci-dessus | Ateliers : création de contenus, modération, sécurité des comptes, droit | Faible | Tarif par atelier (**À compléter**) |
| 15 | **Tableaux de bord et analyse** | Inde, Indonésie : suivi d'audience et de contenus [S17] [S18] | Rapports hebdomadaires : audience, engagement, thèmes, sentiments | Données agrégées recommandées | Abonnement (**À compléter**) |

### 6.3 Opportunités de revenus hors période électorale

- Gestion permanente des pages d'élus (maires, députés) pour la communication de leurs réalisations.
- Outils de redevabilité : pages de suivi des promesses par commune.
- Formation continue et conformité (après février 2027).
- Réutilisation des modèles pour d'autres élections ou organisations (associations, syndicats, collectivités).

### 6.4 Ce qu'il ne faut pas vendre

- Faux comptes, bots, commentaires achetés, campagnes de dénigrement, deepfakes non étiquetés ou non autorisés.
- Fichiers de numéros achetés ou « scrapés ».
- Publication anticipée de résultats.
- Tout service qui contourne les règles des plateformes ou la loi électorale.

---

## 7. Cadre légal et conformité (synthèse)

> **Cette section recense des repères. Elle ne remplace pas un avis juridique.**

| Domaine | Repère trouvé | Source | Point à vérifier ⚖️ |
|---|---|---|---|
| **Code électoral** | Loi du 13 avril 2012 portant Code électoral, avec un titre XI sur le financement des partis et des campagnes | [S22] | Version consolidée en vigueur ; textes modificatifs |
| **Calendrier de campagne** | Campagne officielle du 23 janvier au 6 février 2027 | [S1] | Règles applicables aux contenus diffusés **avant** l'ouverture et **le jour du scrutin** (silence électoral) : **À compléter** |
| **Propagande** | Le Code électoral encadre l'affichage (art. 91) et les moyens classiques et audiovisuels ; l'encadrement de la communication politique sur les réseaux sociaux est décrit comme insuffisant par la doctrine | [S22] [S23] | Statut juridique des contenus en ligne, des influenceurs et de la publicité numérique : **À compléter** |
| **Financement** | Financement public des partis et des campagnes (art. 276 du Code électoral) ; règles sur le financement privé jugées lacunaires par certains auteurs | [S22] [S23] | Plafonds, déclarations, comptabilité de campagne, paiement des prestataires : **À compléter** |
| **Données personnelles** | Loi n° 2024/017 du 23 décembre 2024 ; entrée en vigueur effective le 23 juin 2026 après un moratoire de 18 mois ; création d'une Autorité de protection (APDP) ; consentement préalable ; protection renforcée des données sensibles (religion, politique, santé) ; contrôle des transferts hors du pays ; sanctions pénales et amendes | [S8] | Formalités auprès de l'APDP, durée de conservation, sous-traitants (hébergement, e-mailing, n8n), transferts internationaux : **À compléter** |
| **Réseaux sociaux et ordre public** | Le MINAT et le CNC ont annoncé en 2025 une surveillance des discours séditieux et de la désinformation ; en 2018, près de 500 jeunes internautes avaient été interpellés pour propagation de fausses informations (selon le ministre) | [S12] | Textes pénaux applicables (cybercriminalité, diffamation, incitation à la haine) : **À compléter** |
| **Coupures d'internet** | Perturbations d'internet constatées en octobre 2025 ; coupure de 2017 dans les régions anglophones | [S12] | Plan de continuité : voir sections 3 et 8 |
| **Règles des plateformes** | TikTok interdit la publicité politique ; Meta exige autorisation et mention « Paid for by » ; TikTok limite les API non auditées | [S14] [S16] | Règles applicables au Cameroun : **À compléter** |

**Checklist de conformité avant le lancement**

- [ ] Avis juridique écrit sur la propagande en ligne et le calendrier.
- [ ] Contrat type avec chaque client (rôles : le client est responsable du traitement ; le prestataire est sous-traitant) ⚖️.
- [ ] Politique de confidentialité et mentions de consentement (site, formulaires, groupes, application).
- [ ] Registre des traitements et des sous-traitants.
- [ ] Procédure de réponse aux demandes d'accès, de rectification et d'opposition.
- [ ] Hébergement et transferts documentés.
- [ ] Charte éditoriale (aucune désinformation, aucun faux compte).
- [ ] Mentions « Paid for by » et autorisations d'annonceur lorsque requis.

---

## 8. Rétroplanning proposé

> Proposition de travail, à valider avec le client. Seuls les dates du scrutin et de la campagne officielle sont sourcées [S1] [S2].

| Période | Objectifs | Livrables |
|---|---|---|
| **16-30 novembre 2026** | Cadrage et conformité | Avis juridique, contrat type, charte, noms de domaine, comptes officiels, identité visuelle |
| **1er-15 décembre** | Fondations | Site v1 (FR/EN), formulaire, newsletter, pages sociales créées, calendrier éditorial |
| **16-31 décembre** | Automatisation et contenus | Workflows n8n A à E testés, premières vidéos en lot, groupes WhatsApp/Telegram ouverts avec règles |
| **1er-22 janvier 2027** | Montée en puissance avant la campagne | Stock de contenus, prototype d'application testé, formation des équipes, plan de repli (SMS, radio) |
| **23 janvier-6 février** | **Campagne officielle** | Publication quotidienne, débats en ligne, veille et réponse aux rumeurs, reporting hebdomadaire |
| **6-7 février** | Veille du scrutin et jour du vote | Respect des règles du jour du scrutin ⚖️ ; remontées internes des délégués (si prévu) ; veille des fausses informations |
| **Après le 7 février** | Bilan | Rapport de campagne, plan de suppression ou de conservation des données selon les consentements |

---

## 9. Sources

> Dates : date de publication lorsqu'elle figure sur la page ; sinon date de consultation (16 novembre 2026).

| Réf. | Source | Date | URL |
|---|---|---|---|
| S1 | AllAfrica, « Cameroun : le calendrier électoral se précise » (campagne du 23 janvier au 6 février 2027) | 12 novembre 2026 | https://fr.allafrica.com/stories/202611120256.html |
| S2 | Xinhua / Quotidien du Peuple, « Le Cameroun fixe ses élections législatives et municipales au 7 février 2027 » | 10 novembre 2026 | http://french.people.com.cn/Afrique/n3/2026/1110/c96852-20517316.html |
| S3 | Cameroun24, « C'est officiel : le Cameroun votera le 7 février 2027 pour ses députés et ses maires » | novembre 2026 | https://cameroun24.net/article-amp/76850-cest-officiel-le-cameroun-votera-le-7-fevrier-2027-pour-ses-deputes-et-ses-maires.html |
| S4 | Journal du Cameroun, « Double scrutin 2027 : 10 626 conseillers et 360 députés » | 11 novembre 2026 | https://fr.journalducameroun.com/double-scrutin-2027-10-626-conseillers-et-360-deputes-la-plus-grande-bataille-electorale-du-cameroun/ |
| S5 | Journal du Cameroun, « Double scrutin du 7 février 2027 : voici ce que dit le Code électoral » | novembre 2026 | https://fr.journalducameroun.com/?p=459739 |
| S6 | APA News, convocation des législatives et municipales (résultats de 2020 : 152 sièges sur 180 pour le RDPC) | novembre 2026 | https://fr.apanews.net/?p=333329 |
| S7 | Camer.be, « Issa Tchiroma appelle l'opposition à boycotter les législatives et municipales du 7 février 2027 » | 13 novembre 2026 | https://www.camer.be/actualites/politique/cameroun-issa-tchiroma-appelle-lopposition-a-boycotter-les-legislatives-et-municipales-du-7-fevrier-2027 |
| S8 | Loi n° 2024/017 du 23 décembre 2024 : (a) Droit-Médias-Finance, « La loi sur la protection des données à caractère personnel entre en vigueur ce 23 juin 2026 » ; (b) Digital Business Africa, « L'Autorité de protection des données à caractère personnel créée » ; (c) Digital Business Africa, adoption du projet de loi (droit d'opposition, prospection directe) ; (d) 237online, « La révolution digitale débarque avec une loi musclée sur les données personnelles » | 2024-2026 | (a) https://droitmediasfinance.com/index.php/actualites/droit-tech-fintech/1297-cameroun-la-loi-sur-la-protection-des-donnees-a-caractere-personnel-entre-en-vigueur-ce-23-juin-2026 ; (b) https://www.digitalbusiness.africa/cameroun-lautorite-de-protection-des-donnees-a-caractere-personnel-creee/ ; (c) https://www.digitalbusiness.africa/cameroun-lassemblee-nationale-adopte-le-projet-de-loi-relatif-a-la-protection-des-donnees-a-caractere-personnel/ ; (d) https://www.237online.com/cameroun-la-revolution-digitale-debarque-avec-une-loi-musclee-sur-les-donnees-personnelles/ |
| S9 | Journal du Cameroun, « 369 partis politiques sur la scène » ; Cameroon Tribune, « Législatives, municipales : les partis intensifient leurs préparatifs » (plus de 360 partis légalisés) | 2023-2025 | https://fr.journalducameroun.com/cameroun-presidentielle-2025-369-partis-politiques-sur-la-scene/ ; https://cameroon-tribune.cm/articles/11559/fr/details_2 |
| S10 | DataReportal, « Digital 2027 : Cameroon » | octobre 2026 (données) | https://datareportal.com/reports/digital-2027-cameroon |
| S11 | NapoleonCat, « Facebook users in Cameroon » | septembre 2026 | https://napoleoncat.com/stats/facebook-users-in-cameroon/ |
| S12 | Désinformation, surveillance et coupures autour de la présidentielle 2025 : AllAfrica (MINAT, 25 juillet 2025) https://fr.allafrica.com/stories/202507260088.html ; Digital Business Africa (16 juillet 2025) https://www.digitalbusiness.africa/presidentielle-2025-au-cameroun-paul-atanga-nji-promet-une-traque-des-discours-seditieux-sur-les-reseaux-sociaux-et-dans-les-medias-video/ ; AllAfrica (26 septembre 2025, réseau de faux résultats) https://fr.allafrica.com/stories/202509260675.html ; AllAfrica (13 octobre 2025) https://fr.allafrica.com/stories/202510140094.html ; Osiris / Digital Business Africa (23 octobre 2025, perturbations d'internet) https://www.osiris.sn/presidentielle-cameroun-graves-perturbations-d-internet-a-quelques-jours-de-la.html | 2025 | voir colonne précédente |
| S13 | Documentation n8n : Facebook Trigger et WhatsApp Trigger | consultée le 16 novembre 2026 | https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.facebooktrigger.md ; https://docs.n8n.io/integrations/builtin/trigger-nodes/n8n-nodes-base.whatsappTrigger/ |
| S14 | TikTok for Developers, « Content Sharing Guidelines » (client non audité : 5 utilisateurs/24 h, publications privées ; plafond d'environ 15 publications/jour par créateur) | consultée le 16 novembre 2026 | https://developers.tiktok.com/docs/en/content-sharing-guidelines |
| S15 | Documentation Postiz (TikTok, restrictions avant audit) ; Blotato (API de publication TikTok via une application déjà auditée ; déclaration des contenus générés par IA). Cités à titre d'exemples d'outils : **aucune recommandation commerciale** | 2026 | https://docs.postiz.com/self-host/providers/tiktok ; https://www.blotato.com/api/tiktok |
| S16 | Meta, politique « Ads about Social Issues, Elections or Politics » ; TikTok Newsroom (interdiction de la publicité politique, 22 octobre 2025) | 2025-2026 | https://transparency.meta.com/en-us/policies/ad-standards/SIEP-advertising/SIEP ; https://newsroom.tiktok.com/tanzania-election-newsroom?lang=en-ZA |
| S17 | Inside Indonesia (Ross Tapsell, « The great rebrand » et « Strategies of seduction on social media », éd. oct-déc 2024) ; Global Voices (17 septembre 2024) ; Fair Observer (23 octobre 2025) | 2024-2025 | https://www.insideindonesia.org/editions/edition-158-oct-dec-2024/the-great-rebrand ; https://globalvoices.org/2024/09/17/lessons-from-indonesias-2024-election-social-media-censorship-and-youth-vote/ |
| S18 | Rest of World, « India elections AI content » (2024) ; Harvard Political Review, « AI deepfakes India election » ; Al Jazeera (20 février 2024) ; Schneier on Security (juin 2024) | 2024 | https://restofworld.org/2024/india-elections-ai-content ; https://theharvardpoliticalreview.com/ai-deepfakes-india-election/ ; https://www.aljazeera.com/news/2024/2/20/deepfake-democracy-behind-the-ai-trickery-shaping-indias-2024-elections ; https://www.schneier.com/blog/archives/2024/06/ai-and-the-indian-election.html |
| S19 | Nigeria : Techeconomy (19 janvier 2023, Obidient Townhall) https://techeconomy.ng/obidient-townhall-app-what-you-should-know/ ; Legit.ng (février 2023, application de suivi des votes) https://www.legit.ng/politics/1521300-to-forestall-electoral-malpractices-group-unveils-miracle-app-protect-peter-obis-votes ; Australian Outlook (technologies de 2023) https://www.internationalaffairs.org.au/australianoutlook/how-stakeholders-are-creatively-deploying-technologies-for-nigerias-2023-elections/ ; Al Jazeera (13 avril 2023) https://www.aljazeera.com/features/2023/4/13/obi-voters-in-nigeria-cry-fraud-struggle-to-keep-hope-alive ; ThisDay (27 août 2026, Obidient Connect) https://www.thisdaylive.com/2026/08/27/odibo-obidient-connect-is-grassroots-machine-that-ll-turn-passion-into-victory-in-2027/ | 2023-2026 | voir colonne précédente |
| S20 | Sénégal : AllAfrica (28 décembre 2025, « Comment la communication digitale a porté la résistance de Pastef ») https://fr.allafrica.com/stories/202512280222.html ; Carnegie Endowment (avril 2024) https://carnegieendowment.org/india/research/2024/04/senegal-from-constitutional-crisis-to-democratic-restoration | 2024-2025 | voir colonne précédente |
| S21 | ThemeForest, catégorie « Political » (prix constatés) https://themeforest.net/category/wordpress/nonprofit/political?term=code ; WordPress.org, thème « Political Campaign » https://en-gb.wordpress.org/themes/political-campaign/ ; InstaWP, comparatif de thèmes politiques https://instawp.com/best-poltical-compaign-wordpress-themes-compared ; Rometheme, kit « Dallas » https://rometheme.net/?p=10727 | 2025-2026 | voir colonne précédente |
| S22 | Code électoral du Cameroun (ACE Project / Electionpassport, loi du 13 avril 2012) https://aceproject.org/ero-en/regions/africa/CM/cameroon-electoral-code-of-13-april-2012 ; Cameroon Tribune (27 février 2023, règles de campagne, art. 91) https://cameroon-tribune.cm/article.html/55415/fr.html/details_2 ; EcoMatin (financement de campagne, art. 276 ; levée de fonds par mobile money) https://ecomatin.net/financement-de-campagne-questions-et-silences-sur-lorigine-des-fonds | 2012-2025 | voir colonne précédente |
| S23 | MémoireOnline, mémoire universitaire sur la candidature en droit électoral camerounais (propagande sur les réseaux sociaux et financement privé). **Source académique d'étudiant : à utiliser avec prudence** | non daté | https://www.memoireonline.com/02/22/12609/m_La-problmatique-de-la-candidature-en-droit-lectoral-camerounais33.html ; https://www.memoireonline.com/02/22/12609/m_La-problmatique-de-la-candidature-en-droit-lectoral-camerounais35.html |
| S24 | Hilltop Voices (juillet 2026), statistiques sociales du Cameroun citant DataReportal, NapoleonCat, GSMA et ANTIC | juillet 2026 | https://www.hilltopvoices.com/2026/07/cameroons-social-media-boom-reshapes.html |
| — | Document fourni par le client : « Députés de la 10e législature 2020-2025 » (Secrétariat général du RDPC) | 2020 | Fichier PDF du projet |

### Limites de ce document

- Aucun tarif en FCFA, aucun coût d'hébergement, aucune durée de développement ni d'audit n'a été trouvé dans les sources : ces éléments sont marqués **À compléter**.
- Les articles de presse cités rapportent des faits d'actualité en évolution rapide (listes de candidats, positions des partis, règles d'ELECAM). Revérifier avant diffusion.
- Aucune coordonnée (adresse, téléphone) de prospect n'est fournie : elles doivent être collectées selon la méthode de la section 5.
