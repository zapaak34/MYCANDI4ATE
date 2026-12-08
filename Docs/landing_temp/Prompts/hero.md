
Tu vas créer un fichier HTML complet et autonome (CSS et JS inclus, aucune dépendance externe, aucune image externe) contenant l'en-tête et la hero section d'un site de campagne électorale. Enregistre-le sous `index.html`. Il doit fonctionner en double-cliquant dessus.

═══════════════════════════════════════════
1. STACK & CONTRAINTES
═══════════════════════════════════════════

- Un seul fichier HTML, CSS dans <style>, JS dans <script>.
- Aucune bibliothèque, aucun CDN, aucune police externe (utiliser une pile system-ui / "Inter" / "Segoe UI" en fallback).
- HTML sémantique et accessible (WCAG AA).
- Langue du document : français (attribut lang="fr"), bascule FR/EN intégrée.

═══════════════════════════════════════════
2. PALETTE & THÈMES
═══════════════════════════════════════════

Couleurs de marque (ne pas modifier) :
- --primary   : #30B155 (vert principal)
- --secondary : #79CE67 (vert clair)
- --tertiary  : #C2DD6C (vert-jaune)
- --accent    : #FFE3B3 (pêche / sable)

THÈME SOMBRE (par défaut, data-theme="dark" sur <html>) :
- --bg          : #08100b
- --bg-elev     : #0f1a13
- --text        : #f3f7f0
- --text-muted  : #a7b6aa
- --border      : rgba(194,221,108,.12)
- --border-strong : rgba(194,221,108,.26)
- --hover       : rgba(121,206,103,.10)
- --header-bg   : rgba(8,16,11,.78)  (avec backdrop-filter blur 14px saturate 160%)
- --card-bg     : rgba(15,26,19,.82)
- --link-active : #79CE67
- --badge-text  : #C2DD6C
- --stat-color  : #FFE3B3
- --support-bg  : #FFE3B3  |  --support-text : #10231a
- --title-gradient : linear-gradient(100deg,#30B155,#79CE67,#C2DD6C)
- color-scheme : dark

THÈME CLAIR (data-theme="light") :
- --bg          : #fffaf0
- --bg-elev     : #ffffff
- --text        : #0f2217
- --text-muted  : #4b5f52
- --border      : rgba(15,34,23,.10)
- --border-strong : rgba(15,34,23,.18)
- --hover       : rgba(48,177,85,.12)
- --header-bg   : rgba(255,250,240,.82)
- --card-bg     : rgba(255,255,255,.88)
- --link-active : #1d7f3b
- --badge-text  : #1d6b34
- --stat-color  : #1d7f3b
- --support-bg  : #0f2217  |  --support-text : #FFE3B3
- --title-gradient : linear-gradient(100deg,#14652f,#25984a,#5a9a1f)
- color-scheme : light

VARIABLES COMMUNES : --font, --header-h (72px, 64px en mobile ≤1024px), --radius (14px), --focus (tertiary en sombre, #1d7f3b en clair), --shadow.

Le thème choisi est mémorisé dans localStorage (clé "theme"), appliqué AVANT le premier rendu via un script inline en <head> pour éviter le flash.

═══════════════════════════════════════════
3. EN-TÊTE (sticky, z-index 100)
═══════════════════════════════════════════

Conteneur .header-inner : flex, height var(--header-h), justify-content space-between.

GAUCHE — Logo placeholder :
- <a class="logo"> avec un carré .logo-mark 42×42px, bordure 2px dashed var(--primary), border-radius 12px, fond rgba(48,177,85,.14), texte "LOGO" en 10px, letter-spacing .1em.
- À côté : <span class="logo-text">Prénom Nom</span> en 1.05rem poids 800.
- Le .logo-text est masqué sous 560px.

CENTRE — Navigation principale :
- <nav class="main-nav" id="main-nav"> + <ul class="nav-list">
- Items : Accueil (actif), Candidat (bouton avec chevron et sous-menu : Biographie, Équipe, Suppléants), Programme, Agenda, Actualité.
- .nav-link : padding .55rem .85rem, border-radius 10px, couleur var(--text-muted), transition 0.2s. Hover : fond var(--hover), texte var(--text).
- .nav-link.is-active : couleur var(--text), poids 600, et un soulignement ::after en dégradé linear-gradient(90deg, primary, tertiary) de 2px de hauteur, positionné en bas entre .85rem de chaque côté.
- Sous-menu : position absolute, top calc(100% + .6rem), min-width 220px, fond var(--bg-elev), bordure var(--border-strong), border-radius var(--radius), shadow. Chaque lien a un petit point (6×6px rond) devant qui grossit et passe en primary au hover. Un ::before de .7rem de haut sert de "pont" pour ne pas perdre le survol.
- Ouverture du sous-menu : au clic (bouton .submenu-toggle avec aria-expanded), ET au survol uniquement en media (hover: hover) et (min-width: 1025px). Chevron rotation 180° quand ouvert.
- Fermeture au clic extérieur, à Échap (focus rendu au bouton), et en bureau quand le focus quitte l'élément (focusout).

DROITE — Actions (.header-actions, flex gap .5rem) :
a) Bouton thème (.theme-toggle, 42×42, border-radius 12px, bordure 1px var(--border-strong), fond var(--hover)) : deux SVG superposés (soleil et lune) qui se croisent en rotation/scale/opacité. En thème sombre → soleil visible ; en clair → lune.
b) Bouton langue (.lang-toggle, largeur auto) : icône globe + code "FR" / "EN" (.lang-code, 12px, poids 800).
c) Bouton Soutenir (.btn.btn-support) : fond var(--support-bg), couleur var(--support-text), border-radius 999px, poids 700, avec icône cœur. Hover : box-shadow var(--support-glow).
d) Burger (.menu-toggle, masqué au-dessus de 1024px) : 3 barres horizontales qui forment un X quand aria-expanded="true".

Comportement mobile ≤1024px :
- Le .main-nav devient un panneau absolu sous l'en-tête, pleine largeur, fond var(--bg-elev), bordure bottom, shadow, avec opacité/transform/visibility en transition.
- .nav-list devient une colonne.
- Les sous-menus deviennent des accordéons (max-height 0 → 15rem), bordure gauche 2px var(--border-strong), décalés de 1rem.

═══════════════════════════════════════════
4. HERO (grid 2 colonnes)
═══════════════════════════════════════════

Structure :
<section class="hero" id="accueil" aria-labelledby="hero-title">
  <div class="hero-bg" aria-hidden="true"> (grille + 3 blobs) </div>
  <div class="container hero-inner"> (grid template-columns 1.1fr .9fr, gap clamp 2rem–4.5rem, min-height calc(100svh - header), padding-block clamp 3rem–5.5rem)

DÉCOR (.hero-bg, position absolute inset 0, z-index -1) :
- ::before : grille de lignes 1px var(--grid-line), pas de 56px, en mask-image radial-gradient(ellipse 80% 70% at 50% 30%, #000 30%, transparent 75%).
- 3 blobs ronds, filter blur(90px), opacité multipliée par var(--blob-opacity) :
  • .blob-1 : 520px top -180px right -120px, background primary, opacité .38
  • .blob-2 : 420px bottom -200px left -140px, background tertiary, opacité .16
  • .blob-3 : 280px top 35% left 42%, background accent, opacité .10
- En thème clair, --blob-opacity: .55.

═══════════════════════════════════════════
5. COLONNE GAUCHE — SLIDER DE TEXTE (5 slides)
═══════════════════════════════════════════

<div class="hero-content">
  <div class="hero-slider" id="hero-slider" aria-live="polite"> 5 × <article class="hero-slide"> </div>
  <div class="hero-nav"> 2 flèches </div>
</div>

Mécanique des slides :
- .hero-slider : display grid. Toutes les .hero-slide sont empilées sur grid-area 1/1.
- .hero-slide (inactive) : opacity 0, visibility hidden, transform translateY(12px), transition 0.55s ease.
- .hero-slide.is-active : opacity 1, visibility visible, transform none, pointer-events auto.

Contenu d'un slide (dans l'ordre) :
1. <p class="badge"> : pilule bordure var(--border-strong), fond rgba(48,177,85,.10), padding .4rem .95rem .4rem .7rem, radius 999px, texte var(--badge-text), 0.82rem poids 600. À l'intérieur : un point 8px rond var(--primary) avec animation pulse (box-shadow 0 → 10px transparent, 2.2s ease-out infinite), suivi du texte du badge.
2. Titre : soit <h1> (slide 1 uniquement, id="hero-title") soit <h2 class="slide-title">. Font-size clamp(2.1rem, 4.2vw + 1rem, 4rem), poids 800, line-height 1.06, letter-spacing -.03em, text-wrap balance, margin 1.25rem 0 1.1rem.
3. À l'intérieur du titre, certains mots sont enveloppés dans <span class="gradient-text"> → background var(--title-gradient), background-clip text, text-fill-color transparent.
4. <p class="lead"> : max-width 56ch, font clamp 1rem–1.2rem, couleur var(--text-muted), margin-bottom 2rem.
5. <div class="hero-cta"> : 2 boutons. Un .btn.btn-primary.btn-lg (dégradé primary→secondary, texte #06140b, radius 999px, shadow verte) avec icône flèche droite qui translateX(3px) au hover. Un .btn.btn-ghost.btn-lg (bordure var(--border-strong), fond transparent, hover fond var(--hover) bordure primary).
6. <ul class="hero-stats"> : 3 items en grid (3 colonnes), séparateur top 1px var(--border). Chaque <strong> en var(--stat-color) font clamp 1.5rem–2.1rem poids 800 + <span> label en var(--text-muted) 0.88rem.

Tous les boutons ont une micro-animation hover : translateY(-2px).

CONTENU DES 5 SLIDES (thèmes et textes) :

Slide 1 — Accueil
- Badge : "Élections 2026 · Votre circonscription"
- Titre H1 : Un avenir [plus vert] et plus juste, construit ensemble. (les mots "plus vert" en gradient)
- Lead : Transition écologique, services publics de proximité, démocratie locale : un projet concret, porté par et pour les habitantes et habitants de notre territoire.
- CTA 1 : "Découvrir le programme" (href #programme)
- CTA 2 : "Voir l'agenda" (href #agenda)
- Stats : 45 propositions concrètes / 120+ rencontres citoyennes / 3 200 bénévoles engagés

Slide 2 — Transition écologique
- Badge : "Priorité 1 · Transition écologique"
- Titre : Agir pour le climat, [dès maintenant].
- Lead : Rénovation énergétique, mobilités douces, agriculture locale : des mesures immédiates pour réduire notre empreinte et créer des emplois durables sur le territoire.
- CTA 1 : "Nos engagements verts" (href #programme)
- CTA 2 : "Lire le programme" (href #programme)
- Stats : 12 mesures climat / 100% renouvelables en 2035 / 500 emplois verts

Slide 3 — Services publics
- Badge : "Priorité 2 · Services publics"
- Titre : Des services publics [proches de chez vous].
- Lead : Maisons de santé, écoles rénovées, guichets de proximité : nous défendons un service public accessible à chacune et chacun, partout sur le territoire.
- CTA 1 : "Voir nos propositions" (href #programme)
- CTA 2 : "Rencontrer l'équipe" (href #equipe)
- Stats : 8 maisons de santé / 24 écoles rénovées / 100% communes couvertes

Slide 4 — Démocratie locale
- Badge : "Priorité 3 · Démocratie locale"
- Titre : Décider ensemble, [à l'échelle locale].
- Lead : Budgets participatifs, conseils citoyens, référendums locaux : donner la parole aux habitants à chaque étape des décisions qui les concernent.
- CTA 1 : "Participer" (href #participer)
- CTA 2 : "Voir l'agenda" (href #agenda)
- Stats : 5 budgets participatifs / 300 citoyens tirés au sort / 1 référendum par an

Slide 5 — Engagement
- Badge : "Rejoignez le mouvement"
- Titre : Votre voix compte. [Votre engagement aussi].
- Lead : Bénévoles, sympathisants, élus locaux : chaque soutien renforce notre capacité à porter un projet ambitieux pour notre circonscription.
- CTA 1 : "Soutenir la campagne" (href #soutenir)
- CTA 2 : "Nous contacter" (href #contact)
- Stats : 3 200 bénévoles / 38 communes visitées / 120+ événements

FLÈCHES (sous le slider) :
- <div class="hero-nav"> flex center gap .75rem, margin-top 2rem.
- Deux <button class="slider-arrow"> ronds 46×46px, bordure var(--border-strong), fond var(--card-bg), icône chevron 22px. Hover : bordure primary, couleur link-active, fond var(--hover), translateY(-2px), shadow verte. Active : scale(.94).
- Clic sur précédent → slide précédent (sens "prev"). Clic sur suivant → slide suivant (sens "next"). Comportement circulaire (5 → 1, 1 → 5).
- PAS de pagination / PAS de dots / PAS d'indicateurs.

═══════════════════════════════════════════
6. COLONNE DROITE — VISUEL EN "JEU DE CARTES"
═══════════════════════════════════════════

Le visuel est un deck de cartes 3D qui change en même temps que le slide de gauche, avec une animation d'entrée/sortie.

Structure :
<div class="hero-visual">
  <div class="hero-visuals" id="hero-visuals" aria-hidden="true">
    5 × <div class="hero-visual-slide visual-N"> … </div>
  </div>
</div>

.hero-visual : largeur min(100%, 430px), justify-self center.
.hero-visual::before : cadre décoratif rotate(-5deg), bordure 2px var(--tertiary), opacity .4, border-radius 30px — pour l'effet "cadre tourné" derrière.

.hero-visuals :
- position relative, aspect-ratio 4/5, perspective 1600px, perspective-origin 50% 30%, isolation isolate.

PILE DE CARTES (le "deck" derrière) :
- ::before : inset 0, border-radius 30px, bordure 1px var(--border-strong), fond var(--card-bg), transform translate(10px,12px) rotate(3deg) scale(.985), opacity .45, z-index -1.
- ::after  : même chose mais translate(20px,24px) rotate(6deg) scale(.97), opacity .25, z-index -2.
→ Effet visuel : deux cartes fantômes légèrement décalées derrière la carte active.

.hero-visual-slide :
- position absolute, inset 0, opacity 0, pointer-events none, z-index 1, transform-origin 50% 80% (rotation autour du bas de la carte), backface-visibility hidden.
- .is-active : opacity 1, pointer-events auto, z-index 3.

ANIMATIONS (durée 0.7s, easing cubic-bezier(.22,.9,.28,1)) :

Sortie vers la gauche (bouton suivant, direction "next") — card-exit-left :
  0%   : translate3d(0,0,0) rotate(0) scale(1), blur 0, opacity 1
  100% : translate3d(-72%,-6%,160px) rotate(-22deg) scale(.78), blur 5px, opacity 0

Sortie vers la droite (bouton précédent, direction "prev") — card-exit-right :
  0%   : état normal
  100% : translate3d(72%,-6%,160px) rotate(22deg) scale(.78), blur 5px, opacity 0

Entrée depuis la droite (next) — card-enter-from-right :
  0%   : translate3d(70%,12%,-120px) rotate(16deg) scale(.8), blur 4px, opacity 0
  100% : état normal (centré, net, opacity 1)

Entrée depuis la gauche (prev) — card-enter-from-left :
  0%   : translate3d(-70%,12%,-120px) rotate(-16deg) scale(.8), blur 4px, opacity 0
  100% : état normal

Classes JS : .is-anim-out-left, .is-anim-out-right, .is-anim-in-right, .is-anim-in-left (avec will-change: transform, opacity, filter).

CONTENU DE CHAQUE CARTE :
- Un .portrait (aspect-ratio 4/5, border-radius 30px, overflow hidden, bordure 1px var(--border-strong), box-shadow var(--shadow)) avec un dégradé de fond spécifique par slide (visual-1 à visual-5), chacun combinant 2 radial-gradient et 1 linear-gradient avec les 4 couleurs de marque à des opacités différentes.
- À l'intérieur : un .portrait-placeholder centré avec une icône SVG 72×72 (stroke-width 1.25, couleur courante) + un texte d'accroche :
  • visual-1 : icône utilisateur → "Photo du candidat"
  • visual-2 : icône feuille → "Transition écologique"
  • visual-3 : icône bâtiment → "Services publics"
  • visual-4 : icône groupe → "Démocratie locale"
  • visual-5 : icône cœur → "Rejoignez le mouvement"

- Deux .float-card par slide (positions absolues, fond var(--card-bg) avec backdrop-filter blur(12px), bordure var(--border-strong), border-radius 16px, box-shadow var(--shadow), animation float 6s ease-in-out infinite) :
  • .card-field (haut droite, right -1.25rem top 2.25rem, animation-delay -3s) : petite icône 40×40 dans un carré fond rgba(48,177,85,.18) + label uppercase 0.7rem var(--text-muted) + valeur 0.9rem.
  • .card-event (bas gauche, left -2rem bottom 2.25rem) : même style.

  Contenu des float-cards par slide :
  Slide 1 : [Sur le terrain / 38 communes visitées] + [Prochain rendez-vous / Réunion publique · 12 mars, 19h]
  Slide 2 : [Engagements climat / 12 mesures pour le territoire] + [Objectif 2035 / 100% d'énergies renouvelables]
  Slide 3 : [Santé de proximité / 8 maisons de santé ouvertes] + [Écoles rénovées / 24 établissements d'ici 2030]
  Slide 4 : [Budgets participatifs / 5 budgets décidés par les habitants] + [Convention citoyenne / 300 citoyens tirés au sort]
  Slide 5 : [Bénévoles engagés / 3 200 personnes mobilisées] + [Sur le terrain / 120+ événements organisés]

Keyframes float : 0%/100% translateY(0), 50% translateY(-8px).

═══════════════════════════════════════════
7. LOGIQUE JS — SLIDER SYNCHRONISÉ + AUTO 5s
═══════════════════════════════════════════

État : currentSlide (int), autoplayTimer, isPaused (bool), isAnimating (bool).

AUTOPLAY :
- Constante AUTO_MS = 5000, ANIM_MS = 700.
- scheduleAutoplay() : clearTimeout puis si !isPaused && !reduceMQ.matches && !document.hidden → setTimeout(5000) pour appeler showSlide(currentSlide+1, 'next').
- PAUSE automatique (isPaused=true + clearTimeout) dans ces cas :
  • mouseenter sur .hero
  • focusin sur .hero
- REPRISE (isPaused=false + scheduleAutoplay) :
  • mouseleave sur .hero
  • focusout quand le focus quitte .hero
  • visibilitychange → document.hidden passe à false
- Écoute aussi le changement de prefers-reduced-motion en direct.
- Quand l'utilisateur clique sur une flèche, scheduleAutoplay() est relancé après l'animation → le timer repart à 0.

showSlide(index, direction) :
1. Normalise index (modulo 5).
2. Si index === currentSlide ou isAnimating → return.
3. direction par défaut = 'next'.
4. Applique .is-active sur le bon .hero-slide (fondu texte 0.55s).
5. Si prefers-reduced-motion ou pas de visuels → swap instantané (toggle .is-active sur visuels) + currentSlide = index + scheduleAutoplay.
6. Sinon → animation "jeu de cartes" :
   - isAnimating = true
   - Nettoyer toutes les classes d'animation sur tous les visuels.
   - Sur la carte sortante : remove .is-active, ajouter .is-anim-out-right (si prev) ou .is-anim-out-left (si next).
   - Sur la carte entrante : remove .is-active, forcer un reflow (void offsetWidth), ajouter .is-anim-in-left (si prev) ou .is-anim-in-right (si next).
   - setTimeout(ANIM_MS) : nettoyer les classes d'anim des deux cartes, ajouter .is-active sur l'entrante, currentSlide = index, isAnimating = false, scheduleAutoplay().

Les deux flèches appellent showSlide(currentSlide±1, direction appropriée).
Clavier sur .hero-slider : ArrowLeft → showSlide(-1,'prev'), ArrowRight → showSlide(+1,'next').

aria-live="polite" sur #hero-slider quand l'autoplay est à l'arrêt, "off" quand il tourne (updateLiveState()).

═══════════════════════════════════════════
8. SYSTÈME DE LANGUE (FR/EN)
═══════════════════════════════════════════

- Objet `translations = { fr: {...}, en: {...} }` contenant TOUTES les chaînes (nav, a11y, badges, titres avec balises HTML internes pour le gradient, leads, CTA, stats label + valeur, libellés float-cards, textes des visuels).
- Attributs HTML utilisés :
  • data-i18n="clé" → textContent = t(clé)
  • data-i18n-html="clé" → innerHTML = t(clé) (uniquement pour les titres contenant <span class="gradient-text">)
  • data-i18n-attr="attr1:clé1;attr2:clé2" → setAttribute pour plusieurs attributs (ex: aria-label)
- Langue par défaut : fr. Persistée dans localStorage clé "lang".
- Bouton langue : bascule fr ↔ en, met à jour <html lang>, document.title, le code visible "FR"/"EN", et l'aria-label du bouton ("Switch to English" en FR → "Passer en français" en EN).
- Tous les libellés dynamiques (aria-label du bouton thème, du burger) sont aussi recalculés après changement de langue.

═══════════════════════════════════════════
9. ACCESSIBILITÉ (obligatoire)
═══════════════════════════════════════════

- Skip link en premier élément du <body> : "Aller au contenu principal", caché hors écran, visible au :focus, fond accent, texte sombre.
- Toutes les animations respectent @media (prefers-reduced-motion: reduce) → toutes les animations et transitions désactivées, autoplay du slider stoppé, transitions instantanées.
- :focus-visible avec outline 2px var(--focus) + offset 3px.
- Les SVG décoratifs ont aria-hidden="true" et focusable="false". Le SVG du cœur (bouton Soutenir) a class="icon-fill" pour être rempli.
- Le slide de texte utilise aria-roledescription="slide" et aria-label "Diapositive N sur 5".
- Le deck de cartes a aria-hidden="true" (décoratif).
- Le menu burger a aria-expanded + aria-controls.
- Le sous-menu Candidat a aria-expanded + aria-controls.
- Échap : ferme le sous-menu ouvert (focus rendu au bouton) ou ferme le menu mobile (focus rendu au burger).
- aria-current="page" sur le lien Accueil.

═══════════════════════════════════════════
10. RESPONSIVE
═══════════════════════════════════════════

≤1024px :
- --header-h : 64px
- .main-nav devient panneau absolu (voir §3)
- Burger visible
- Sous-menus en accordéon

≤900px :
- .hero-inner passe en grid-template-columns: 1fr
- min-height: 0
- padding-block: 3rem 4.5rem
- .hero-visual width min(100%, 380px) margin-top 1rem
- Float-cards rapprochées (left/right à -.5rem)

≤560px :
- .logo-text caché
- .btn-support plus petit
- .hero-cta .btn : width 100%
- Float-cards repositionnées à .75rem
- .slider-arrow : 42×42px

≤380px :
- Icône du bouton Soutenir masquée
- Code langue (FR/EN) masqué
- .lang-toggle devient un carré 40×40 sans padding

═══════════════════════════════════════════
11. ANIMATIONS D'ENTRÉE (au chargement)
═══════════════════════════════════════════

- .hero-content > * : fade-up 0.7s ease both. Décalage cascade : nth-child(2) delay .12s.
- .hero-visual : fade-up 0.9s .2s ease both.
- keyframes fade-up : from opacity 0 translateY(18px) → to opacity 1 translateY(0).

═══════════════════════════════════════════
12. LIVRABLE
═══════════════════════════════════════════

Retourne UNIQUEMENT le fichier complet index.html, sans commentaire après le bloc de code. Le fichier doit s'ouvrir et fonctionner immédiatement dans un navigateur moderne (Chrome, Firefox, Safari, Edge). Teste mentalement : le thème bascule, la langue bascule, le slider avance toutes les 5s, les cartes s'envolent et reviennent en 3D, les flèches fonctionnent, le menu mobile s'ouvre, le sous-menu s'ouvre au clic et au survol (desktop), Échap ferme, reduced-motion désactive tout.
