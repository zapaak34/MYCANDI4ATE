 Voici un **prompt prêt à copier-coller**, utilisable quel que soit le langage ou le framework :

```text
Crée une barre d’annonces pour mon site web, inspirée du style Shopify, en utilisant le langage et le framework de mon projet. Si aucune technologie n’est précisée, utilise HTML, CSS et JavaScript natifs.

DESIGN
- Barre pleine largeur à placer au-dessus de l’en-tête du site.
- Aucun menu de navigation, logo, bouton de fermeture ou croix.
- Fond dégradé horizontal : #C2DD6C à gauche vers #79CE67 à droite.
- Texte vert très foncé #0B2A18, centré, avec une police sans-serif, taille 14 px et graisse 600.
- Petite icône devant chaque message, dans une pastille ronde de 26 px avec un fond #FFE3B3.
- Liens de la même couleur que le texte, soulignés en #30B155.
- Hauteur minimale d’environ 48 px, adaptable si le texte passe sur plusieurs lignes.

ANNONCES ET ANIMATIONS
Afficher un seul message à la fois, sans chevauchement ni défilement horizontal continu.

Créer six messages de démonstration, chacun avec une animation d’entrée différente :
1. « Livraison offerte dès 50 € d’achat » — glissement du bas vers le haut.
2. « Découvrez nos nouveautés » — fondu.
3. « -10 % avec le code BIENVENUE10 » — zoom léger.
4. « Explorez notre collection » — glissement depuis la droite vers le centre.
5. « Merci de votre visite ! » — bascule 3D autour de l’axe horizontal.
6. « Une question ? Contactez-nous » — révélation du centre vers les côtés.

- Ajouter des liens configurables aux messages 2, 4 et 6.
- Utiliser des animations fluides de 0,6 à 0,9 seconde.
- Changer d’annonce toutes les 4,5 secondes.
- Revenir à la première annonce après la dernière, en boucle.
- Rendre les messages, liens, animations et durées faciles à modifier.

BARRE DE PROGRESSION
- Placer une fine ligne de 3 px au bas de la barre d’annonces.
- Sa couleur doit être #FFB173.
- Attention : #FFB173 s’applique uniquement à cette ligne, pas au fond des annonces.
- Elle se remplit progressivement de gauche à droite pendant les 4,5 secondes.
- Lorsqu’elle est pleine, afficher l’annonce suivante et recommencer à zéro.
- Synchroniser précisément la progression et le changement d’annonce.
- Mettre en pause la progression et la rotation au survol et lorsque le focus clavier est dans la barre.
- À la reprise, continuer depuis la position atteinte, sans redémarrer.

RESPONSIVE ET ACCESSIBILITÉ
- Adapter la barre aux mobiles avec une taille de texte d’environ 13 px.
- Autoriser le retour à la ligne sans couper le texte.
- Rendre uniquement les liens du message actif accessibles au clavier.
- Prévoir un indicateur de focus visible.
- Masquer les icônes décoratives aux lecteurs d’écran.
- Respecter prefers-reduced-motion : supprimer les animations d’entrée et le mouvement visible de la progression, sans casser le fonctionnement.
- Ne pas imposer une lecture automatique de chaque annonce aux lecteurs d’écran.

LIVRABLE
Fournis le code complet prêt à intégrer, avec les instructions d’installation adaptées à la technologie choisie. N’ajoute pas de boutique complète ni de navigation. Évite les dépendances inutiles et précise que les offres affichées sont des exemples à adapter avant publication.
```
