# mp3 ledger — demo parti MP3 (palette Jaune fort / Vert / Rouge)
Base: structure PURS validée (copie 1:1 landing 43 + dashboard 3 = 46 fichiers), recolorée PURS→MP3.
Task 1: copie 46 fichiers, images+JSON byte-identiques (diff -r OK)
Task 2: dict colis-mode single-pass hex (22 entrées) + rgba (borders/alpha préservés) sur les 7 fichiers code
Task 3: retouches rôles landing (title-grad #FACC15→#16A34A→#DC2626 / clair #CA8A04→#15803D→#B91C1C, announce idem, inks boutons #1A1202 sur jaune, support-text clair #FACC15, footer theme-aware)
Task 4: retouches dashboard (--on-primary #1A1202, --tertiary #DC2626, --accent #FDE047, --danger-soft rouge #F87171/.14/.26/.55, charts/map distincts)
Task 5: node --check x2 OK, accolades 844/844, 117/117, 4/4, 388/388, 541/541, 1140/1140, 5/5, 46 fichiers, images/JSON identiques

Ruling: base = PURS (règles AA déjà arbitrées) plutôt que source brute ; remap des rôles PURS→MP3.
Ruling: #1D4ED8→#FACC15, #38BDF8→#16A34A, #FACC15→#DC2626, #1E40AF→#CA8A04, #0284C7/#0369A1→#15803D, #B45309/#CA8A04(texte clair)→#A16207, #92400E→#B91C1C
Ruling: bgs sombres verts→#12120A/#1C1C10 ; crème clair→#FFFDF3/#FFFFFF ; muted #B5B598/#6B6A4E ; text #FBFBF2/#1A1202
Ruling: rgba(56,189,248,*)→rgba(250,204,21,*) (bordures/glows jaunes) ; rgba(29,78,216,*)→rgba(202,138,4,*) ; rgba(12,27,51,*)→rgba(28,27,10,*)
Ruling: ink sur jaune #1A1202 (12.1:1), inK sur vert #1A1202 (5.6:1) ; --on-primary #1A1202 partout
Ruling: danger dark #F87171 (6.8:1) au lieu de #DC2626 (3.6) ; badge/eyebrow light #166534
Ruling: socials (#1877F2 #25D366 #229ED9 #D62976 #962FBF #FA7E1E #FEDA75 #0A66C2 #000000), logo SVG (#003087 #0079c1 #ffcc00 #ff7900 #111111), neutres et prompts JSON laissés tels quels

Review round (fresh-context reviewer) — correctifs appliqués:
Important landing: announce rouge #DC2626→#F87171 (texte #1C1B0A 3.59→6.27)
Important landing: footer placeholder dark #6B6A4E→#B5B598 (3.4→8.98)
Important dashboard: noms de quartiers colorés en série → var(--text), chip garde la couleur
Important dashboard: séries charts clair — Instagram #FDE047→#A16207 (faisait doublon avec #FACC15)
Minor actualites: light --bg #FFFFFF→#FFFDF3 + meta theme-color
Minor dashboard: light --badge-text #15803D→#166534 (tint 4.29→6.99) ; map PK8→#CA8A04, PK10→#F87171, Bassa→#4ADE80 (doublons supprimés)

Residual accepted: gradient-title clair extrémité #CA8A04 (2.88, valeur imposée preview) ; charts light jaunes 1.5-2.1 (spec, signalement a11y) ; maps light #FDE047 pale (labels blancs sur stroke sombre) ; --duree/--card-w var avec fallback (hérité PURS)

Signal: jaune #FACC15/#FDE047 très clair → déconseillé en texte/aplat sur fond blanc (n'utiliser qu'en dark ou avec ink #1A1202)
