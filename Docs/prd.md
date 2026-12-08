# PRD — Site web, gestion des réseaux sociaux et prototype d'application mobile
## Législatives et municipales du 7 février 2027 (Cameroun)

> Source unique : « Plan d'accompagnement numérique — version de travail du 16 novembre 2026 » (ci-après « la source »). Les références [S1]… renvoient à la section « Sources » de la source.
> Légende : **[Source]** = exigence explicite de la source ; **À compléter** = information absente de la source (ne pas inventer) ; **⚖️** = point à valider par un juriste camerounais (la source précise qu'elle ne constitue pas un avis juridique).
> Les exigences conservent les identifiants de la source (F1–F10). Les autres identifiants (O, SM, M, NF, C, A) ont été ajoutés pour référencer les lignes ; ils ne changent pas le contenu.
> Les fichiers de référence (maquettes landing et dashboard) n'ont servi qu'à affiner la formulation et la vérifiabilité. Aucune exigence n'en est reprise.

---

## 1. Contexte

| Élément | Information | Réf. |
|---|---|---|
| Scrutin | Dimanche 7 février 2027, législatives et municipales le même jour | [S2] [S3] |
| Décret de convocation | Signé le 9 novembre 2026 (décret n° 2026/345 selon un média) | [S3] |
| Horaires des bureaux de vote | 8h–18h (selon un média ; à confirmer auprès d'ELECAM) | [S3] |
| Campagne officielle | 23 janvier au 6 février 2027 à minuit | [S1] |
| Enjeu | 360 députés (titulaires et suppléants), 10 626 postes de conseillers municipaux | [S4] |
| Dépôt des candidatures | ELECAM dispose de 15 jours pour recevoir les dossiers ; dépôt à l'agence départementale ou à la Direction générale des élections (art. 164-1) | [S5] |
| Contexte politique | Appel au boycott d'Issa Tchiroma Bakary (13 nov. 2026) ; le RDPC a lancé ses investitures le même jour | [S7] |

**Public en ligne** (DataReportal, NapoleonCat) : 14,3 M d'utilisateurs d'internet (oct. 2026) ; 6,10 M d'identités actives sur les réseaux sociaux (19,8 % de la population) ; 6 844 400 utilisateurs Facebook (21,9 %), 25-34 ans en première tranche d'âge, 57,8 % d'hommes. Répartition TikTok / YouTube / Instagram / WhatsApp : **À compléter**.

**Implication produit [Source]** : la majorité des électeurs n'est pas active sur les réseaux sociaux. Un dispositif uniquement numérique touche surtout des urbains de 18-34 ans. Il doit être complété par du SMS, de la radio, du contact de terrain et des relais locaux.

## 2. Objectifs

| ID | Objectif [Source §2.1] |
|---|---|
| O1 | Présenter le candidat et sa liste, son programme et son agenda |
| O2 | Collecter, **avec consentement**, des contacts (newsletter, adhésion, soutien) |
| O3 | Alimenter les réseaux sociaux et les groupes de discussion |
| O4 | Servir de référence unique contre les fausses informations (« source officielle ») |

**Indicateurs de succès** [Source §2.1] : nombre d'abonnés newsletter, taux de remplissage du formulaire, visites mobiles, trafic issu de WhatsApp et Facebook. **Cibles chiffrées : À compléter** (à fixer avec le client).

## 3. Périmètre

### 3.1 Dans le périmètre (source)
1. **Site web** informatif, léger, bilingue FR/EN, avec newsletter et formulaire de contact / adhésion (§4 du présent PRD).
2. **Gestion des réseaux sociaux avec automatisation n8n** : planification, publication, collecte, reporting, avec validation humaine (§5).
3. **Groupes de discussion et débats en ligne** (§5.4).
4. **Prototype de l'application mobile** « Ma Circonscription » (nom provisoire), sous forme de maquettes d'interface (§6).
5. **Règles de sobriété visuelle** (§7.1) et **conformité** (§8).

### 3.2 Hors périmètre / à ne pas fournir [Source §6.4]
- Faux comptes, bots, commentaires achetés, campagnes de dénigrement, deepfakes non étiquetés ou non autorisés.
- Fichiers de numéros achetés ou « scrapés ».
- Publication anticipée de résultats.
- Tout service qui contourne les règles des plateformes ou la loi électorale.
- Amplification artificielle de quelque nature que ce soit (principe 0.4 de la source).

### 3.3 Présent dans la source mais non retenu comme exigence produit
- §5 (méthodologie de prospection) et §6 (opportunités de revenus) : démarche commerciale, pas exigences produit.
- Catalogue §6.2 : seuls les services 1, 2 et 3 (identité numérique, vidéos courtes, automatisation n8n) correspondent à un produit spécifié dans la source. Les autres services sont des opportunités sans spécification fonctionnelle : **non spécifiés**.
- §8 (rétroplanning) : repris uniquement en §9 comme jalons de travail non validés.

## 4. Utilisateurs cibles

| Persona [Source §2.2] | Besoin | Parcours clé |
|---|---|---|
| Électeur curieux (18-35 ans, mobile) | Comprendre vite ce que propose le candidat | Accueil → Programme → Partager sur WhatsApp |
| Électeur local (circonscription) | Savoir ce qui est prévu pour sa commune | Accueil → Ma circonscription → Agenda |
| Sympathisant | Rester informé, aider | Newsletter / Formulaire d'adhésion |
| Journaliste, observateur | Contacter l'équipe, télécharger le programme | Presse → Contact (voir ambiguïté A-4) |
| Diaspora | Suivre et soutenir | Accueil → Newsletter → Contact |

**Utilisateurs internes** [Source] : équipe non technique du client (F1) ; rôles de back-office : administrateur, éditeur, relecteur (F10) ; « une personne côté client valide et publie » les contenus sociaux (§3.3 étape 13).

## 5. Exigences fonctionnelles

### 5.1 Site web

**Arborescence [Source §2.3]** : Accueil · Le candidat / La liste (biographie, équipe, suppléants) · Programme (par thème : emploi, santé, éducation, infrastructures, décentralisation…, avec téléchargement PDF) · Ma circonscription (carte, communes, priorités locales) · Actualités (articles courts) · Agenda (réunions, meetings, débats en ligne) · Médias (vidéos, galerie photos, communiqués) · Débats en ligne (calendrier + replays) · Newsletter (inscription) · Rejoindre / Contact (adhésion, bénévolat, question) · Questions fréquentes (comment voter : liens vers ELECAM uniquement) · Transparence (origine et usage des fonds, si applicable) · Légal (mentions, confidentialité, cookies, conditions).

| ID | Exigence [Source §2.4] | Priorité | Vérification |
|---|---|---|---|
| F1 | Pages de l'arborescence, éditables sans code par une équipe non technique | Obligatoire | Un éditeur modifie le texte d'une page et le publie sans intervention technique |
| F2 | Version française et anglaise (pays officiellement bilingue ; deux régions majoritairement anglophones) | Obligatoire | Chaque page existe en FR et EN ; bascule de langue disponible |
| F3 | **Newsletter** : formulaire (e-mail, prénom, circonscription, case de consentement **non pré-cochée**), double confirmation par e-mail, lien de désinscription dans chaque envoi | Obligatoire | Inscription → e-mail de confirmation reçu → statut « confirmé » ; case non pré-cochée ; lien de désinscription présent dans un envoi test |
| F4 | **Formulaire de contact / adhésion** : champs minimaux (nom, e-mail ou téléphone, commune, message, consentement explicite), protection anti-spam, accusé de réception automatique | Obligatoire | Envoi test → accusé de réception reçu ; aucun champ hors liste ; envoi refusé sans consentement |
| F5 | Partage en un clic vers WhatsApp, Facebook, X, Telegram ; boutons de suivi des pages sociales | Obligatoire | Chaque bouton ouvre le partage de la plateforme avec l'URL de la page |
| F6 | Agenda avec ajout au calendrier et liens vers les diffusions en direct | Recommandé | Un événement s'exporte vers un calendrier ; le lien live s'ouvre |
| F7 | Moteur de recherche interne simple | Optionnel | — |
| F8 | Version « légère » (pages texte ≤ quelques centaines de Ko) pour réseaux lents ; **cible chiffrée : À compléter** | Obligatoire | Poids mesuré d'une page texte comparé à la cible, une fois celle-ci fixée |
| F9 | Page de rapport « signaler une fausse information » liée au client (voir ambiguïté A-5) | Recommandé | — |
| F10 | Back-office : rôles (administrateur, éditeur, relecteur) et journal des modifications | Obligatoire | Chaque rôle est assignable ; une modification apparaît dans le journal |

**Modèle de données minimal** : voir `architecture.md` §5.

### 5.2 Exigences non fonctionnelles [Source §2.5]

| ID | Domaine | Exigence minimale | Vérification |
|---|---|---|---|
| NF1 | Performance | Mobile-first ; images compressées (WebP) ; mise en cache ; pas de vidéo en lecture automatique ; budgets de performance : **À compléter** | Audit mobile ; absence d'autoplay vidéo |
| NF2 | Sécurité | HTTPS, mises à jour automatiques, sauvegardes quotidiennes externes, 2FA pour l'administration, protection contre spam et force brute | Certificat actif ; 2FA exigée à la connexion admin ; sauvegarde restaurée avec succès (A4) |
| NF3 | Disponibilité | Hébergement avec supervision ; plan de repli en cas de pic de trafic ; cible de disponibilité : **À compléter** | — |
| NF4 | Hébergement | Choix Cameroun / hors Cameroun ; ⚖️ la loi n° 2024/017 encadre les transferts hors du territoire et prévoit des mesures de souveraineté des données [S8] ; coûts : **À compléter** | Décision documentée (voir A-1) |
| NF5 | Données | Minimisation, registre des traitements, durée de conservation définie, droits d'accès et d'opposition respectés [S8] | Registre existant ; procédure de réponse aux demandes de droits |
| NF6 | Accessibilité | Contraste suffisant, textes alternatifs, navigation clavier | Contrôle contraste ; alt sur chaque image ; parcours clavier complet |
| NF7 | SEO | Titres et balises propres, plan de site, balises de partage (Open Graph) pour WhatsApp et Facebook | Aperçu de partage correct sur WhatsApp et Facebook |
| NF8 | Mesure d'audience | Outil respectueux de la vie privée (**À compléter** : solution à choisir) | — |
| NF9 | E-mailing | Service d'envoi avec authentification du domaine (SPF, DKIM, DMARC) ; fournisseur : **À compléter** | SPF, DKIM, DMARC valides sur le domaine d'envoi |

### 5.3 Critères d'acceptation du site [Source §2.8]

| ID | Critère |
|---|---|
| A1 | Un électeur atteint le programme et le partage depuis un téléphone en « moins de 3 actions » (voir ambiguïté A-2) |
| A2 | L'inscription à la newsletter exige une confirmation par e-mail et enregistre la preuve de consentement |
| A3 | Le site est publié en français et en anglais avant le 23 janvier 2027 |
| A4 | Le client dispose d'une sauvegarde restaurable **testée** |

## 6. Gestion des réseaux sociaux avec automatisation (n8n)

**Principes [Source §3]** : automatiser la planification, la publication, la collecte et le reporting ; garder un humain dans la boucle pour valider **chaque** contenu politique ; ne jamais automatiser de faux comptes, de commentaires artificiels ni de messages de masse sans consentement.

| ID | Exigence fonctionnelle | Réf. source |
|---|---|---|
| SM1 | **Publication planifiée** : lecture du calendrier éditorial (contenus « Validé » dont la date est échue), publication par plateforme, mise à jour du statut (« Publié » + lien), alerte immédiate en cas d'erreur | Workflow A |
| SM2 | **Contrôle humain** : alerte d'approbation (Telegram / e-mail) avant la publication ; validation du format (longueur, hashtags, mentions légales) | §3.2 |
| SM3 | **Collecte** : enregistrement des messages et commentaires (Facebook/Instagram, WhatsApp, Telegram), normalisation, classification (question / soutien / critique / alerte), alerte si mot-clé sensible (violence, rumeur, résultats) | Workflow B |
| SM4 | **Newsletter et formulaire** : enregistrement avec preuve de consentement, e-mail de confirmation, ajout à la liste après confirmation | Workflow C |
| SM5 | **Veille et alertes** : mots-clés (nom du candidat, circonscription, termes sensibles) → alerte à l'équipe pour réponse rapide aux fausses informations | Workflow D |
| SM6 | **Reporting hebdomadaire** : portée, abonnés, clics, envoyé au client | Workflow E |
| SM7 | **Interrupteur d'arrêt** par client suspendant toutes les publications en un clic | §3.4 |
| SM8 | **Journalisation** de chaque publication (qui a validé, quand) | §3.4 |
| SM9 | Aucun contenu généré par IA sans relecture humaine ; étiquetage des contenus IA lorsque la plateforme l'exige (TikTok exige une déclaration) | §3.4 |
| SM10 | Pas de collecte de données personnelles non nécessaires dans les groupes et commentaires ⚖️ | §3.4 |
| SM11 | Respect des limites de fréquence des API ; éviter le spam, source de blocage de compte | §3.4 |
| SM12 | Procédure d'urgence écrite (qui peut tout arrêter) ; une personne côté client valide et publie | §3.3 étape 13 |
| SM13 | **Plan de repli** en cas de coupure ou blocage d'API : publication manuelle, SMS, radio | §3.3 étape 14 |
| SM14 | Comptes au nom du parti/candidat, **jamais** du prestataire ; un identifiant n8n par plateforme et par client ; comptes distincts par client | §3.3 étapes 3, 5 |

**Calendrier éditorial** (colonnes imposées) : id, date/heure, plateforme, langue, texte, lien média, hashtags, statut (« À valider » → « Validé » → « Publié »), validateur, mentions légales.

**Publicité [Source]** : TikTok interdit la publicité politique payante (TikTok : organique uniquement). Meta l'autorise avec autorisation de l'annonceur et mention « Paid for by » (exigences pour le Cameroun : **À compléter**).

### 6.1 Groupes de discussion et débats en ligne [Source §3.5]

| Canal | Règles |
|---|---|
| WhatsApp (groupes, chaînes) | Consentement explicite pour ajouter une personne ; ne jamais ajouter sans accord ; règles de modération affichées ; un administrateur par commune. Conditions d'envoi et modèles de messages WhatsApp Business : **À compléter** |
| Telegram | Canal en lecture seule + groupe modéré |
| Facebook | Groupes par circonscription, lives ; modération active, charte de conduite |
| Débats en ligne (live Facebook/YouTube) | Modérateur neutre ; questions envoyées à l'avance ; sous-titres FR et EN ; ⚖️ compatibilité avec le calendrier de campagne à vérifier |

## 7. Prototype de l'application mobile

**Nature [Source §4]** : ensemble d'**images d'interface** (maquettes de rendu) générées par prompts Leonardo.ai. Ce n'est **pas** une application fonctionnelle. Format 9:16 vertical.

**Nom provisoire** : « Ma Circonscription ». **Objectif** : informer les électeurs, recruter et animer les bénévoles, partager le programme, rappeler les événements.

| ID | Fonction / écran [Source §4.1] |
|---|---|
| M1 | Accueil : candidat, prochaine actualité, boutons rapides |
| M2 | Programme : thèmes sous forme de cartes |
| M3 | Agenda : calendrier et lives |
| M4 | Actualités : fil d'actualités |
| M5 | Bénévoles : inscription et missions |
| M6 | Débats : questions et résultats d'enquêtes rapides |
| M7 | Notifications : préférences et consentements |
| M8 | Espace militant : tableau de bord d'objectifs (hors public) |

La source fournit 10 prompts d'écrans (accueil, programme, profil candidat, agenda, actualités, inscription bénévole, débats, notifications et consentements, espace militant, onboarding). **Le profil du candidat (écran 3) et l'onboarding (écran 10) n'ont pas de ligne dans le tableau des fonctions** (voir A-6).

**Contraintes du prototype [Source]**
- Candidat, parti et logo **fictifs** (« Candidat Exemple ») à remplacer par ceux du client ; jamais le drapeau ni les symboles d'État.
- Écrans générés « sans texte lisible » ; textes réels ajoutés ensuite dans Figma (FR/EN).
- Suite prévue : import dans Figma → reconstruction avec de vrais composants → prototype cliquable testé avec 5 à 10 utilisateurs.
- Mode de livraison (PWA ou application native) : **À compléter** (budget et calendrier).
- Application collectant des données : consentement explicite, politique de confidentialité, hébergement conforme ⚖️.
- Écran Notifications : sélecteur de langue FR/EN, boutons « télécharger mes données » et « supprimer mes données ».
- Écran Espace militant : aucune donnée personnelle affichée, pas de classement des personnes.
- Paramètres Leonardo.ai (modèle, ratio, nombre d'images, mode) : **À compléter**.

### 7.1 Règles de sobriété visuelle [Source §1.3]
- 2 couleurs maximum + 1 neutre ; reprendre la charte officielle du parti si elle existe, sans copier le drapeau ni les symboles d'État.
- Une police pour les titres, une pour le texte ; contraste élevé (petits écrans, soleil).
- Photos réelles du candidat et de sa circonscription plutôt que banque d'images.
- Mention obligatoire du parti et du candidat sur chaque visuel ⚖️.
- Formats : 1:1 (feed), 9:16 (TikTok, Reels, Stories, statut WhatsApp), 16:9 (YouTube, couverture Facebook).

## 8. Contraintes et conformité

| ID | Contrainte [Source] |
|---|---|
| C1 | **Neutralité de prestataire** : charte (pas de désinformation, faux comptes, contenu haineux) applicable à tous les clients ; politique de conflits d'intérêts à décider si plusieurs partis concurrents sont servis (étanchéité des données, équipes, comptes) |
| C2 | **Comptes officiels uniquement** ; aucune amplification artificielle (surveillance annoncée par le MINAT et le CNC en 2025) |
| C3 | **Résilience aux coupures** (perturbations d'internet signalées en octobre 2025) : canaux de repli SMS, radio, relais physiques |
| C4 | **Loi n° 2024/017** (en vigueur le 23 juin 2026) : consentement préalable, données sensibles (opinions politiques) protégées, droit d'opposition (dont prospection directe), contrôle des transferts hors du pays, Autorité de protection (APDP) |
| C5 | Contenus soumis au Code électoral (loi du 13 avril 2012) ; règles pour contenus **avant** l'ouverture de campagne et **le jour du scrutin** (silence électoral) : **À compléter** ⚖️ |
| C6 | Financement des campagnes (dont dons / mobile money) : **vérification juridique indispensable**, plafonds et déclarations **À compléter** ⚖️ |
| C7 | Ne pas publier de résultats avant les instances officielles |
| C8 | Règles des plateformes applicables au Cameroun : **À compléter** |
| C9 | Licences : conditions d'usage politique des modèles/templates, licence n8n pour usage commercial au profit de clients, licences d'images : **À compléter** avant achat/usage |

**Checklist de conformité avant lancement [Source §7]** : avis juridique écrit sur la propagande en ligne et le calendrier ; contrat type (client = responsable du traitement, prestataire = sous-traitant) ; politique de confidentialité et mentions de consentement (site, formulaires, groupes, application) ; registre des traitements et sous-traitants ; procédure d'accès/rectification/opposition ; hébergement et transferts documentés ; charte éditoriale ; mentions « Paid for by » et autorisations d'annonceur lorsque requis.

## 9. Jalons de travail de la source (non validés)

Dates **sourcées** : scrutin 7 février 2027 [S2] ; campagne officielle 23 janvier–6 février 2027 [S1]. Le rétroplanning ci-dessous est qualifié par la source de « proposition de travail, à valider avec le client » ; seuls les jalons touchant ces livrables sont repris.

| Période | Livrables concernés |
|---|---|
| 16-30 novembre 2026 | Avis juridique, contrat type, charte, noms de domaine, comptes officiels, identité visuelle |
| 1er-15 décembre | Site v1 (FR/EN), formulaire, newsletter, pages sociales, calendrier éditorial |
| 16-31 décembre | Workflows n8n A à E testés, premières vidéos en lot, groupes WhatsApp/Telegram ouverts avec règles |
| 1er-22 janvier 2027 | Stock de contenus, prototype d'application testé, formation des équipes, plan de repli |
| 23 janvier-6 février | Campagne : publication quotidienne, débats en ligne, veille, reporting hebdomadaire |
| 6-7 février | Respect des règles du jour du scrutin ⚖️ ; veille des fausses informations |
| Après le 7 février | Rapport de campagne ; suppression ou conservation des données selon les consentements |

## 10. Ambiguïtés et points non tranchés

| # | Point | Réf. source |
|---|---|---|
| A-1 | Hébergement Cameroun / hors Cameroun non décidé ; impact de la loi 2024/017 sur les transferts à confirmer ⚖️ | §2.5 |
| A-2 | « Moins de 3 actions » : strictement inférieur (2 au plus) ou « 3 au plus » ? | §2.8 |
| A-3 | F8 : « quelques centaines de Ko » sans cible ; budgets de performance, disponibilité, indicateurs de succès : tous **À compléter** | §2.4, 2.5 |
| A-4 | Le parcours « Presse → Contact » cite une page « Presse » absente de l'arborescence (qui a « Médias » avec communiqués) | §2.2, 2.3 |
| A-5 | F9 « page de rapport… liée au client » : sens de « liée au client » non précisé ; la page n'apparaît pas dans l'arborescence | §2.4 |
| A-6 | « Rejoindre / Contact » mentionne le bénévolat, mais F4 ne détaille pas de champs bénévolat ; profil candidat et onboarding de l'application sans ligne de fonction | §2.3, 2.4, 4 |
| A-7 | Agenda et Débats en ligne se recoupent dans l'arborescence (le calendrier des débats figure dans les deux) | §2.3 |
| A-8 | Palette : la source demande 2 couleurs + 1 neutre, tandis que les maquettes de référence utilisent 4 couleurs de marque (vert, vert clair, vert-jaune, pêche) ; la source prévoit aussi la charte officielle du parti | §1.3 |
| A-9 | Le dashboard de référence contient des modules absents de la source (participants, donateurs, actions terrain, carte) et suit des données sensibles (« encartés », carte électorale) ; la source classe une liste de personnes par appartenance politique comme **à haut risque** ⚖️. Ces modules ne sont pas retenus comme exigences | §5.5 |
| A-10 | Choix de plateforme du site (WordPress / statique + CMS léger / constructeur hébergé) non tranché ; voir `architecture.md` | §2.7 |
| A-11 | Livraison de l'application (PWA ou native) non décidée | §4.5 |
| A-12 | Le rétroplanning date du 16 novembre 2026 ; la source n'indique pas s'il a été ajusté depuis | §8 |
| A-13 | Un document « Proposition de projet numérique » (offre commerciale, 3 packs) figure au projet mais n'a pas été utilisé comme source ; il n'est pas toujours cohérent avec le plan (ex. il cite aussi le MRC et le PSG parmi les partis en lice) | — |
