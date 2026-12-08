cree en html, css, javascript une section "PARTICIPER",
=== PALETTE ET THÈMES (variables CSS) ===
Couleurs imposées (identiques dans les deux thèmes) :
  --primary:   #30B155
  --secondary: #79CE67
  --tertiary:  #C2DD6C
  --accent:    #FFE3B3
Thème clair (par défaut, sur :root) :
  fond #F3F8F0, surfaces #FFFFFF / #EDF4EA / #E3EEDF, bordures #DBE8D6 / #C6DCC0, texte #17251B, texte atténué #5B6B60.
  Vert de texte lisible : --primary-fort: #1F7A3D.
Thème sombre (attribut data-theme="dark" sur <html>) :
  fond #0B1310, surfaces #111C16 / #17251D / #1E3026, bordures #24382C / #33503D, texte #E7F1E8, texte atténué #93A99A.
  --primary-fort: #79CE67.
Le body a un fond en deux radial-gradients subtils (teintes vertes) + couleur de fond.
Utiliser color-scheme: light / dark.

===DESIGN ET FONCTIONNEMENT===
- divise en 3 parties (1/5, 2/5, 2/5)
- 1/5: formulaire horizontal (obligatoire avant envoi): nom et prenoms, region, ville, telephone, email. case a cocher: je consent aux regles....
- 2/5: 3 questions avec case a cocher oui et non
      - avez-vous voter a la derniere election presidentielle?
      - avez-vous une carte electorale?
      - etes-vous encarte dans un parti?
- 2/5: 3 questions
  - souhaitez-vous participer a ma campagne? cases a cocher: millitant, scrutateur, benevole, non
  - Quel sujet vous preoccupe le plus pour cette campagne? cases a cocher: sante, education, economie, emploi
  - D'apres vous, wue dois-je ameliorer dans ma campagne? input max 25 caracteres.
