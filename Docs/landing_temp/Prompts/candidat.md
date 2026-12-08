Tu es développeur front-end senior. Génère UNIQUEMENT un seul fichier HTML complet, prêt à ouvrir dans un navigateur, sans bibliothèque externe, sans framework, sans police externe. Le fichier doit contenir le HTML sémantique, le CSS dans <style> et le JavaScript dans <script>. Ne fournis aucun texte explicatif hors du code.

Objectif : reproduire à l’identique une section “candidat” responsive avec thème sombre/clair et carrousel.

CONTRAINTES GÉNÉRALES
- Langue du document : fr. <html lang="fr" data-theme="dark">.
- Meta viewport standard.
- CSS mobile-first avec media queries uniquement en min-width : 768px et 1440px.
- Variables CSS pour toutes les couleurs et tous les tokens de thème.
- Code propre, accessible, sans dépendance.
- Respecter WCAG AA sur fond clair : les verts de marque clairs ne doivent pas servir de texte sur fond blanc ; utiliser des variantes assombries pour le texte.
- Prévoir prefers-reduced-motion.
- Le fichier doit fonctionner sans erreur JS.

PALETTE DE MARQUE
--brand-primary: #30B155;
--brand-secondary: #79CE67;
--brand-tertiary: #C2DD6C;
--brand-accent: #FFE3B3;
Rayon : --radius: 16px; --radius-sm: 10px; largeur max : 1400px.

THÈME SOMBRE
data-theme="dark" :
--bg: #0B1410;
--bg-grad: radial-gradient(1100px 560px at 8% -10%, #12271B 0%, transparent 62%);
--surface: #12201A;
--surface-2: #182B22;
--text: #EAF7EC;
--text-muted: #A9C6B2;
--border: #27432F;
--link: #C2DD6C;
--primary-strong: #30B155;
--on-primary: #06210F;
--dot: #3A5A47;
--focus: #C2DD6C;
--shadow: 0 12px 32px rgba(0,0,0,.45);

THÈME CLAIR
data-theme="light" :
--bg: #F6FBF4;
--bg-grad: radial-gradient(1100px 560px at 8% -10%, #E4F3E0 0%, transparent 62%);
--surface: #FFFFFF;
--surface-2: #EDF6E8;
--text: #10231A;
--text-muted: #3E5A4A;
--border: #D7E8D3;
--link: #14612C;
--primary-strong: #17692F;
--on-primary: #FFFFFF;
--dot: #B9CFB4;
--focus: #14612C;
--shadow: 0 12px 32px rgba(16,35,26,.10);

STYLE GÉNÉRAL
- Body : margin 0, min-height 100vh, font-family system-ui/-apple-system/Segoe UI/Roboto/Helvetica/Arial/sans-serif, line-height 1.65, fond var(--bg) + var(--bg-grad) sans répétition, couleur var(--text), transitions douces sur background-color et color.
- :focus-visible avec outline 3px solid var(--focus), offset 3px.
- Classe .visually-hidden pour contenu accessible masqué visuellement.
- Barre supérieure .topbar : max-width 1400px, centrée, padding mobile .85rem 1rem 0, flex wrap, space-between, gap .75rem.
- Texte de marque : p.brand avec <strong>Candidat·e</strong> — Élections 2026 ; uppercase, letter-spacing .06em, taille .95rem, couleur muted.
- Bouton de thème #theme-toggle.theme-toggle : inline-flex, gap .5rem, min-height 44px, padding .5rem 1rem, bord arrondi 999px, fond var(--surface), bordure var(--border), texte var(--text), cursor pointer. Contient span.theme-toggle__icon et span.theme-toggle__label.
- Comportement du thème : clic bascule dark/light ; met à jour data-theme sur <html>, aria-pressed, aria-label (“Activer le thème clair” / “Activer le thème sombre”), icône (🌙 en dark, ☀️ en light), label (“Thème sombre” / “Thème clair”). Mémoriser dans localStorage avec la clé “candidate-theme”. Au chargement : si “light” alors light, sinon dark. Protéger localStorage par try/catch.

STRUCTURE PRINCIPALE
<header class="topbar"> ... </header>
<main>
  <section class="candidate" aria-labelledby="welcome-title">
    <div class="intro"> ... zone 1/4 ... </div>
    <div class="carousel" id="carousel" role="group" aria-roledescription="carrousel" aria-label="Présentation du candidat : biographie, équipe et suppléant"> ... zone 3/4 ... </div>
  </section>
</main>

ZONE 1/4 — MOT DE BIENVENUE
- .intro : fond var(--surface), bordure 1px var(--border), border-radius var(--radius), box-shadow var(--shadow), padding mobile 1.4rem 1.25rem 1.5rem, overflow hidden, position relative.
- Pseudo-élément ::before en haut : hauteur 6px, gradient horizontal var(--brand-primary), var(--brand-secondary), var(--brand-tertiary), var(--brand-accent).
- p.intro__eyebrow : texte “Mot de bienvenue”, uppercase, taille .7rem, poids 700, letter-spacing .12em, couleur var(--link), fond var(--surface-2), border-radius 999px, padding .15rem .6rem.
- h1#welcome-title : “Bienvenue sur mon espace candidat”, taille mobile 1.5rem, margin-bottom .75rem.
- Deux paragraphes lorem ipsum en couleur var(--text-muted), taille .95rem. Texte exact :
  1) “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.”
  2) “Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim.”
- p.intro__signature : “Ensemble, construisons demain”, margin-top 1.1rem, padding-top .9rem, border-top dashed 1px var(--border), uppercase, taille .8rem, poids 600, couleur var(--link).

GRILLE RESPONSIVE
- .candidate : display grid, mobile 1 colonne, gap 1.25rem, max-width 1400px, centrée, padding 1rem 1rem 2.5rem.
- À partir de 768px : grid-template-columns: minmax(0,1fr) minmax(0,3fr) ; gap 1.75rem ; padding 1.5rem 1.75rem 3rem ; align-items start.
- À partir de 1440px : gap 2.5rem ; padding 2rem 2rem 4rem.
- .topbar paddings : mobile .85rem 1rem 0 ; 768px 1rem 1.75rem 0 ; 1440px 1.25rem 2rem 0.

ZONE 3/4 — CARROUSEL
Structure exacte :
<div class="carousel" id="carousel" role="group" aria-roledescription="carrousel" aria-label="...">
  <div class="carousel__stage">
    <div class="carousel__viewport">
      <div class="carousel__track" id="carousel-track">
        3 sections.slide
      </div>
    </div>
    <button class="carousel__arrow carousel__arrow--prev" type="button" aria-label="Diapositive précédente"><span aria-hidden="true">‹</span></button>
    <button class="carousel__arrow carousel__arrow--next" type="button" aria-label="Diapositive suivante"><span aria-hidden="true">›</span></button>
  </div>
  <div class="carousel__dots" id="carousel-dots">3 boutons .carousel__dot</div>
  <p class="visually-hidden" id="carousel-status" aria-live="polite"></p>
</div>

- .carousel : flex column, gap .9rem, min-width 0.
- .carousel__stage : position relative, min-width 0.
- .carousel__viewport : overflow hidden, fond var(--surface), bordure 1px var(--border), border-radius var(--radius), box-shadow var(--shadow).
- .carousel__track : display flex, align-items stretch, transform translateX(0), transition transform 460ms cubic-bezier(.4,0,.2,1), will-change transform.
- .slide : flex 0 0 100%, min-width 0, padding mobile 1.35rem 2.9rem 1.5rem ; 768px 1.6rem 3.1rem 1.8rem ; 1440px 2rem 3.5rem 2.25rem. Les marges latérales évitent le chevauchement avec les flèches.
- .slide__eyebrow : “Diapositive 1 / 3”, “Diapositive 2 / 3”, “Diapositive 3 / 3”, uppercase, .7rem, poids 700, letter-spacing .14em, couleur var(--link), margin 0 0 .35rem.
- .slide__title : h2, taille mobile 1.35rem, 768px 1.55rem, 1440px 1.75rem, position relative, padding-bottom .6rem, margin-bottom .9rem. ::after : barre 3rem x 4px, border-radius 999px, gradient var(--brand-primary) vers var(--brand-tertiary).
- .slide p : couleur var(--text-muted), taille .95rem (1rem à 1440px).

CONTENU DES 3 DIAPOSITIVES
Diapositive 1 — Biographie :
- eyebrow “Diapositive 1 / 3” ; h2 “Biographie”.
- Paragraphe 1 : “<strong>Lorem ipsum dolor sit amet</strong>, consectetur adipiscing elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum. Donec ullamcorper nulla non metus auctor fringilla.”
- Paragraphe 2 : “Maecenas sed diam eget risus varius blandit sit amet non magna. Vestibulum id ligula porta felis euismod semper. Nullam quis risus eget urna mollis ornare vel eu leo. Aenean lacinia bibendum nulla sed consectetur.”
- ul.tags avec 4 li : “Engagement local”, “Éducation”, “Transition écologique”, “Solidarité”. Style : flex wrap, gap .4rem, margin-top 1rem ; li padding .25rem .7rem, taille .75rem, poids 600, couleur var(--link), fond var(--surface-2), bordure 1px var(--border), border-radius 999px.

Diapositive 2 — Équipe :
- eyebrow “Diapositive 2 / 3” ; h2 “Équipe”.
- Paragraphe : “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Une équipe engagée, disponible sur le terrain et à votre écoute.”
- ul.team avec 3 li.team__card. .team : grid auto-fit minmax(150px,1fr), gap .75rem (1rem à 1440px), margin-top .25rem. .team__card : padding .9rem (1.1rem à 1440px), fond var(--surface-2), bordure 1px var(--border), border-radius var(--radius-sm).
- Chaque carte : span.team__avatar avec initiales, cercle 2.4rem, fond gradient 135deg var(--brand-primary) vers var(--brand-tertiary), texte var(--on-primary), poids 800 ; h3 ; p.team__role ; p.
- Cartes exactes :
  1) “AL”, h3 “Amine L.”, rôle “Direction de campagne”, texte “Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do.”
  2) “CM”, h3 “Claire M.”, rôle “Communication”, texte “Ut enim ad minim veniam, quis nostrud exercitation ullamco.”
  3) “SB”, h3 “Samir B.”, rôle “Terrain & mobilisation”, texte “Duis aute irure dolor in reprehenderit in voluptate velit.”
- .team__role : .75rem, poids 700, uppercase, letter-spacing .06em, couleur var(--link), margin 0 0 .4rem.

Diapositive 3 — Suppléant :
- eyebrow “Diapositive 3 / 3” ; h2 “Suppléant”.
- Paragraphe : “Lorem ipsum dolor sit amet, consectetur adipiscing elit. Un binôme complémentaire pour porter nos convictions communes.”
- div.alt-card : flex, gap .85rem, align-items flex-start, padding .95rem, margin-top .9rem, fond var(--surface-2), bordure 1px var(--border), border-left 4px solid var(--brand-accent), border-radius var(--radius-sm).
- span.alt-card__avatar “ND”, cercle 2.6rem, gradient 135deg var(--brand-secondary) vers var(--brand-primary), texte var(--on-primary), poids 800.
- h3 “Nadia D.” ; p.team__role “Suppléante” ; p : “Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Sed ut perspiciatis unde omnis iste natus error sit voluptatem.”

FLÈCHES
- .carousel__arrow : position absolute, top 50%, translateY(-50%), z-index 2, display grid, place-items center, cercle, fond var(--surface), bordure 1px var(--border), couleur var(--text), box-shadow 0 4px 14px rgba(0,0,0,.18), cursor pointer, transitions.
- Mobile : width/height 2.25rem, font-size 1.35rem. 768px : 2.5rem / 1.5rem. 1440px : 2.9rem / 1.7rem.
- .carousel__arrow--prev : left .45rem (768px .6rem ; 1440px .85rem). --next : right .45rem (.6rem ; .85rem).
- Hover : fond var(--brand-primary), bordure var(--brand-primary), couleur var(--on-primary). Active : translateY(-50%) scale(.94).

POINTS DE NAVIGATION
- .carousel__dots : flex, justify-content center, align-items center, gap .35rem.
- .carousel__dot : display grid, place-items center, width/height 1.9rem, padding 0, fond transparent, bordure 0, border-radius 50%, cursor pointer.
- .carousel__dot::after : contenu vide, width/height .7rem, border-radius 50%, fond var(--dot), transition transform 220ms et background-color 220ms.
- Hover ::after : fond var(--brand-secondary).
- [aria-current="true"]::after : fond var(--primary-strong), transform scale(1.45).
- 3 boutons avec aria-label : “Aller à la diapositive 1 : Biographie”, “Aller à la diapositive 2 : Équipe”, “Aller à la diapositive 3 : Suppléant”. Le premier a aria-current="true" au chargement.

JAVASCRIPT DU CARROUSEL
- Sélectionner #carousel, .carousel__stage, #carousel-track, slides (enfants directs du track), dots, #carousel-status, flèches prev/next.
- index = 0, total = nombre de slides.
- Récupérer les titres depuis .slide__title pour l’annonce vocale.
- Fonction goTo(i, announce) :
  - boucle infinie : index = ((i % total) + total) % total ;
  - track.style.transform = "translateX(-" + index * 100 + "%)" ;
  - dots : aria-current="true" sur l’index actif, suppression sur les autres ;
  - slides : classe is-active sur l’index actif (optionnel mais prévoir) ;
  - si announce !== false : status.textContent = "Diapositive " + (index + 1) + " sur " + total + " : " + titles[index].
- Flèches : prev -> goTo(index - 1) ; next -> goTo(index + 1).
- Dots : clic -> goTo(k).
- Clavier : sur #carousel, ArrowLeft -> goTo(index - 1), ArrowRight -> goTo(index + 1), avec preventDefault.
- Swipe tactile léger : touchstart sur stage mémorise clientX ; touchend calcule dx ; si abs(dx) > 45 alors goTo(index + (dx < 0 ? 1 : -1)). Écouteurs passifs.
- Appeler goTo(0, false) à la fin.
- Le carrousel doit fonctionner au clic sur flèches et points, sans bibliothèque.

ACCESSIBILITÉ
- Chaque slide : role="group", aria-roledescription="diapositive", aria-label="1 sur 3 : Biographie" etc.
- #carousel-status : aria-live="polite", classe visually-hidden.
- Flèches et dots : vrais <button type="button"> avec aria-label.
- focus-visible visible.
- prefers-reduced-motion : réduire animations/transitions et supprimer transition du track.

RENDU ATTENDU
- Mobile 368px : intro puis carrousel empilés verticalement.
- 768px : intro 1/4 à gauche, carrousel 3/4 à droite.
- 1440px : même proportion, espacements et tailles augmentés.
- Thème sombre par défaut, bascule clair/sombre fonctionnelle et persistante.
- Aucun débordement horizontal, aucun chevauchement flèches/contenu.

Livre le fichier HTML complet dans un seul bloc de code.
