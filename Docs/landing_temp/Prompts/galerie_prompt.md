Tu es un développeur front-end senior spécialisé en interfaces web modernes, accessibles et responsives. Je te confie la création d'une section « GALERIE » complète, en un seul fichier HTML autonome (HTML, CSS et JavaScript), qui respecte strictement la charte graphique et le comportement décrits ci-dessous.

**Palette et thèmes (variables CSS)**

Définis les couleurs suivantes comme variables CSS, identiques dans les deux thèmes :
- `--primary: #30B155`
- `--secondary: #79CE67`
- `--tertiary: #C2DD6C`
- `--accent: #FFE3B3`

Thème clair (par défaut, sur `:root`) :
- fond `#F3F8F0`, surfaces `#FFFFFF` / `#EDF4EA` / `#E3EEDF`, bordures `#DBE8D6` / `#C6DCC0`, texte `#17251B`, texte atténué `#5B6B60`
- `--primary-fort: #1F7A3D` (vert de texte lisible)

Thème sombre (attribut `data-theme="dark"` sur `<html>`) :
- fond `#0B1310`, surfaces `#111C16` / `#17251D` / `#1E3026`, bordures `#24382C` / `#33503D`, texte `#E7F1E8`, texte atténué `#93A99A`
- `--primary-fort: #79CE67`

Le `body` présente un fond composé de deux `radial-gradient` subtils aux teintes vertes, posés sur la couleur de fond du thème. Utilise `color-scheme: light` pour le thème clair et `color-scheme: dark` pour le thème sombre.

Prévois un moyen simple de basculer entre les deux thèmes (bouton ou toggle), en appliquant l'attribut `data-theme` sur `<html>`.

**Contenu et design de la section**

- La section contient **5 photos** et un **titre** « Galerie ». Utilise des images libres de droits (par exemple des URL Unsplash ou Picsum) ; prévois un `alt` descriptif pour chacune.
- Ajoute des **flèches de navigation** gauche et droite sur les côtés du carrousel.
- Le carrousel défile **automatiquement de droite à gauche**, en affichant **une photo à la fois**. Les flèches permettent aussi de naviguer manuellement. Mets le défilement automatique en pause au survol ou au focus pour rester confortable à lire.

**Modal d'agrandissement**

- Un clic sur une photo l'ouvre en **modal agrandi**.
- Le modal comporte un **bouton de fermeture** ; un **clic en dehors de l'image** (sur le fond) ferme aussi le modal. La touche Échap doit également le fermer.
- Des **flèches de navigation** dans le modal permettent de parcourir **toutes les autres photos** de la galerie.

**Exigences techniques**

- Un seul fichier HTML autonome, prêt à être ouvert dans un navigateur, sans dépendance externe autre que les images.
- Code propre et commenté aux endroits clés ; le JavaScript est en vanille, sans framework.
- Design responsive (mobile et desktop) et accessible : boutons avec `aria-label`, navigation possible au clavier, rôle `dialog` pour le modal.
- Transitions douces, et respect de `prefers-reduced-motion` (désactiver le défilement automatique et les animations si l'utilisateur le demande).

Livre le fichier HTML complet, sans explication supplémentaire.
