```
Je veux que tu crées une page web complète en HTML, CSS et JavaScript (un seul fichier autonome, prêt à ouvrir dans un navigateur) contenant une section intitulée « MON ACTUALITÉ ».

Respecte strictement le système de couleurs et de thèmes suivant, défini avec des variables CSS.

Palette commune aux deux thèmes :
- --primary: #30B155
- --secondary: #79CE67
- --tertiary: #C2DD6C
- --accent: #FFE3B3

Thème clair (par défaut, sur :root) :
- fond : #F3F8F0
- surfaces : #FFFFFF, #EDF4EA, #E3EEDF
- bordures : #DBE8D6, #C6DCC0
- texte : #17251B
- texte atténué : #5B6B60
- --primary-fort : #1F7A3D (vert de texte lisible)

Thème sombre (activé par l'attribut data-theme="dark" sur <html>) :
- fond : #0B1310
- surfaces : #111C16, #17251D, #1E3026
- bordures : #24382C, #33503D
- texte : #E7F1E8
- texte atténué : #93A99A
- --primary-fort : #79CE67

Le body doit avoir un fond composé de deux radial-gradients subtils aux teintes vertes, posés au-dessus de la couleur de fond. Utilise `color-scheme: light` pour le thème clair et `color-scheme: dark` pour le thème sombre. Prévois un moyen simple de basculer entre les deux thèmes.

Structure et comportement de la section « MON ACTUALITÉ » :

- En-tête : le titre « MON ACTUALITÉ » à gauche, et un bouton « Tous les articles » tout à droite, sur la même ligne.
- Carrousel de 7 cards article au total. Chaque card est horizontale et contient : une image, un titre d'article, un texte lorem ipsum, et un bouton « Lire ». Environ 4 cards sont visibles à la fois sur grand écran, 3 sur écran plus étroit ; les autres défilent.
- Animation : défilement en boucle de droite à gauche, une card à la fois, avec une cadence de 5 secondes par card. La boucle doit se refermer proprement (la 7e card revient vers la 1re).
- Le bouton « Lire » ouvre une fenêtre modale affichant l'article correspondant (image, titre, contenu lorem ipsum plus développé), fermable par un bouton, par un clic sur le fond et par la touche Échap.
- Sous le carrousel, au centre, une flèche de navigation permettant de passer manuellement à la card suivante.

Contraintes :
- Code propre, commenté en français, sans dépendance externe ; les images peuvent être des placeholders générés ou des URL d'images libres.
- Le défilement doit se mettre en pause au survol du carrousel pour rester lisible.
- Design responsive et soigné, cohérent avec la palette verte imposée.
- Livre un seul bloc de code HTML complet contenant le CSS et le JavaScript.
```
