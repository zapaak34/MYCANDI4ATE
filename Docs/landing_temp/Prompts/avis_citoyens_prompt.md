Tu es un développeur front-end senior spécialisé en HTML, CSS et JavaScript vanilla, avec un très bon sens du design visuel et de l'accessibilité. Ton travail : produire une section web complète, prête à être intégrée dans une page existante, qui présente des témoignages de citoyens soutenant une campagne politique.

**Objectif :** une section nommée « AVIS-CITOYENS » qui met en valeur l'adhésion et l'enthousiasme des citoyens envers ma campagne, à travers des captures réelles de publications de réseaux sociaux. Le visuel doit inspirer confiance et dynamisme.

**Contenu de la section**
- Un titre de section « AVIS-CITOYENS », suivi d'un sous-titre `h3` exactement libellé : « ce qu'ils pensent de ma campagne ».
- Un carrousel de témoignages. Chaque slide affiche une capture d'écran réaliste d'une publication de réseau social (style carte de post : avatar, nom, texte du témoignage, date, icônes d'interaction). Utilise des placeholders d'image clairement identifiables (par exemple `images/temoignage-01.png`) pour que je remplace les captures réelles, et rédige un texte de témoignage crédible et enthousiaste pour chaque slide.
- Le contenu doit transmettre l'adhésion et l'enthousiasme pour la campagne, sans être caricatural.

**Animation**
- Carrousel à défilement automatique, en boucle infinie, qui fait défiler les slides de gauche à droite.
- Mettre le défilement en pause au survol de la souris et à la prise de focus clavier, et proposer des contrôles précédent/suivant accessibles (boutons avec `aria-label`).
- Respecter `prefers-reduced-motion` : désactiver l'animation automatique si l'utilisateur le demande.

**Palette et thèmes (contrainte stricte, variables CSS)**
- Couleurs imposées, identiques dans les deux thèmes : `--primary: #30B155`, `--secondary: #79CE67`, `--tertiary: #C2DD6C`, `--accent: #FFE3B3`.
- Thème clair (par défaut, sur `:root`) : fond `#F3F8F0`, surfaces `#FFFFFF` / `#EDF4EA` / `#E3EEDF`, bordures `#DBE8D6` / `#C6DCC0`, texte `#17251B`, texte atténué `#5B6B60`, `--primary-fort: #1F7A3D`.
- Thème sombre (attribut `data-theme="dark"` sur `<html>`) : fond `#0B1310`, surfaces `#111C16` / `#17251D` / `#1E3026`, bordures `#24382C` / `#33503D`, texte `#E7F1E8`, texte atténué `#93A99A`, `--primary-fort: #79CE67`.
- Le `body` reçoit un fond composé de deux `radial-gradient` subtils aux teintes vertes, posé sur la couleur de fond du thème.
- Déclarer `color-scheme: light` et `color-scheme: dark` selon le thème.
- Tous les styles passent par ces variables CSS ; aucune couleur en dur hors de cette palette.

**Livrables attendus**
- Un fichier HTML complet, un bloc CSS (variables et styles) et un bloc JavaScript (carrousel) : le code doit être fonctionnel tel quel.
- Un bouton ou un petit mécanisme permettant de basculer entre thème clair et sombre pour démontrer les deux thèmes.
- Un rendu responsive (mobile et desktop) et une structure sémantique propre.

Écris le code complet, sans omettre de parties.
