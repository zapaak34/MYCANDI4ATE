'use strict';

/* ======================================================== announce */
(function () {
document.querySelectorAll(".announcement-bar").forEach((bar) => {
    const items = [...bar.querySelectorAll(".announcement-item")];
    const progress = bar.querySelector(".announcement-progress");
    let index = 0;

    if (items.length < 2 || !progress) return;

    progress.addEventListener("animationend", (event) => {
      if (event.animationName !== "announcement-progress") return;

      // Un seul message visible à la fois.
      items[index].classList.remove("is-active");
      index = (index + 1) % items.length;
      items[index].classList.add("is-active");

      // Redémarre le minuteur.
      progress.classList.remove("is-running");
      void progress.offsetWidth;
      progress.classList.add("is-running");
    });
  });
})();

/* ======================================================== hero */
(function () {
      'use strict';

      const root      = document.documentElement;
      const header    = document.querySelector('.site-header');
      const hero      = document.querySelector('.hero');
      const nav       = document.getElementById('main-nav');
      const menuBtn   = document.getElementById('menu-toggle');
      const themeBtn  = document.getElementById('theme-toggle');
      const langBtn   = document.getElementById('lang-toggle');
      const langCode  = document.getElementById('lang-code');
      const themeMeta = document.querySelector('meta[name="theme-color"]');
      const submenus  = Array.from(document.querySelectorAll('.has-submenu'));
      const desktopMQ = window.matchMedia('(min-width: 1025px)');
      const reduceMQ  = window.matchMedia('(prefers-reduced-motion: reduce)');

      const heroSlider   = document.getElementById('hero-slider');
      const heroSlides   = heroSlider ? Array.from(heroSlider.querySelectorAll('.hero-slide')) : [];
      const visualSlides = Array.from(document.querySelectorAll('.hero-visual-slide'));
      const bgSlides     = Array.from(document.querySelectorAll('.hero-bg-slide'));
      const prevSlideBtn = document.getElementById('prev-slide');
      const nextSlideBtn = document.getElementById('next-slide');

      const store = {
        get(key) { try { return localStorage.getItem(key); } catch (e) { return null; } },
        set(key, value) { try { localStorage.setItem(key, value); } catch (e) {} }
      };

      const translations = {
        fr: {
          'meta.title': 'MYCANDIDATE',
          'a11y.skip': 'Aller au contenu principal',
          'a11y.nav': 'Navigation principale',
          'a11y.toLight': 'Activer le thème clair',
          'a11y.toDark': 'Activer le thème sombre',
          'a11y.switchLang': 'Switch to English',
          'a11y.openMenu': 'Ouvrir le menu',
          'a11y.closeMenu': 'Fermer le menu',
          'a11y.sliderNav': 'Navigation du carrousel',
          'a11y.prevSlide': 'Diapositive précédente',
          'a11y.nextSlide': 'Diapositive suivante',
          'nav.home': 'Accueil',
          'nav.candidate': 'Candidat',
          'nav.bio': 'Biographie',
          'nav.team': 'Équipe',
          'nav.substitutes': 'Suppléants',
          'nav.program': 'Programme',
          'nav.agenda': 'Agenda',
          'nav.news': 'Actualité',
          'cta.support': 'Soutenir',

          's1.label': 'Diapositive 1 sur 5',
          's1.badge': 'Votre candidate',
          's1.title': 'Une candidate <span class="gradient-text">de proximité</span>, à votre écoute.',
          's1.lead': "Prénom Nom s'engage pour une commune plus proche de ses habitants\u00a0: écouter, décider avec vous et rendre des comptes. Découvrez son parcours, ses engagements et son équipe.",
          's1.cta1': 'Découvrir son parcours',
          's1.cta2': 'Voir le programme',
          's1.stat1.value': '45', 's1.stat1': 'propositions',
          's1.stat2.value': '38', 's1.stat2': 'quartiers',
          's1.stat3.value': '120+', 's1.stat3': 'rencontres',
          's1.visual': 'Portrait de la candidate',
          's1.cardA.label': 'Candidate', 's1.cardA.value': 'Prénom Nom',
          's1.cardB.label': 'Circonscription', 's1.cardB.value': 'À renseigner',

          's2.label': 'Diapositive 2 sur 5',
          's2.badge': 'Notre vision commune',
          's2.title': 'Une commune qui <span class="gradient-text">avance ensemble</span>, avec chacun de nous.',
          's2.lead': "Nous construisons un projet local fondé sur l'écoute\u00a0: des priorités définies avec les habitants, des engagements clairs et un suivi public de chaque action menée dans la commune.",
          's2.cta1': 'Découvrir le programme',
          's2.cta2': 'Rencontrer le candidat',
          's2.stat1.value': '45', 's2.stat1': 'propositions',
          's2.stat2.value': '120+', 's2.stat2': 'rencontres',
          's2.stat3.value': '3\u202f200', 's2.stat3': 'bénévoles',
          's2.visual': 'Vision commune',
          's2.cardA.label': 'Programme', 's2.cardA.value': '3 priorités claires',
          's2.cardB.label': 'Écoute', 's2.cardB.value': '120+ rencontres',

          's3.label': 'Diapositive 3 sur 5',
          's3.badge': 'Priorité 1 · Climat et cadre de vie',
          's3.title': 'Un cadre de vie <span class="gradient-text">plus sain</span>, dès maintenant.',
          's3.lead': 'Assainissement, gestion des déchets, reboisement et énergie propre\u00a0: des actions concrètes et mesurables pour des quartiers plus salubres et une commune mieux préparée aux dérèglements climatiques.',
          's3.cta1': 'Voir les mesures',
          's3.cta2': 'Agir avec nous',
          's3.stat1.value': '12', 's3.stat1': 'mesures climat',
          's3.stat2.value': '10\u202f000', 's3.stat2': 'arbres à planter',
          's3.stat3.value': '500', 's3.stat3': 'emplois locaux verts',
          's3.visual': 'Climat et cadre de vie',
          's3.cardA.label': 'Reboisement', 's3.cardA.value': '10\u202f000 arbres',
          's3.cardB.label': 'Propreté', 's3.cardB.value': 'Collecte renforcée',

          's4.label': 'Diapositive 4 sur 5',
          's4.badge': 'Priorité 2 · Services de proximité',
          's4.title': 'Des services publics <span class="gradient-text">proches de vous</span>.',
          's4.lead': "Santé, eau, écoles, routes\u00a0: nous priorisons les services du quotidien et publions un calendrier clair des réalisations, quartier par quartier, pour que chacun puisse suivre l'avancement.",
          's4.cta1': 'Voir les engagements',
          's4.cta2': "Voir l'agenda",
          's4.stat1.value': '8', 's4.stat1': 'centres de santé renforcés',
          's4.stat2.value': '24', 's4.stat2': 'écoles appuyées',
          's4.stat3.value': '100\u00a0%', 's4.stat3': 'quartiers couverts',
          's4.visual': 'Services de proximité',
          's4.cardA.label': 'Santé de proximité', 's4.cardA.value': '8 centres renforcés',
          's4.cardB.label': 'Éducation', 's4.cardB.value': '24 écoles appuyées',

          's5.label': 'Diapositive 5 sur 5',
          's5.badge': 'Priorité 3 · Démocratie locale',
          's5.title': 'Chaque habitant a <span class="gradient-text">voix au chapitre</span>.',
          's5.lead': 'Budgets participatifs, conseils de quartier et comptes rendus publics réguliers\u00a0: donner la parole aux habitants à chaque étape des décisions qui concernent leur commune.',
          's5.cta1': 'Participer',
          's5.cta2': "Voir l'agenda",
          's5.stat1.value': '5', 's5.stat1': 'budgets participatifs',
          's5.stat2.value': '300', 's5.stat2': 'citoyens impliqués',
          's5.stat3.value': '2', 's5.stat3': 'comptes rendus publics par an',
          's5.visual': 'Démocratie locale',
          's5.cardA.label': 'Budgets participatifs', 's5.cardA.value': '5 budgets décidés',
          's5.cardB.label': 'Conseils de quartier', 's5.cardB.value': '300 citoyens'
        },
        en: {
          'meta.title': 'MYCANDIDATE',
          'a11y.skip': 'Skip to main content',
          'a11y.nav': 'Main navigation',
          'a11y.toLight': 'Switch to light theme',
          'a11y.toDark': 'Switch to dark theme',
          'a11y.switchLang': 'Passer en français',
          'a11y.openMenu': 'Open menu',
          'a11y.closeMenu': 'Close menu',
          'a11y.sliderNav': 'Carousel navigation',
          'a11y.prevSlide': 'Previous slide',
          'a11y.nextSlide': 'Next slide',
          'nav.home': 'Home',
          'nav.candidate': 'Candidate',
          'nav.bio': 'Biography',
          'nav.team': 'Team',
          'nav.substitutes': 'Substitutes',
          'nav.program': 'Platform',
          'nav.agenda': 'Events',
          'nav.news': 'News',
          'cta.support': 'Support',

          's1.label': 'Slide 1 of 5',
          's1.badge': 'Your candidate',
          's1.title': 'A <span class="gradient-text">grassroots</span> candidate, listening to you.',
          's1.lead': 'Prénom Nom is committed to a community closer to its residents: listening, deciding with you and staying accountable. Discover her background, her commitments and her team.',
          's1.cta1': 'Discover her background',
          's1.cta2': 'See the platform',
          's1.stat1.value': '45', 's1.stat1': 'proposals',
          's1.stat2.value': '38', 's1.stat2': 'neighbourhoods',
          's1.stat3.value': '120+', 's1.stat3': 'meetings',
          's1.visual': 'Portrait of the candidate',
          's1.cardA.label': 'Candidate', 's1.cardA.value': 'Prénom Nom',
          's1.cardB.label': 'Constituency', 's1.cardB.value': 'To be filled in',

          's2.label': 'Slide 2 of 5',
          's2.badge': 'Our shared vision',
          's2.title': 'A community that <span class="gradient-text">moves forward together</span>, with each of us.',
          's2.lead': 'We are building a local project based on listening: priorities set with residents, clear commitments and public tracking of every action taken in the community.',
          's2.cta1': 'Explore the platform',
          's2.cta2': 'Meet the candidate',
          's2.stat1.value': '45', 's2.stat1': 'proposals',
          's2.stat2.value': '120+', 's2.stat2': 'meetings',
          's2.stat3.value': '3,200', 's2.stat3': 'volunteers',
          's2.visual': 'Shared vision',
          's2.cardA.label': 'Platform', 's2.cardA.value': '3 clear priorities',
          's2.cardB.label': 'Listening', 's2.cardB.value': '120+ meetings',

          's3.label': 'Slide 3 of 5',
          's3.badge': 'Priority 1 · Climate and living environment',
          's3.title': 'A <span class="gradient-text">healthier</span> living environment, starting now.',
          's3.lead': 'Sanitation, waste management, reforestation and clean energy: concrete, measurable actions for cleaner neighbourhoods and a community better prepared for climate disruption.',
          's3.cta1': 'See the measures',
          's3.cta2': 'Act with us',
          's3.stat1.value': '12', 's3.stat1': 'climate measures',
          's3.stat2.value': '10,000', 's3.stat2': 'trees to plant',
          's3.stat3.value': '500', 's3.stat3': 'local green jobs',
          's3.visual': 'Climate and living environment',
          's3.cardA.label': 'Reforestation', 's3.cardA.value': '10,000 trees',
          's3.cardB.label': 'Cleanliness', 's3.cardB.value': 'Enhanced collection',

          's4.label': 'Slide 4 of 5',
          's4.badge': 'Priority 2 · Local services',
          's4.title': 'Public services <span class="gradient-text">close to you</span>.',
          's4.lead': 'Health, water, schools, roads: we prioritise everyday services and publish a clear schedule of achievements, neighbourhood by neighbourhood, so everyone can follow progress.',
          's4.cta1': 'See the commitments',
          's4.cta2': 'View events',
          's4.stat1.value': '8', 's4.stat1': 'strengthened health centres',
          's4.stat2.value': '24', 's4.stat2': 'supported schools',
          's4.stat3.value': '100%', 's4.stat3': 'neighbourhoods covered',
          's4.visual': 'Local services',
          's4.cardA.label': 'Local healthcare', 's4.cardA.value': '8 centres strengthened',
          's4.cardB.label': 'Education', 's4.cardB.value': '24 schools supported',

          's5.label': 'Slide 5 of 5',
          's5.badge': 'Priority 3 · Local democracy',
          's5.title': 'Every resident has <span class="gradient-text">a say</span>.',
          's5.lead': 'Participatory budgets, neighbourhood councils and regular public reports: giving residents a voice at every step of the decisions that affect their community.',
          's5.cta1': 'Get involved',
          's5.cta2': 'View events',
          's5.stat1.value': '5', 's5.stat1': 'participatory budgets',
          's5.stat2.value': '300', 's5.stat2': 'citizens involved',
          's5.stat3.value': '2', 's5.stat3': 'public reports per year',
          's5.visual': 'Local democracy',
          's5.cardA.label': 'Participatory budgets', 's5.cardA.value': '5 budgets decided',
          's5.cardB.label': 'Neighbourhood councils', 's5.cardB.value': '300 citizens'
        }
      };

      let lang = store.get('lang') === 'en' ? 'en' : 'fr';

      function t(key) {
        return (translations[lang] && translations[lang][key]) || translations.fr[key] || key;
      }

      function getTheme() {
        return root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      }

      function updateLabels() {
        const themeLabel = t(getTheme() === 'dark' ? 'a11y.toLight' : 'a11y.toDark');
        themeBtn.setAttribute('aria-label', themeLabel);
        themeBtn.title = themeLabel;

        const langLabel = t('a11y.switchLang');
        langBtn.setAttribute('aria-label', langLabel);
        langBtn.title = langLabel;
        langBtn.lang = lang === 'fr' ? 'en' : 'fr';

        const menuOpen = nav.classList.contains('is-open');
        menuBtn.setAttribute('aria-label', t(menuOpen ? 'a11y.closeMenu' : 'a11y.openMenu'));
      }

      function syncThemeMeta() {
        if (themeMeta) {
          themeMeta.setAttribute('content', getTheme() === 'light' ? '#FFFFFF' : '#0A1424');
        }
      }

      themeBtn.addEventListener('click', function () {
        const next = getTheme() === 'dark' ? 'light' : 'dark';
        root.setAttribute('data-theme', next);
        store.set('theme', next);
        syncThemeMeta();
        updateLabels();
      });

      function applyLang() {
        root.setAttribute('lang', lang);
        document.title = t('meta.title');

        document.querySelectorAll('[data-i18n]').forEach(function (el) {
          el.textContent = t(el.getAttribute('data-i18n'));
        });
        document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
          el.innerHTML = t(el.getAttribute('data-i18n-html'));
        });
        document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
          el.getAttribute('data-i18n-attr').split(';').forEach(function (pair) {
            const parts = pair.split(':');
            if (parts.length === 2) el.setAttribute(parts[0].trim(), t(parts[1].trim()));
          });
        });

        langCode.textContent = lang.toUpperCase();
        updateLabels();
      }

      langBtn.addEventListener('click', function () {
        lang = lang === 'fr' ? 'en' : 'fr';
        store.set('lang', lang);
        applyLang();
      });

      /* ============================================================
         SLIDER HERO — texte + visuel en jeu de cartes + auto 5s
         ============================================================ */
      const AUTO_MS = 5000;
      const ANIM_MS = 700;
      let currentSlide = 0;
      let autoplayTimer = null;
      let isPaused = false;
      let isAnimating = false;

      function updateLiveState() {
        if (!heroSlider) return;
        heroSlider.setAttribute('aria-live', autoplayTimer ? 'off' : 'polite');
      }

      function clearAutoplay() {
        if (autoplayTimer) {
          clearTimeout(autoplayTimer);
          autoplayTimer = null;
        }
        updateLiveState();
      }

      function scheduleAutoplay() {
        clearAutoplay();
        if (isPaused || reduceMQ.matches || document.hidden) return;
        autoplayTimer = setTimeout(function () {
          showSlide(currentSlide + 1, 'next');
        }, AUTO_MS);
        updateLiveState();
      }

      function showSlide(index, direction) {
        if (!heroSlides.length) return;
        const length = heroSlides.length;
        index = (index + length) % length;
        if (index === currentSlide) return;
        if (isAnimating) return;

        const dir = direction || 'next';

        // Slide texte : transition (indépendante du visuel)
        heroSlides.forEach(function (slide, i) {
          slide.classList.toggle('is-active', i === index);
        });

        // Fond du hero synchronisé avec le slide actif
        bgSlides.forEach(function (bgSlide, i) {
          bgSlide.classList.toggle('is-active', i === index);
        });

        // Pas d'animation : swap instantané (reduced-motion ou pas de visuels)
        if (reduceMQ.matches || !visualSlides.length) {
          visualSlides.forEach(function (v, i) {
            v.classList.toggle('is-active', i === index);
          });
          currentSlide = index;
          scheduleAutoplay();
          return;
        }

        // Animation "jeu de cartes"
        isAnimating = true;

        const outgoing = visualSlides[currentSlide];
        const incoming = visualSlides[index];

        // Nettoyage préventif
        visualSlides.forEach(function (v) {
          v.classList.remove('is-anim-out-left', 'is-anim-out-right', 'is-anim-in-right', 'is-anim-in-left');
        });

        // Sortie de la carte active
        outgoing.classList.remove('is-active');
        outgoing.classList.add(dir === 'prev' ? 'is-anim-out-right' : 'is-anim-out-left');

        // Entrée de la nouvelle carte
        incoming.classList.remove('is-active');
        void incoming.offsetWidth; // force reflow pour (re)démarrer l'animation
        incoming.classList.add(dir === 'prev' ? 'is-anim-in-left' : 'is-anim-in-right');

        setTimeout(function () {
          outgoing.classList.remove('is-anim-out-left', 'is-anim-out-right');
          incoming.classList.remove('is-anim-in-right', 'is-anim-in-left');
          incoming.classList.add('is-active');
          currentSlide = index;
          isAnimating = false;
          scheduleAutoplay();
        }, ANIM_MS);
      }

      /* Flèches */
      if (prevSlideBtn) {
        prevSlideBtn.addEventListener('click', function () {
          showSlide(currentSlide - 1, 'prev');
        });
      }
      if (nextSlideBtn) {
        nextSlideBtn.addEventListener('click', function () {
          showSlide(currentSlide + 1, 'next');
        });
      }

      /* Clavier sur le slider */
      if (heroSlider) {
        heroSlider.addEventListener('keydown', function (event) {
          if (event.key === 'ArrowLeft')  showSlide(currentSlide - 1, 'prev');
          if (event.key === 'ArrowRight') showSlide(currentSlide + 1, 'next');
        });
      }

      /* Pause au survol / focus */
      if (hero) {
        hero.addEventListener('mouseenter', function () {
          isPaused = true;
          clearAutoplay();
        });
        hero.addEventListener('mouseleave', function () {
          isPaused = false;
          scheduleAutoplay();
        });
        hero.addEventListener('focusin', function () {
          isPaused = true;
          clearAutoplay();
        });
        hero.addEventListener('focusout', function (event) {
          if (!hero.contains(event.relatedTarget)) {
            isPaused = false;
            scheduleAutoplay();
          }
        });
      }

      /* Pause quand l'onglet est caché */
      document.addEventListener('visibilitychange', function () {
        if (document.hidden) clearAutoplay();
        else scheduleAutoplay();
      });

      if (reduceMQ.addEventListener) {
        reduceMQ.addEventListener('change', scheduleAutoplay);
      } else if (reduceMQ.addListener) {
        reduceMQ.addListener(scheduleAutoplay);
      }

      /* ---------- Sous-menu ---------- */
      function setSubmenu(item, open) {
        item.classList.toggle('is-open', open);
        item.querySelector('.submenu-toggle').setAttribute('aria-expanded', String(open));
      }
      function closeSubmenus() {
        submenus.forEach(function (item) { setSubmenu(item, false); });
      }

      submenus.forEach(function (item) {
        const toggle = item.querySelector('.submenu-toggle');

        toggle.addEventListener('click', function () {
          setSubmenu(item, !item.classList.contains('is-open'));
        });

        item.addEventListener('focusout', function (event) {
          if (desktopMQ.matches && !item.contains(event.relatedTarget)) {
            setSubmenu(item, false);
          }
        });
      });

      /* ---------- Menu mobile ---------- */
      function setMenu(open) {
        nav.classList.toggle('is-open', open);
        menuBtn.setAttribute('aria-expanded', String(open));
        if (!open) closeSubmenus();
        updateLabels();
      }

      menuBtn.addEventListener('click', function () {
        setMenu(!nav.classList.contains('is-open'));
      });

      nav.addEventListener('click', function (event) {
        if (event.target.closest('a')) setMenu(false);
      });

      document.addEventListener('click', function (event) {
        submenus.forEach(function (item) {
          if (!item.contains(event.target)) setSubmenu(item, false);
        });
        if (nav.classList.contains('is-open') && !header.contains(event.target)) {
          setMenu(false);
        }
      });

      document.addEventListener('keydown', function (event) {
        if (event.key !== 'Escape') return;

        const openItem = submenus.find(function (item) { return item.classList.contains('is-open'); });
        if (openItem) {
          setSubmenu(openItem, false);
          openItem.querySelector('.submenu-toggle').focus();
          return;
        }
        if (nav.classList.contains('is-open')) {
          setMenu(false);
          menuBtn.focus();
        }
      });

      function onBreakpointChange() { setMenu(false); }
      if (desktopMQ.addEventListener) desktopMQ.addEventListener('change', onBreakpointChange);
      else if (desktopMQ.addListener) desktopMQ.addListener(onBreakpointChange);

      /* ---------- Init ---------- */
      syncThemeMeta();
      applyLang();
      scheduleAutoplay();
    })();

/* ======================================================== candidat */
(function () {
(function () {
  'use strict';

  /* =====================================================
     B. CARROUSEL (sans dépendance externe)
     ===================================================== */
  var carousel = document.getElementById('carousel');
  var stage    = carousel.querySelector('.carousel__stage');
  var track    = document.getElementById('carousel-track');
  var slides   = Array.prototype.slice.call(track.children);
  var dots     = Array.prototype.slice.call(
                   carousel.querySelectorAll('.carousel__dot'));
  var status   = document.getElementById('carousel-status');
  var prevBtn  = carousel.querySelector('.carousel__arrow--prev');
  var nextBtn  = carousel.querySelector('.carousel__arrow--next');

  var index = 0;
  var total = slides.length;

  // Titres des diapositives pour l'annonce vocale
  var titles = slides.map(function (slide) {
    var h2 = slide.querySelector('.slide__title');
    return h2 ? h2.textContent.trim() : '';
  });

  function goTo(i, announce) {
    index = (i % total + total) % total; // boucle infinie

    track.style.transform = 'translateX(-' + (index * 100) + '%)';

    dots.forEach(function (dot, k) {
      if (k === index) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });

    slides.forEach(function (slide, k) {
      slide.classList.toggle('is-active', k === index);
    });

    if (teamTrack && index === teamIndex) updateTeamWindow();

    if (announce !== false) {
      status.textContent = 'Diapositive ' + (index + 1) + ' sur ' + total +
                           ' : ' + titles[index];
    }
  }

  /* Fenêtre de l'équipe : les flèches parcourent d'abord les membres. */
  var teamTrack    = document.getElementById('team-track');
  var teamViewport = teamTrack ? teamTrack.parentElement : null;
  var teamSlide    = document.querySelector('.slide--team');
  var teamIndex    = slides.indexOf(teamSlide);
  var teamStart    = 0;

  function teamOffset(k) {
    return teamTrack.children[k].offsetLeft - teamTrack.children[0].offsetLeft;
  }

  function teamVisible() {
    var vw = teamViewport.clientWidth;
    var count = 0;
    for (var k = 0; k < teamTrack.children.length; k++) {
      if (teamOffset(k) + teamTrack.children[k].offsetWidth <= vw + 1) count++;
    }
    return Math.max(1, count);
  }

  function teamMaxStart() {
    return Math.max(0, teamTrack.children.length - teamVisible());
  }

  function updateTeamWindow() {
    if (!teamTrack) return;
    teamStart = Math.max(0, Math.min(teamStart, teamMaxStart()));
    teamTrack.style.transform = 'translateX(-' + teamOffset(teamStart) + 'px)';
  }

  function next() {
    if (teamTrack && index === teamIndex && teamStart < teamMaxStart()) {
      teamStart++;
      updateTeamWindow();
      return;
    }
    goTo(index + 1);
    if (teamTrack && index === teamIndex) { teamStart = 0; updateTeamWindow(); }
  }

  function prev() {
    if (teamTrack && index === teamIndex && teamStart > 0) {
      teamStart--;
      updateTeamWindow();
      return;
    }
    goTo(index - 1);
    if (teamTrack && index === teamIndex) { teamStart = teamMaxStart(); updateTeamWindow(); }
  }

  prevBtn.addEventListener('click', prev);
  nextBtn.addEventListener('click', next);

  dots.forEach(function (dot, k) {
    dot.addEventListener('click', function () { goTo(k); });
  });

  // Navigation clavier sur le carrousel
  carousel.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); prev(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); }
  });

  // Balayage tactile (swipe) — léger, passif
  var startX = null;
  stage.addEventListener('touchstart', function (e) {
    startX = e.touches[0].clientX;
  }, { passive: true });

  stage.addEventListener('touchend', function (e) {
    if (startX === null) return;
    var dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 45) { (dx < 0 ? next : prev)(); }
    startX = null;
  }, { passive: true });

  window.addEventListener('resize', updateTeamWindow);

  // État initial
  goTo(0, false);
  updateTeamWindow();

  /* Auto-avance des diapositives toutes les 4,5 s
     (pause au survol, au focus clavier, onglet masqué ou mouvement réduit) */
  var AUTOPLAY_MS  = 4500;
  var autoTimer    = null;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function stopAuto() {
    if (autoTimer !== null) { clearInterval(autoTimer); autoTimer = null; }
  }

  function startAuto() {
    stopAuto();
    if (reduceMotion.matches || document.hidden) return;
    autoTimer = setInterval(next, AUTOPLAY_MS);
  }

  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);
  carousel.addEventListener('focusin', stopAuto);
  carousel.addEventListener('focusout', function (e) {
    if (!carousel.contains(e.relatedTarget)) startAuto();
  });
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAuto(); else startAuto();
  });
  startAuto();

  /* Mot de bienvenue : lecture continue + fenêtre modale */
  var introViewport = document.getElementById('intro-viewport');
  var introMarquee  = document.getElementById('intro-marquee');
  var introScroll   = document.getElementById('intro-scroll');
  var introRead     = document.getElementById('intro-read');
  var introDialog   = document.getElementById('intro-dialog');
  var introBody     = document.getElementById('intro-dialog-body');
  var introClose    = document.getElementById('intro-dialog-close');
  var introCopy     = null;

  function introConfigure() {
    var overflow = introScroll.offsetHeight > introViewport.clientHeight + 1;
    introRead.hidden = !overflow;

    if (overflow && !introCopy) {
      introCopy = introScroll.cloneNode(true);
      introCopy.removeAttribute('id');
      introCopy.setAttribute('aria-hidden', 'true');
      introMarquee.appendChild(introCopy);
    }
    if (introCopy) introCopy.hidden = !overflow;

    if (overflow && !reduceMotion.matches) {
      introMarquee.style.animationName = 'intro-scroll';
      introMarquee.style.animationDuration =
        Math.max(20, Math.round(introScroll.offsetHeight / 18)) + 's';
      introMarquee.style.animationTimingFunction = 'linear';
      introMarquee.style.animationIterationCount = 'infinite';
    } else {
      introMarquee.style.animation = 'none';
    }
  }

  function closeIntroDialog() {
    if (typeof introDialog.close === 'function') introDialog.close();
    else introDialog.removeAttribute('open');
  }

  introRead.addEventListener('click', function () {
    stopAuto();
    introBody.innerHTML = introScroll.innerHTML;
    if (typeof introDialog.showModal === 'function') introDialog.showModal();
    else introDialog.setAttribute('open', '');
  });
  introDialog.addEventListener('close', startAuto);
  introClose.addEventListener('click', closeIntroDialog);
  introDialog.addEventListener('click', function (e) {
    if (e.target === introDialog) closeIntroDialog();
  });

  if ('ResizeObserver' in window) {
    new ResizeObserver(function () {
      window.requestAnimationFrame(introConfigure);
    }).observe(introViewport);
  } else {
    window.addEventListener('resize', introConfigure);
  }
  introConfigure();

  /* Biographie : bouton Lire + fenêtre modale (texte et photo) */
  var bioRead       = document.getElementById('bio-read');
  var bioBody       = document.getElementById('bio-body');
  var bioDialog     = document.getElementById('bio-dialog');
  var bioDialogBody = document.getElementById('bio-dialog-body');
  var bioClose      = document.getElementById('bio-dialog-close');

  function closeBioDialog() {
    if (typeof bioDialog.close === 'function') bioDialog.close();
    else bioDialog.removeAttribute('open');
  }

  bioRead.addEventListener('click', function () {
    stopAuto();
    bioDialogBody.innerHTML = bioBody.innerHTML;
    if (typeof bioDialog.showModal === 'function') bioDialog.showModal();
    else bioDialog.setAttribute('open', '');
  });
  bioDialog.addEventListener('close', startAuto);
  bioClose.addEventListener('click', closeBioDialog);
  bioDialog.addEventListener('click', function (e) {
    if (e.target === bioDialog) closeBioDialog();
  });
})();
})();

/* ======================================================== programme */
(function () {
/* =========================================================================
   2. ONGLETS DU PROGRAMME — ROTATION AUTOMATIQUE (5 s)
   -------------------------------------------------------------------------
   • Toutes les 5 secondes, la rubrique suivante s'affiche (boucle).
   • La rotation se met en pause au survol de la souris et quand le focus
     clavier est à l'intérieur de la zone (pour laisser le temps de lire).
   • Un clic ou une flèche du clavier relance le cycle à partir de l'onglet
     choisi.
   • Rotation désactivée si l'utilisateur préfère réduire les animations.
   ========================================================================= */
(function () {
  const onglets  = Array.from(document.querySelectorAll('.onglet'));
  const conteneur = document.querySelector('.onglets-conteneur');
  if (!onglets.length || !conteneur) return;

  const DELAI = 5000;                                        // 5 secondes
  const mouvementReduit = window.matchMedia('(prefers-reduced-motion: reduce)');

  let indexActif = onglets.findIndex(function (o) {
    return o.classList.contains('actif');
  });
  if (indexActif < 0) indexActif = 0;

  let minuteur     = null;   // identifiant du setTimeout en cours
  let debutCycle   = 0;      // horodatage du début du cycle courant
  let restant      = DELAI;  // temps restant au moment d'une pause
  let survol       = false;  // souris au-dessus de la zone
  let focusDedans  = false;  // focus clavier dans la zone
  let enPause      = false;

  /* ---------------------------------------------------------------------
     Affichage (sans toucher au minuteur)
     --------------------------------------------------------------------- */
  function afficherOnglet(cible) {
    indexActif = onglets.indexOf(cible);

    onglets.forEach(function (onglet) {
      const estActif = (onglet === cible);

      onglet.classList.toggle('actif', estActif);
      onglet.setAttribute('aria-selected', estActif ? 'true' : 'false');
      onglet.tabIndex = estActif ? 0 : -1;

      const panneau = document.getElementById(onglet.getAttribute('aria-controls'));
      if (panneau) panneau.classList.toggle('actif', estActif);
    });
  }

  /* ---------------------------------------------------------------------
     Gestion du minuteur
     --------------------------------------------------------------------- */
  function arreterCycle() {
    if (minuteur !== null) {
      clearTimeout(minuteur);
      minuteur = null;
    }
  }

  /**
   * (Re)lance un cycle d'une durée donnée.
   * @param {number} delai - millisecondes avant le prochain changement
   */
  function lancerCycle(delai) {
    arreterCycle();

    restant    = delai;
    debutCycle = Date.now();

    // Rotation désactivée : mouvement réduit demandé ou pause en cours
    if (mouvementReduit.matches || enPause) return;

    minuteur = setTimeout(function () {
      minuteur = null;
      afficherOnglet(onglets[(indexActif + 1) % onglets.length]);
      lancerCycle(DELAI);
    }, delai);
  }

  /* Changement déclenché par l'utilisateur (clic / clavier) */
  function activerOnglet(cible) {
    if (onglets.indexOf(cible) === indexActif) return; // déjà affiché
    afficherOnglet(cible);
    lancerCycle(DELAI);                                // le cycle repart à zéro
  }

  /* ---------------------------------------------------------------------
     Pause / reprise (survol souris + focus clavier)
     --------------------------------------------------------------------- */
  function mettreAJourPause() {
    const doitPauser = survol || focusDedans;
    if (doitPauser === enPause) return;   // rien ne change

    enPause = doitPauser;

    if (enPause) {
      conteneur.classList.add('en-pause');   // fige aussi la barre de progression
      if (minuteur !== null) {
        const ecoule = Date.now() - debutCycle;
        restant = Math.max(300, DELAI - ecoule);  // on mémorise le temps restant
        arreterCycle();
      }
    } else {
      conteneur.classList.remove('en-pause');
      lancerCycle(restant);                 // on reprend là où on s'était arrêté
    }
  }

  conteneur.addEventListener('mouseenter', function () {
    survol = true;
    mettreAJourPause();
  });
  conteneur.addEventListener('mouseleave', function () {
    survol = false;
    mettreAJourPause();
  });
  conteneur.addEventListener('focusin', function () {
    focusDedans = true;
    mettreAJourPause();
  });
  conteneur.addEventListener('focusout', function (e) {
    if (!conteneur.contains(e.relatedTarget)) {
      focusDedans = false;
      mettreAJourPause();
    }
  });

  /* ---------------------------------------------------------------------
     Interactions : clic + navigation au clavier
     --------------------------------------------------------------------- */
  onglets.forEach(function (onglet) {
    onglet.addEventListener('click', function () { activerOnglet(onglet); });

    onglet.addEventListener('keydown', function (e) {
      const index = onglets.indexOf(onglet);
      let cible = null;

      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        cible = onglets[(index + 1) % onglets.length];
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        cible = onglets[(index - 1 + onglets.length) % onglets.length];
      }

      if (cible) {
        e.preventDefault();
        cible.focus();
        activerOnglet(cible);
      }
    });
  });

  /* Si le réglage « mouvement réduit » change en cours de route */
  function surChangementMouvement() {
    if (mouvementReduit.matches) arreterCycle();
    else lancerCycle(DELAI);
  }
  if (mouvementReduit.addEventListener) {
    mouvementReduit.addEventListener('change', surChangementMouvement);
  } else if (mouvementReduit.addListener) {
    mouvementReduit.addListener(surChangementMouvement);
  }

  /* Démarrage : premier changement au bout de 5 s */
  lancerCycle(DELAI);
})();


/* =========================================================================
   3. AGENDA DE CAMPAGNE (colonne de droite)
   ========================================================================= */

/* -------------------------------------------------------------------------
   3.a — Données fictives.
   Les dates sont exprimées en nombre de jours par rapport à AUJOURD'HUI
   (négatif = passé, positif = à venir) : l'agenda reste cohérent quel que
   soit le jour d'ouverture de la page.
   ------------------------------------------------------------------------- */
const EVENEMENTS = [
  { jours: -19, heure: '09h30', region: 'Centre', ville: 'Mbalmayo',   lieu: 'Marché central' },
  { jours: -16, heure: '15h00', region: 'Ouest',  ville: 'Bafoussam',  lieu: 'Stade municipal' },
  { jours: -13, heure: '11h00', region: 'Sud',    ville: 'Ebolowa',    lieu: 'Salle des fêtes' },
  { jours: -10, heure: '18h30', region: 'Est',    ville: 'Bertoua',    lieu: 'Place des fêtes' },
  { jours: -7,  heure: '10h00', region: 'Centre', ville: 'Yaoundé',    lieu: 'Palais des Congrès' },
  { jours: -4,  heure: '14h00', region: 'Ouest',  ville: 'Dschang',    lieu: 'Université de Dschang' },
  { jours: -1,  heure: '16h00', region: 'Sud',    ville: 'Kribi',      lieu: 'Esplanade du port' },
  { jours: 2,   heure: '09h00', region: 'Est',    ville: 'Batouri',    lieu: 'Centre culturel' },
  { jours: 5,   heure: '17h00', region: 'Centre', ville: 'Obala',      lieu: 'Terrain municipal' },
  { jours: 8,   heure: '11h30', region: 'Ouest',  ville: 'Bandjoun',   lieu: 'Place de la chefferie' },
  { jours: 12,  heure: '18h00', region: 'Sud',    ville: 'Sangmélima', lieu: "Place de l'indépendance" },
  { jours: 15,  heure: '10h30', region: 'Est',    ville: 'Yokadouma',  lieu: 'Esplanade de la mairie' }
];

/* Tri chronologique (du plus ancien au plus récent) */
const evenementsTries = EVENEMENTS
  .slice()
  .sort(function (a, b) { return a.jours - b.jours; });

/* Formateur de date en français : « lun. 3 mars » */
const formateurDate = new Intl.DateTimeFormat('fr-FR', {
  weekday: 'short',
  day: 'numeric',
  month: 'short'
});

/* Date/heure de référence : maintenant */
const MAINTENANT = new Date();

/**
 * Construit l'élément <li> d'un événement.
 * Mise en page : [date + heure] | [région] [ville] ......... [lieu]
 * @param {Object} ev - L'événement (données fictives).
 * @returns {HTMLLIElement}
 */
function construireEvenement(ev) {
  // Calcul de la date réelle de l'événement
  const dateEv = new Date();
  dateEv.setHours(0, 0, 0, 0);
  dateEv.setDate(dateEv.getDate() + ev.jours);

  const morceaux = ev.heure.split('h');           // « 09h30 » -> ["09", "30"]
  dateEv.setHours(Number(morceaux[0]), Number(morceaux[1]), 0, 0);

  // Statut : comparaison avec la date du jour
  const estPasse = dateEv.getTime() < MAINTENANT.getTime();

  // Libellé de date capitalisé
  let texteDate = formateurDate.format(dateEv);
  texteDate = texteDate.charAt(0).toUpperCase() + texteDate.slice(1);

  const li = document.createElement('li');
  li.className = 'evenement ' + (estPasse ? 'passe' : 'avenir');

  // Libellé complet pour les lecteurs d'écran
  li.setAttribute('aria-label',
    texteDate + ' à ' + ev.heure + ' — ' + ev.region + ', ' + ev.ville + ', ' + ev.lieu +
    (estPasse ? ' (événement passé)' : ' (événement à venir)'));

  li.innerHTML =
    '<div class="ev-quand">' +
      '<span class="ev-date">'  + texteDate + '</span>' +
      '<span class="ev-heure">' + ev.heure  + '</span>' +
    '</div>' +
    '<div class="ev-ou">' +
      '<span class="ev-region">' + ev.region + '</span>' +
      '<span class="ev-ville">'  + ev.ville  + '</span>' +
      '<span class="ev-lieu">'   + ev.lieu   + '</span>' +
    '</div>';

  return li;
}

/* -------------------------------------------------------------------------
   3.b — Injection des DEUX copies de la liste dans la piste.
   La seconde copie est masquée aux lecteurs d'écran (aria-hidden).
   ------------------------------------------------------------------------- */
const piste    = document.getElementById('agenda-piste');
const viewport = document.querySelector('.agenda-viewport');

[false, true].forEach(function (estCopie) {
  const ul = document.createElement('ul');
  ul.className = 'agenda-liste';
  if (estCopie) ul.setAttribute('aria-hidden', 'true');

  evenementsTries.forEach(function (ev) {
    ul.appendChild(construireEvenement(ev));
  });

  piste.appendChild(ul);
});

/* -------------------------------------------------------------------------
   3.c — Réglage de la vitesse de défilement.
   La durée de l'animation est calculée pour conserver une vitesse constante
   (en pixels par seconde), quelle que soit la hauteur du contenu.
   ------------------------------------------------------------------------- */
function ajusterDefilement() {
  const premiereListe = piste.querySelector('.agenda-liste');
  if (!premiereListe) return;

  const hauteurListe   = premiereListe.getBoundingClientRect().height;
  const hauteurVisible = viewport.clientHeight;

  if (hauteurListe <= hauteurVisible) {
    // Pas assez de contenu pour défiler : on désactive l'animation
    piste.style.animation = 'none';
    return;
  }

  piste.style.animation = ''; // on repasse sur la règle CSS

  const VITESSE = 26; // pixels par seconde (ajustable)
  const duree = (hauteurListe / VITESSE).toFixed(1) + 's';
  piste.style.setProperty('--duree', duree);
}

/* Recalcul après chargement complet (polices, images) et au redimensionnement */
window.addEventListener('load', ajusterDefilement);

let minuteurRedimensionnement;
window.addEventListener('resize', function () {
  clearTimeout(minuteurRedimensionnement);
  minuteurRedimensionnement = setTimeout(ajusterDefilement, 150);
});

/* Premier calcul dès que le DOM est prêt */
ajusterDefilement();
})();


/* ======================================================== actualite */
(function () {
  'use strict';

  /* ========================================================================
     1. DONNÉES
     ====================================================================== */

  /* Articles de la section « Mon actualité » (7 cards du carrousel) */
  const ARTICLES = [
    {
      date: "7 déc. 2026",
      auteur: "Léa M. (à valider)",
      titre: "Rencontres de quartier : les habitants prennent la parole",
      extrait: "Ce week-end, plusieurs rencontres citoyennes ont réuni voisins, commerçants et associations autour d'une question simple : que faut-il améliorer en priorité dans notre quartier ? Retour sur des échanges ouverts et concrets.",
      contenu: [
        "Dans la salle polyvalente, des habitants de tous âges se sont installés en cercle, sans estrade ni discours d'ouverture. L'idée était de laisser chacun présenter, en quelques minutes, ce qui compte le plus pour sa rue : l'eau, l'éclairage, l'école, les marchés ou les transports du quotidien.",
        "Les jeunes ont insisté sur les formations et les premiers emplois, les parents sur la sécurité du chemin de l'école, les commerçantes sur l'accès aux marchés. Chaque contribution a été notée sur un tableau visible de tous, afin que personne ne reparte avec le sentiment de ne pas avoir été entendu.",
        "Les échanges ont aussi fait émerger des propositions très pratiques : des ateliers de quartier pour réparer plutôt que jeter, des permanences d'information pour les démarches administratives et des temps de nettoyage collectif. Beaucoup ont souligné que les meilleures idées viennent souvent de ceux qui vivent les problèmes au quotidien.",
        "D'autres rendez-vous sont prévus dans les prochaines semaines, dans des lieux différents et à des horaires adaptés aux familles comme aux actifs. L'objectif reste le même : écouter d'abord, noter les priorités, puis revenir expliquer ce qui peut être fait et dans quel délai, avec honnêteté."
      ],
      image: "images/articles/arti_1.jpg",
      alt: "Réunion citoyenne en cercle dans une salle de quartier"
    },
    {
      date: "4 déc. 2026",
      auteur: "Sarah D. (à valider)",
      titre: "Journée de l'environnement : des arbres plantés à Douala",
      extrait: "Le 5 juin 2026, des volontaires ont planté des arbres à Douala pour rendre la ville plus verte. Une initiative qui rappelle l'intérêt de la forêt urbaine, de l'eau préservée et d'espaces ombragés pour tous.",
      contenu: [
        "À l'occasion de la Journée mondiale de l'environnement, le 5 juin 2026, une opération de plantation a eu lieu à Douala avec de nombreux volontaires. L'entreprise Orange Cameroun, à l'origine de l'initiative, l'a présentée comme une action parmi d'autres pour rendre les villes plus vertes.",
        "Selon le bilan à mi-parcours de son programme de reboisement, plus de 540 hectares ont déjà été reboisés et plus de 1,3 million d'arbres plantés. Ces chiffres sont ceux annoncés par l'entreprise ; ils méritent d'être suivis dans la durée, arbre après arbre.",
        "Un arbre en ville apporte de l'ombre, aide à rafraîchir les rues et protège les sols lors des fortes pluies. Mais il doit être entretenu : arrosage, choix d'espèces adaptées et implication des riverains font la différence entre une plantation symbolique et une vraie forêt urbaine.",
        "Dans un quartier, tout commence souvent petit : un alignement d'arbres devant l'école, un espace partagé près du marché, un comité de voisins qui s'engage à surveiller les jeunes plants. Ces gestes simples, répétés, construisent un cadre de vie plus agréable pour tous."
      ],
      image: "images/articles/arti_2.jpg",
      alt: "Volontaires plantant de jeunes arbres le long d'une rue"
    },
    {
      date: "1 déc. 2026",
      auteur: "Léa M. (à valider)",
      titre: "Santé : lancement du Pacte santé 2026 et d'un projet régional",
      extrait: "Le 18 novembre 2026, Yaoundé a lancé un projet régional de sécurité sanitaire et l'élaboration du Pacte santé 2026. Pour les habitants, l'enjeu est concret : des soins de proximité plus accessibles et mieux organisés.",
      contenu: [
        "Selon Cameroon Tribune, le Cameroun a lancé à Yaoundé, le 18 novembre 2026, la mise en œuvre du Projet de sécurité sanitaire en Afrique de l'Ouest et du Centre, phase III, ainsi que le processus d'élaboration du Pacte santé du Cameroun 2026.",
        "Le projet doit aussi appuyer la formation de 3 000 agents communautaires de santé animale et le séquençage génomique au Laboratoire national vétérinaire, dans une approche « Une seule santé » qui relie santé humaine, santé animale et environnement, selon les informations publiées par le quotidien.",
        "Au plus près des familles, les agents de santé communautaires polyvalents jouent un rôle clé. Selon l'UNICEF, lors du forum de novembre 2024, 9 932 agents sur 25 000 prévus travaillaient déjà dans 138 des 205 districts sanitaires, soit une couverture de 39,7 %.",
        "Pour un habitant, cela se traduit par des questions simples : un centre de santé proche, des agents formés, des médicaments disponibles, un accueil respectueux. Un pacte n'a de valeur que s'il est discuté avec les communautés et suivi sur le terrain, village après village et quartier après quartier."
      ],
      image: "images/articles/arti_3.jpg",
      alt: "Agente de santé accueillant une famille devant un centre de santé"
    },
    {
      date: "27 nov. 2026",
      auteur: "Sarah D. (à valider)",
      titre: "Rentrée 2026-2027 : l'école reprend, le calendrier est fixé",
      extrait: "La rentrée scolaire 2026-2027 a eu lieu le 7 septembre. Le calendrier publié en août prévoit trois trimestres et une fin d'année fixée au 30 juillet 2027 : de quoi s'organiser en famille.",
      contenu: [
        "La rentrée scolaire 2026-2027 a été fixée au lundi 7 septembre 2026. Pour le préscolaire et le primaire, les autorités attendaient environ 6 557 494 élèves, dont 748 689 au préscolaire et 5 808 805 au primaire, selon les chiffres publiés par Cameroon Tribune.",
        "Un arrêté conjoint des ministres de l'Éducation de base et des Enseignements secondaires, rendu public le 14 août 2026, divise l'année en trois trimestres, avec deux périodes d'interruption des classes. L'année scolaire s'achèvera le 30 juillet 2027. Les examens de l'éducation de base se tiendront entre le 10 mai et le 30 juillet 2027.",
        "Le Conseil de cabinet du 27 juillet 2026 a mis en avant la sécurisation des établissements et le suivi des cantines scolaires, d'après 237online. Pour les parents, une école sûre, accessible et sans frais illicites est la première condition de la réussite.",
        "Au niveau d'une commune ou d'un quartier, on peut aider à bien démarrer l'année : soutien scolaire bénévole, collecte de fournitures, associations de parents actives, accueil des enfants déplacés. Une communauté qui s'investit dans son école donne plus de chances à chaque enfant."
      ],
      image: "images/articles/arti_4.jpg",
      alt: "Élèves entrant dans la cour d'une école le matin"
    },
    {
      date: "24 nov. 2026",
      auteur: "Léa M. (à valider)",
      titre: "Premier marché bio de Bangangté : le local à l'honneur",
      extrait: "Le 1er août 2026, l'esplanade de l'ancienne mairie de Bangangté a accueilli son tout premier marché biologique, à l'appel du Collectif des producteurs bio du Ndé. Une belle vitrine pour les circuits courts.",
      contenu: [
        "Le 1er août 2026, de 10 h à 18 h, l'esplanade de l'ancienne mairie de Bangangté a vibré au rythme de la terre. À l'appel du Collectif des producteurs bio du Ndé, ce marché biologique inédit a animé le centre-ville de la ville.",
        "Selon l'article publié par AllAfrica, le Centre de formation professionnelle en agroécologie y a participé, et des structures de formation et des professionnels de la santé se sont unis aux producteurs. Cette alliance montre qu'agriculture, formation et santé peuvent avancer ensemble au niveau local.",
        "À l'échelle nationale, il a été décidé le 13 mai 2026 de suspendre les importations de maïs, afin de permettre aux producteurs locaux d'écouler leurs stocks. Cameroon Tribune rapporte qu'en juin, des producteurs ont plaidé pour que l'argent consacré aux importations reste dans le pays.",
        "Pour les familles, acheter local, c'est souvent manger plus frais et soutenir directement un voisin agriculteur. Marchés de producteurs, paniers hebdomadaires, groupements de vente : les circuits courts se construisent pas à pas, avec des prix lisibles et un dialogue direct entre producteurs et consommateurs."
      ],
      image: "images/articles/arti_5.jpg",
      alt: "Étals de légumes frais lors d'un marché de producteurs"
    },
    {
      date: "20 nov. 2026",
      auteur: "Sarah D. (à valider)",
      titre: "BRT de Yaoundé : un corridor relancé pour mieux se déplacer",
      extrait: "À Yaoundé, le projet de bus rapide (BRT) est relancé : le corridor Olembé-Ahala est chiffré à 36 milliards FCFA, et Douala a lancé des appels d'offres pour des voiries d'accès.",
      contenu: [
        "Selon Camer.be, le projet de bus à haut niveau de service de Yaoundé a été relancé, après des années d'attente. Le coût du corridor Olembé-Ahala est chiffré à 36 milliards de FCFA, et les travaux devaient démarrer en 2026, d'après la même source.",
        "À Douala, la Communauté urbaine a lancé en octobre 2025 les premiers appels d'offres pour aménager 12,5 kilomètres de voiries d'accès, d'après la même source. Les habitants en attendent surtout des trajets plus rapides, plus sûrs et plus prévisibles, que l'on circule en bus, à moto ou à pied.",
        "Le défi dépasse les deux grandes villes : AllAfrica note que la mobilité urbaine s'impose comme l'un des principaux enjeux de développement en Afrique centrale, et que les investissements dans les transports de masse restent insuffisants face à l'ampleur des besoins.",
        "Entre deux grands chantiers, il y a des gestes à portée de quartier : trottoirs dégagés, passages piétons visibles, abris pour les usagers, itinéraires sécurisés vers l'école. La mobilité douce commence souvent par un trajet à pied agréable, et chacun peut proposer des idées pour son quartier."
      ],
      image: "images/articles/arti_6.jpg",
      alt: "Piétons et cyclistes sur une avenue arborée"
    },
    {
      date: "17 nov. 2026",
      auteur: "Léa M. (à valider)",
      titre: "Jeunesse : 2 000 places en formation aux métiers du numérique",
      extrait: "Le MINEFOP a lancé un appel à candidatures pour former 2 000 jeunes aux métiers du numérique, de janvier à mai 2027. Les dossiers sont attendus jusqu'au 15 décembre 2026 : une occasion à saisir.",
      contenu: [
        "Un communiqué daté du 16 novembre 2026 annonce un appel à candidatures du ministère de l'Emploi et de la Formation professionnelle pour recruter, former et accompagner vers l'emploi 2 000 jeunes Camerounais dans les métiers du numérique, d'après le site Cameroon Desks.",
        "La formation, certifiante, se déroulera de janvier à mai 2027. Les apprenants qui remplissent les exigences passeront un examen national qui leur délivrera une certification, puis un accompagnement vers l'insertion professionnelle est prévu. La date limite de dépôt des candidatures est fixée au 15 décembre 2026.",
        "Le sujet touche une large part de la population : selon la Banque mondiale, les 18-35 ans représentent 57 % de la population active du Cameroun, mais beaucoup peinent à accéder à l'emploi. Les formations pratiques, proches du marché du travail, sont donc très attendues.",
        "Une précaution utile : ne jamais payer pour obtenir un emploi ou un stage, rappelle la source consultée. Pour candidater, mieux vaut passer par les sites officiels du ministère. Et si vous connaissez un jeune intéressé, partagez l'information : une bonne nouvelle circule mieux quand on la transmet."
      ],
      image: "images/articles/arti_7.jpg",
      alt: "Jeunes en formation numérique devant des ordinateurs portables"
    }
  ];

  /* ========================================================================
     2. RÉFÉRENCES DOM & ÉTAT GLOBAL
     ====================================================================== */

  const racineSection = document.getElementById('actualite');
  if (!racineSection) return;
  const track       = racineSection.querySelector('#actu-track');
  const viewport    = racineSection.querySelector('#actu-viewport');
  const carousel    = racineSection.querySelector('#actu-carousel');
  const nextBtn     = racineSection.querySelector('#actu-nextBtn');

  const modal       = document.getElementById('actu-modal');
  const modalImg    = modal.querySelector('#actu-modalImg');
  const modalTitre  = modal.querySelector('#actu-modalTitle');
  const modalContenu= modal.querySelector('#actu-modalContent');
  const modalFermer = modal.querySelector('.modal-close');

  const DUREE_GLISSEMENT = 700;  // doit correspondre à --transition-dur (CSS)
  const DELAI_AUTO       = 5000; // 5 secondes par card

  let enCours          = false;  // une transition est-elle en cours ?
  let minuteurAller    = null;   // sécurité si transitionend ne se déclenche pas
  let minuteurAuto     = null;   // défilement automatique
  let pauseSurvol      = false;
  let pauseFocus       = false;
  let modaleOuverte    = false;
  let focusPrecedent   = null;

  /* ========================================================================
     3. CONSTRUCTION DES CARDS
     ====================================================================== */

  ARTICLES.forEach(function (article, i) {
    const card = document.createElement('article');
    card.className = 'card';

    card.innerHTML =
      '<div class="card-media">' +
        '<img src="' + article.image + '" alt="' + article.alt + '" loading="lazy" decoding="async">' +
      '</div>' +
      '<div class="card-body">' +
        '<p class="card-meta">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>' +
          '<span class="card-date"></span>' +
          '<span class="card-sep" aria-hidden="true">\u2022</span>' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></svg>' +
          '<span class="card-author"></span>' +
        '</p>' +
        '<h3 class="card-title"></h3>' +
        '<p class="card-text"></p>' +
        '<button class="card-btn" type="button">Lire l\'article</button>' +
      '</div>';

    /* textContent : aucun risque d'injection HTML */
    card.querySelector('.card-date').textContent   = article.date;
    card.querySelector('.card-author').textContent = article.auteur;
    card.querySelector('.card-title').textContent = article.titre;
    card.querySelector('.card-text').textContent  = article.extrait;

    /* Le bouton « Lire » ouvre la modale de l'article correspondant */
    card.querySelector('.card-btn').addEventListener('click', function () {
      ouvrirModale(i);
    });

    track.appendChild(card);
  });

  /* ========================================================================
     4. MISE EN PAGE DU CARROUSEL (largeur des cards selon l'écran)
     ====================================================================== */

  /** Nombre de cards visibles simultanément selon la largeur disponible. */
  function nombreVisible() {
    const w = viewport.clientWidth;
    if (w >= 1120) return 4; // grand écran
    if (w >= 820)  return 3; // écran plus étroit
    if (w >= 540)  return 2;
    return 1;
  }

  /** Calcule et applique la largeur d'une card via la variable --card-w. */
  function calculerLargeurCartes() {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    const visible = nombreVisible();
    const largeur = Math.max(
      170,
      (viewport.clientWidth - gap * (visible - 1)) / visible
    );
    track.style.setProperty('--card-w', largeur + 'px');
  }

  /** Décalage d'une card (largeur + gouttière), en pixels. */
  function pasDeCard() {
    const carte = track.firstElementChild;
    if (!carte) return 0;
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return carte.offsetWidth + gap;
  }

  /* ========================================================================
     5. DÉFILEMENT EN BOUCLE (une card à la fois, de droite à gauche)
     ====================================================================== */

  /**
   * Fait glisser le carrousel d'une card vers la gauche.
   * Astuce de boucle : à la fin de la transition, la première card est
   * déplacée à la fin du DOM et la translation est annulée instantanément.
   * Le rendu visuel est identique → la boucle est parfaitement invisible
   * (la 7e card est bien suivie de la 1re).
   */
  function cardSuivante() {
    if (enCours || track.children.length < 2) return;

    enCours = true;
    track.style.transform = 'translate3d(' + (-pasDeCard()) + 'px, 0, 0)';

    /* Filet de sécurité si l'événement transitionend n'arrive pas */
    clearTimeout(minuteurAller);
    minuteurAller = setTimeout(terminerGlissement, DUREE_GLISSEMENT + 150);
  }

  /** Réinitialise la position après le glissement (sans animation). */
  function terminerGlissement() {
    if (!enCours) return;
    enCours = false;
    clearTimeout(minuteurAller);

    track.style.transition = 'none';
    track.appendChild(track.firstElementChild);   // la 1re card passe à la fin
    track.style.transform = 'translate3d(0, 0, 0)';
    void track.offsetWidth;                       // force le recalcul de style
    track.style.transition = '';                  // restaure la transition CSS
  }

  track.addEventListener('transitionend', function (e) {
    /* On ignore les transitions des enfants (ex. le hover des cards) */
    if (e.target === track && e.propertyName === 'transform') {
      terminerGlissement();
    }
  });

  /* ========================================================================
     6. LECTURE AUTOMATIQUE (5 s par card, pause au survol)
     ====================================================================== */

  function arreterAuto() {
    if (minuteurAuto !== null) {
      clearInterval(minuteurAuto);
      minuteurAuto = null;
    }
  }

  /** (Re)démarre le minuteur si aucune raison de pause n'est active. */
  function majAuto() {
    arreterAuto();
    if (pauseSurvol || pauseFocus || modaleOuverte || document.hidden) return;
    minuteurAuto = setInterval(cardSuivante, DELAI_AUTO);
  }

  /* Pause au survol du carrousel */
  carousel.addEventListener('mouseenter', function () {
    pauseSurvol = true;
    arreterAuto();
  });
  carousel.addEventListener('mouseleave', function () {
    pauseSurvol = false;
    majAuto();
  });

  /* Pause également quand le focus clavier est dans le carrousel */
  carousel.addEventListener('focusin', function () {
    pauseFocus = true;
    arreterAuto();
  });
  carousel.addEventListener('focusout', function () {
    pauseFocus = false;
    majAuto();
  });

  /* Pause quand l'onglet est masqué */
  document.addEventListener('visibilitychange', majAuto);

  /* Flèche de navigation manuelle */
  nextBtn.addEventListener('click', function () {
    cardSuivante();
    majAuto(); // on repart pour 5 s complètes
  });

  /* ========================================================================
     7. MODALE D'ARTICLE
     ====================================================================== */

  /** Compense la disparition de la barre de défilement à l'ouverture. */
  function bloquerDefilement() {
    const largeurBarre = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.paddingRight = largeurBarre > 0 ? largeurBarre + 'px' : '';
    document.body.classList.add('actu-no-scroll');
  }

  function debloquerDefilement() {
    document.body.classList.remove('actu-no-scroll');
    document.body.style.paddingRight = '';
  }

  /**
   * Ouvre la modale avec l'article demandé.
   * @param {number} index Index de l'article dans ARTICLES.
   */
  function ouvrirModale(index) {
    const article = ARTICLES[index];

    modalImg.src = article.image;
    modalImg.alt = article.titre;
    modalTitre.textContent = article.titre;

    /* Remplissage du contenu en toute sécurité (textContent) */
    modalContenu.innerHTML = '';
    article.contenu.forEach(function (texte) {
      const p = document.createElement('p');
      p.textContent = texte;
      modalContenu.appendChild(p);
    });

    focusPrecedent = document.activeElement;
    modaleOuverte = true;
    arreterAuto();

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    bloquerDefilement();
    modalFermer.focus();
  }

  /** Ferme la modale et rend le focus à l'élément d'origine. */
  function fermerModale() {
    if (!modaleOuverte) return;

    modaleOuverte = false;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    debloquerDefilement();

    if (focusPrecedent && typeof focusPrecedent.focus === 'function') {
      focusPrecedent.focus();
    }
    majAuto();
  }

  /* Fermeture par le bouton « × » ou par un clic sur le fond */
  modal.addEventListener('click', function (e) {
    if (e.target.closest('[data-close]')) fermerModale();
  });

  /* Fermeture par la touche Échap */
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && modaleOuverte) fermerModale();
  });

  /* ========================================================================
     8. RECALCUL AU REDIMENSIONNEMENT
     ====================================================================== */

  let minuteurResize = null;

  window.addEventListener('resize', function () {
    clearTimeout(minuteurResize);
    minuteurResize = setTimeout(function () {
      /* On annule une éventuelle transition en cours et on repart de zéro */
      enCours = false;
      clearTimeout(minuteurAller);

      track.style.transition = 'none';
      track.style.transform = 'translate3d(0, 0, 0)';
      calculerLargeurCartes();
      void track.offsetWidth;
      track.style.transition = '';
    }, 120);
  });

  /* ========================================================================
     9. INITIALISATION
     ====================================================================== */

  calculerLargeurCartes();
  majAuto();

  /* Recalcul après le chargement complet (polices, barres de défilement…) */
  window.addEventListener('load', calculerLargeurCartes);

})();

/* ======================================================== avis */
(function () {
(function () {
  'use strict';

  /* ======================================================================
     2. CARROUSEL — défilement automatique, boucle infinie, pause accessible
     ====================================================================== */

  var carousel = document.querySelector('[data-carousel]');
  if (!carousel) { return; }

  var track    = carousel.querySelector('.carousel__track');
  var viewport = carousel.querySelector('.carousel__viewport');
  var prevBtn  = carousel.querySelector('[data-prev]');
  var nextBtn  = carousel.querySelector('[data-next]');
  var playBtn  = carousel.querySelector('[data-playpause]');

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  var AUTOPLAY_MS = 4200;
  var ANIM_MS     = 620;
  var EASING      = 'cubic-bezier(.33, 0, .2, 1)';

  var busy        = false;                    // une transition est en cours
  var userPaused  = reduceMotion.matches;     // pause explicite (ou mouvement réduit)
  var hoverPaused = false;
  var focusPaused = false;
  var timer       = null;

  /* ---------- Utilitaires de mesure ---------- */

  function gapSize() {
    var g = parseFloat(window.getComputedStyle(track).columnGap);
    return isFinite(g) ? g : 0;
  }

  function stepSize() {
    var first = track.firstElementChild;
    if (!first) { return 0; }
    return first.getBoundingClientRect().width + gapSize();
  }

  function duration() {
    return reduceMotion.matches ? 0 : ANIM_MS;
  }

  /**
   * Exécute `cb` à la fin de la transition `transform` de `el`,
   * avec un filet de sécurité si l'événement ne se déclenche pas.
   */
  function afterTransition(el, ms, cb) {
    var fired = false;
    var safety = null;

    function run() {
      if (fired) { return; }
      fired = true;
      el.removeEventListener('transitionend', onEnd);
      if (safety) { clearTimeout(safety); }
      cb();
    }

    function onEnd(event) {
      if (event.target === el && event.propertyName === 'transform') {
        run();
      }
    }

    el.addEventListener('transitionend', onEnd);
    safety = setTimeout(run, ms + 180);
  }

  /* ---------- Déplacement vers la droite (slide suivante) ---------- */

  function goNext() {
    if (busy) { return; }

    var step = stepSize();
    if (!step) { return; }

    busy = true;
    var ms = duration();

    track.style.transition = 'transform ' + ms + 'ms ' + EASING;
    track.style.transform  = 'translate3d(' + (-step) + 'px, 0, 0)';

    afterTransition(track, ms, function () {
      // On remet la première slide à la fin et on réinitialise sans transition :
      // le visuel est identique, l'utilisateur ne voit pas de saut.
      track.style.transition = 'none';
      track.appendChild(track.firstElementChild);
      track.style.transform = 'translate3d(0, 0, 0)';
      void track.offsetWidth; // force le recalcul des styles
      busy = false;
    });
  }

  /* ---------- Déplacement vers la gauche (slide précédente) ---------- */

  function goPrev() {
    if (busy) { return; }

    var step = stepSize();
    if (!step) { return; }

    busy = true;
    var ms = duration();

    track.style.transition = 'none';
    track.insertBefore(track.lastElementChild, track.firstElementChild);
    track.style.transform = 'translate3d(' + (-step) + 'px, 0, 0)';
    void track.offsetWidth; // force le recalcul avant de lancer l'animation

    track.style.transition = 'transform ' + ms + 'ms ' + EASING;
    track.style.transform  = 'translate3d(0, 0, 0)';

    afterTransition(track, ms, function () {
      busy = false;
    });
  }

  /* ---------- Lecture automatique ---------- */

  function canAutoplay() {
    return !userPaused && !hoverPaused && !focusPaused && !document.hidden;
  }

  function syncAutoplay() {
    if (timer !== null) {
      clearInterval(timer);
      timer = null;
    }
    if (canAutoplay()) {
      timer = setInterval(goNext, AUTOPLAY_MS);
    }
  }

  /* ---------- Bouton lecture / pause (optionnel) ---------- */

  function syncPlayButton() {
    if (!playBtn) { return; }
    playBtn.setAttribute('aria-pressed', userPaused ? 'true' : 'false');
    playBtn.setAttribute('aria-label', userPaused
      ? 'Reprendre le défilement automatique'
      : 'Mettre le défilement automatique en pause');
  }

  if (playBtn) {
    playBtn.addEventListener('click', function () {
      userPaused = !userPaused;
      syncPlayButton();
      syncAutoplay();
    });
  }

  /* ---------- Pause au survol de la souris ---------- */

  carousel.addEventListener('pointerenter', function (event) {
    if (event.pointerType === 'mouse') {
      hoverPaused = true;
      syncAutoplay();
    }
  });

  carousel.addEventListener('pointerleave', function (event) {
    if (event.pointerType === 'mouse') {
      hoverPaused = false;
      syncAutoplay();
    }
  });

  /* ---------- Pause à la prise de focus clavier ---------- */

  carousel.addEventListener('focusin', function () {
    focusPaused = true;
    syncAutoplay();
  });

  carousel.addEventListener('focusout', function (event) {
    if (!carousel.contains(event.relatedTarget)) {
      focusPaused = false;
      syncAutoplay();
    }
  });

  /* ---------- Pause lorsque l'onglet est masqué ---------- */

  document.addEventListener('visibilitychange', syncAutoplay);

  /* ---------- Contrôles précédent / suivant (optionnels) ---------- */

  if (prevBtn) {
    prevBtn.addEventListener('click', function () {
      goPrev();
      syncAutoplay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener('click', function () {
      goNext();
      syncAutoplay();
    });
  }

  /* ---------- Navigation au clavier dans la zone du carrousel ---------- */

  viewport.addEventListener('keydown', function (event) {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
      syncAutoplay();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
      syncAutoplay();
    }
  });

  /* ---------- Réaction au changement de préférence de mouvement ---------- */

  function onReduceMotionChange() {
    if (reduceMotion.matches) {
      userPaused = true;
      syncPlayButton();
      syncAutoplay();
    }
  }

  if (typeof reduceMotion.addEventListener === 'function') {
    reduceMotion.addEventListener('change', onReduceMotionChange);
  } else if (typeof reduceMotion.addListener === 'function') {
    reduceMotion.addListener(onReduceMotionChange); // anciens navigateurs
  }

  /* ---------- Initialisation ---------- */

  syncPlayButton();
  syncAutoplay();

  /* ======================================================================
     3. PLACEHOLDERS DE CAPTURES D'ÉCRAN
     Si l'image `images/temoignage-0X.png` est absente, on masque l'élément
     cassé et on laisse apparaître le libellé du chemin du fichier.
     ====================================================================== */

  Array.prototype.forEach.call(
    document.querySelectorAll('.post__shot img'),
    function (img) {
      var shot = img.closest('.post__shot');
      if (!shot) { return; }

      function markEmpty() { shot.classList.add('is-empty'); }
      function markLoaded() { shot.classList.remove('is-empty'); }

      img.addEventListener('error', markEmpty);
      img.addEventListener('load', markLoaded);

      // Image déjà chargée (ou déjà en échec) au moment du script
      if (img.complete) {
        if (img.naturalWidth === 0) { markEmpty(); } else { markLoaded(); }
      }
    }
  );

})();
})();

/* ======================================================== galerie */
(function () {
(() => {
  'use strict';

  /* =========================================================
     2. Détection prefers-reduced-motion
     ========================================================= */
  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  let reducedMotion = motionQuery.matches;
  motionQuery.addEventListener?.('change', (e) => { reducedMotion = e.matches; });

  /* =========================================================
     3. Carrousel multi-slides (5 visibles sur desktop)
     ========================================================= */
  const carousel   = document.getElementById('gallery-carousel');
  const track      = document.getElementById('carouselTrack');
  const slides     = Array.from(carousel.querySelectorAll('.carousel__slide'));
  const prevBtn    = document.getElementById('prevBtn');
  const nextBtn    = document.getElementById('nextBtn');
  const dotsWrap   = carousel.querySelector('.carousel__dots');

  const TOTAL = slides.length; // 7
  let currentIndex = 0;        // index de la première photo visible
  let autoTimer = null;
  const AUTO_DELAY = 3500;

  /** Retourne le nombre de photos visibles selon le breakpoint */
  function getVisibleCount() {
    const w = window.innerWidth;
    if (w <= 640) return 1;
    if (w <= 1024) return 3;
    return 5;
  }

  /** Calcule le décalage maximal (pour éviter de défiler au-delà) */
  function getMaxIndex() {
    return Math.max(0, TOTAL - getVisibleCount());
  }

  /** Génère les indicateurs (dots) — un par position possible */
  function buildDots() {
    dotsWrap.innerHTML = '';
    const maxIdx = getMaxIndex();
    for (let i = 0; i <= maxIdx; i++) {
      const dot = document.createElement('button');
      dot.className = 'carousel__dot' + (i === currentIndex ? ' is-active' : '');
      dot.type = 'button';
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', `Groupe de photos ${i + 1}`);
      dot.setAttribute('aria-selected', i === currentIndex ? 'true' : 'false');
      dot.addEventListener('click', () => goTo(i));
      dotsWrap.appendChild(dot);
    }
  }

  /** Met à jour l'affichage du carrousel */
  function updateCarousel() {
    const visible = getVisibleCount();
    const maxIdx = Math.max(0, TOTAL - visible);

    // Clamp de l'index
    if (currentIndex > maxIdx) currentIndex = maxIdx;
    if (currentIndex < 0) currentIndex = 0;

    // Calcule la largeur d'une slide + le gap, puis translate
    const viewportWidth = track.parentElement.clientWidth;
    const gap = 10;
    const slideWidth = (viewportWidth - gap * (visible - 1)) / visible;
    const offset = currentIndex * (slideWidth + gap);

    track.style.transform = `translateX(-${offset}px)`;

    // Met à jour les dots
    const dots = Array.from(dotsWrap.querySelectorAll('.carousel__dot'));
    dots.forEach((d, i) => {
      const active = i === currentIndex;
      d.classList.toggle('is-active', active);
      d.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    // État des boutons (désactivés aux extrémités si pas de boucle)
    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex >= maxIdx;
  }

  function goTo(index) {
    currentIndex = index;
    updateCarousel();
    restartAuto();
  }

  function next() {
    const maxIdx = getMaxIndex();
    // Boucle : revient au début si on est à la fin
    currentIndex = currentIndex >= maxIdx ? 0 : currentIndex + 1;
    updateCarousel();
  }

  function prev() {
    const maxIdx = getMaxIndex();
    currentIndex = currentIndex <= 0 ? maxIdx : currentIndex - 1;
    updateCarousel();
  }

  prevBtn.addEventListener('click', () => { prev(); restartAuto(); });
  nextBtn.addEventListener('click', () => { next(); restartAuto(); });

  // Clic / clavier sur une slide -> ouvre le modal
  slides.forEach((slide, i) => {
    slide.addEventListener('click', () => openModal(i));
    slide.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(i);
      }
    });
  });

  /* --- Défilement automatique (droite -> gauche) --- */
  function startAuto() {
    if (reducedMotion) return;
    stopAuto();
    autoTimer = setInterval(next, AUTO_DELAY);
  }
  function stopAuto() {
    if (autoTimer) { clearInterval(autoTimer); autoTimer = null; }
  }
  function restartAuto() {
    stopAuto();
    startAuto();
  }

  carousel.addEventListener('mouseenter', stopAuto);
  carousel.addEventListener('mouseleave', startAuto);
  carousel.addEventListener('focusin', stopAuto);
  carousel.addEventListener('focusout', startAuto);

  carousel.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft')  { e.preventDefault(); prev(); restartAuto(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); next(); restartAuto(); }
  });

  // Recalcul au redimensionnement (responsive)
  let resizeTimer;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      buildDots();
      updateCarousel();
    }, 120);
  });

  // Initialisation
  buildDots();
  updateCarousel();
  startAuto();

  /* =========================================================
     4. Modal d'agrandissement
     ========================================================= */
  const modal        = document.getElementById('modal');
  const modalImage   = document.getElementById('modalImage');
  const modalClose   = document.getElementById('modalClose');
  const modalPrev    = document.getElementById('modalPrev');
  const modalNext    = document.getElementById('modalNext');
  const modalCounter = document.getElementById('modalCounter');

  let modalIndex = 0;
  let lastFocused = null;

  function updateModalImage() {
    const slide = slides[modalIndex];
    const img   = slide.querySelector('img');
    modalImage.src = img.src;
    modalImage.alt = img.alt;
    modalCounter.textContent = `${modalIndex + 1} / ${TOTAL}`;
  }

  function openModal(index) {
    modalIndex = index;
    updateModalImage();
    lastFocused = document.activeElement;

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    stopAuto();

    requestAnimationFrame(() => modalClose.focus());
  }

  function closeModal() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    startAuto();
    if (lastFocused && typeof lastFocused.focus === 'function') {
      lastFocused.focus();
    }
  }

  function modalGo(delta) {
    modalIndex = (modalIndex + delta + TOTAL) % TOTAL;
    updateModalImage();
  }

  modalClose.addEventListener('click', closeModal);
  modalPrev.addEventListener('click', () => modalGo(-1));
  modalNext.addEventListener('click', () => modalGo(1));

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
      return;
    }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); modalGo(-1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); modalGo(1);  }

    if (e.key === 'Tab') {
      const focusables = [modalPrev, modalNext, modalClose];
      const first = focusables[0];
      const last  = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      } else if (!focusables.includes(active)) {
        e.preventDefault();
        first.focus();
      }
    }
  });
})();

/* ======================================================== soutien */
(function () {
  /* Coordonnées de soutien : modifiez uniquement ce bloc. */
  const SUPPORT_CONFIG = {
    orangeMoney: { label: 'Orange Money', value: '+237 6XX XXX XXX' },
    mtnMoney:    { label: 'MTN Mobile Money', value: '+237 6XX XXX XXX' },
    paypal:      { label: 'PayPal', value: 'paiement@exemple.com' },
    bank:        { label: 'Compte bancaire', value: 'Banque : à compléter\nIBAN : à compléter\nTitulaire : à compléter' },
    whatsapp:    { number: '2376XXXXXXXX', message: 'Bonjour, voici mon reçu de dépôt pour soutenir la campagne.' }
  };

  const trigger = document.getElementById('support-open');
  const modal = document.getElementById('support-modal');
  if (!trigger || !modal) return;

  const closeBtn = document.getElementById('support-close');
  const whatsappLink = document.getElementById('support-whatsapp');
  let lastFocused = null;

  // Remplit la liste des moyens de paiement depuis la configuration.
  modal.querySelectorAll('.support-method[data-support]').forEach(function (item) {
    const data = SUPPORT_CONFIG[item.getAttribute('data-support')];
    if (!data) return;
    const label = document.createElement('span');
    label.className = 'support-method__label';
    label.textContent = data.label;
    const value = document.createElement('span');
    value.className = 'support-method__value';
    value.textContent = data.value;
    item.append(label, value);
  });

  if (whatsappLink) {
    const number = SUPPORT_CONFIG.whatsapp.number.replace(/\D/g, '');
    whatsappLink.href = 'https://wa.me/' + number + '?text=' + encodeURIComponent(SUPPORT_CONFIG.whatsapp.message);
  }

  function focusables() {
    return Array.prototype.filter.call(
      modal.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'),
      function (el) { return !el.hasAttribute('hidden'); }
    );
  }

  function open() {
    lastFocused = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('support-modal-open');
    // La modale devient visible au prochain rafraîchissement de style :
    // on retente le focus tant qu'il n'a pas été appliqué.
    let tries = 0;
    (function focusDialog() {
      if (!modal.classList.contains('is-open') || tries++ > 10) return;
      closeBtn.focus();
      if (document.activeElement !== closeBtn) requestAnimationFrame(focusDialog);
    })();
  }

  function close() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('support-modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') lastFocused.focus();
  }

  trigger.addEventListener('click', open);
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', function (e) {
    if (e.target === modal) close();
  });

  document.addEventListener('keydown', function (e) {
    if (!modal.classList.contains('is-open')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== 'Tab') return;

    const items = focusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    const active = document.activeElement;

    if (e.shiftKey && (active === first || !modal.contains(active))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && (active === last || !modal.contains(active))) {
      e.preventDefault();
      first.focus();
    }
  });
})();
})();

/* ======================================================== participer */
(function () {
/* =========================================================
     COMPTEUR DE CARACTÈRES
     ========================================================= */
  const amelioration = document.getElementById('amelioration');
  const charCounter = document.getElementById('charCounter');

  amelioration.addEventListener('input', () => {
    const len = amelioration.value.length;
    charCounter.textContent = `${len}/25`;
    charCounter.classList.toggle('warn', len >= 22);
  });

  /* =========================================================
     BARRE DE PROGRESSION
     ========================================================= */
  const progressBar = document.getElementById('progressBar');
  const form = document.getElementById('participerForm');

  // Webhook n8n (workflow C) qui reçoit les participations. À compléter : URL du webhook.
  const ENDPOINT = '';
  const submitBtn = document.getElementById('submitBtn');
  const submitLabel = submitBtn.innerHTML;
  let submitting = false;

  function updateProgress() {
    // Questionnaire seul : le formulaire d'identité est dans la modale.
    let filled = 0;
    ['q1','q2','q3','age'].forEach(q => {
      if (document.querySelector(`input[name="${q}"]:checked`)) filled++;
    });
    ['q4','q5'].forEach(q => {
      if (document.querySelector(`input[name="${q}"]:checked`)) filled++;
    });

    const total = 6; // 4 choix unique + 2 multi
    const pct = Math.min(100, Math.round((filled / total) * 100));
    progressBar.style.width = pct + '%';
  }

  form.addEventListener('input', updateProgress);
  form.addEventListener('change', updateProgress);
  updateProgress();

  /* =========================================================
     VALIDATION & SOUMISSION
     ========================================================= */
  const toast = document.getElementById('toast');

  function showToast(msg, isError = false) {
    toast.textContent = msg;
    toast.classList.toggle('error', isError);
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3500);
  }

  function setInvalid(el, invalid) {
    if (!el) return;
    el.classList.toggle('invalid', invalid);
  }

  /* =========================================================
     RÉGIONS, VILLES ET INDICATIFS TÉLÉPHONIQUES
     ========================================================= */
  const REGIONS = {
    'Adamaoua': ['Ngaoundéré', 'Meiganga', 'Tibati', 'Tignère', 'Banyo', 'Dir', 'Djohong', 'Mayo-Baléo', 'Nganha', 'Belel'],
    'Centre': ['Yaoundé', 'Mbalmayo', 'Obala', 'Bafia', 'Esseka', 'Monatélé', 'Nanga-Eboko', 'Akonolinga', 'Mfou', 'Soa'],
    'Est': ['Bertoua', 'Batouri', 'Abong-Mbang', 'Yokadouma', 'Garoua-Boulaï', 'Bétaré-Oya', 'Doumé', 'Ngoyla', 'Mandjou', 'Kette'],
    'Extrême-Nord': ['Maroua', 'Kousséri', 'Mokolo', 'Yagoua', 'Kaélé', 'Mora', 'Méri', 'Waza', 'Guidiguis', 'Blangoua', 'Bazza'],
    'Littoral': ['Douala', 'Edéa', 'Nkongsamba', 'Loum', 'Mbanga', 'Manjo', 'Yabassi', 'Dizangué', 'Pouma', 'Ngambè'],
    'Nord': ['Garoua', 'Guider', 'Figuil', 'Poli', 'Tcholliré', 'Rey Bouba', 'Touboro', 'Ngong', 'Lagdo', 'Pitoa'],
    'Nord-Ouest': ['Bamenda', 'Kumbo', 'Ndop', 'Wum', 'Nkambé', 'Fundong', 'Batibo', 'Mbengwi', 'Bali', 'Santa', 'Jakiri'],
    'Ouest': ['Bafoussam', 'Dschang', 'Mbouda', 'Bafang', 'Bangangté', 'Foumban', 'Bandjoun', 'Bangou', 'Penka-Michel', 'Baham'],
    'Sud': ['Ebolowa', 'Kribi', 'Sangmélima', 'Ambam', 'Kye-Ossi', 'Lolodorf', 'Ma\'an', 'Akom II', 'Mvangan', 'Djoum'],
    'Sud-Ouest': ['Buea', 'Limbé', 'Kumba', 'Tiko', 'Mamfe', 'Ekona', 'Muyuka', 'Bangem', 'Menji', 'Idenau', 'Akwaya']
  };

  /* Pays (ISO 3166, principaux) et indicatifs. Cameroun en tête par défaut. */
  const INDICATIFS = [
    ['Cameroun', '+237'],
    ['Afghanistan', '+93'], ['Afrique du Sud', '+27'], ['Albanie', '+355'],
    ['Algérie', '+213'], ['Allemagne', '+49'], ['Andorre', '+376'],
    ['Angola', '+244'], ['Antigua-et-Barbuda', '+1-268'], ['Arabie saoudite', '+966'],
    ['Argentine', '+54'], ['Arménie', '+374'], ['Australie', '+61'],
    ['Autriche', '+43'], ['Azerbaïdjan', '+994'], ['Bahamas', '+1-242'],
    ['Bahreïn', '+973'], ['Bangladesh', '+880'], ['Barbade', '+1-246'],
    ['Biélorussie', '+375'], ['Belgique', '+32'], ['Belize', '+501'],
    ['Bénin', '+229'], ['Bhoutan', '+975'], ['Myanmar', '+95'],
    ['Bolivie', '+591'], ['Bosnie-Herzégovine', '+387'], ['Botswana', '+267'],
    ['Brésil', '+55'], ['Brunei', '+673'], ['Bulgarie', '+359'],
    ['Burkina Faso', '+226'], ['Burundi', '+257'], ['Cambodge', '+855'],
    ['Canada', '+1'], ['Cap-Vert', '+238'], ['Chili', '+56'],
    ['Chine', '+86'], ['Chypre', '+357'], ['Colombie', '+57'],
    ['Comores', '+269'], ['Congo-Brazzaville', '+242'], ['République démocratique du Congo', '+243'],
    ['Corée du Nord', '+850'], ['Corée du Sud', '+82'], ['Costa Rica', '+506'],
    ['Côte d\'Ivoire', '+225'], ['Croatie', '+385'], ['Cuba', '+53'],
    ['Danemark', '+45'], ['Djibouti', '+253'], ['Dominique', '+1-767'],
    ['Égypte', '+20'], ['Émirats arabes unis', '+971'], ['Équateur', '+593'],
    ['Érythrée', '+291'], ['Espagne', '+34'], ['Estonie', '+372'],
    ['Eswatini', '+268'], ['États-Unis', '+1'], ['Éthiopie', '+251'],
    ['Fidji', '+679'], ['Finlande', '+358'], ['France', '+33'],
    ['Gabon', '+241'], ['Gambie', '+220'], ['Géorgie', '+995'],
    ['Ghana', '+233'], ['Grèce', '+30'], ['Grenade', '+1-473'],
    ['Guatemala', '+502'], ['Guinée', '+224'], ['Guinée-Bissau', '+245'],
    ['Guinée équatoriale', '+240'], ['Guyana', '+592'], ['Haïti', '+509'],
    ['Honduras', '+504'], ['Hongrie', '+36'], ['Îles Marshall', '+692'],
    ['Îles Salomon', '+677'], ['Inde', '+91'], ['Indonésie', '+62'],
    ['Irak', '+964'], ['Iran', '+98'], ['Irlande', '+353'],
    ['Islande', '+354'], ['Israël', '+972'], ['Italie', '+39'],
    ['Jamaïque', '+1-876'], ['Japon', '+81'], ['Jordanie', '+962'],
    ['Kazakhstan', '+7'], ['Kenya', '+254'], ['Kirghizistan', '+996'],
    ['Kiribati', '+686'], ['Koweït', '+965'], ['Laos', '+856'],
    ['Lesotho', '+266'], ['Lettonie', '+371'], ['Liban', '+961'],
    ['Liberia', '+231'], ['Libye', '+218'], ['Liechtenstein', '+423'],
    ['Lituanie', '+370'], ['Luxembourg', '+352'], ['Macédoine du Nord', '+389'],
    ['Madagascar', '+261'], ['Malaisie', '+60'], ['Malawi', '+265'],
    ['Maldives', '+960'], ['Mali', '+223'], ['Malte', '+356'],
    ['Maroc', '+212'], ['Maurice', '+230'], ['Mauritanie', '+222'],
    ['Mexique', '+52'], ['Micronésie', '+691'], ['Moldavie', '+373'],
    ['Monaco', '+377'], ['Mongolie', '+976'], ['Monténégro', '+382'],
    ['Mozambique', '+258'], ['Namibie', '+264'], ['Nauru', '+674'],
    ['Népal', '+977'], ['Nicaragua', '+505'], ['Niger', '+227'],
    ['Nigeria', '+234'], ['Norvège', '+47'], ['Nouvelle-Zélande', '+64'],
    ['Oman', '+968'], ['Ouganda', '+256'], ['Ouzbékistan', '+998'],
    ['Pakistan', '+92'], ['Palaos', '+680'], ['Panama', '+507'],
    ['Papouasie-Nouvelle-Guinée', '+675'], ['Paraguay', '+595'], ['Pays-Bas', '+31'],
    ['Pérou', '+51'], ['Philippines', '+63'], ['Pologne', '+48'],
    ['Portugal', '+351'], ['Qatar', '+974'], ['République centrafricaine', '+236'],
    ['République dominicaine', '+1-809'], ['Tchéquie', '+420'], ['Roumanie', '+40'],
    ['Royaume-Uni', '+44'], ['Russie', '+7'], ['Rwanda', '+250'],
    ['Saint-Christophe-et-Niévès', '+1-869'], ['Saint-Marin', '+378'],
    ['Saint-Vincent-et-les-Grenadines', '+1-784'], ['Sainte-Lucie', '+1-758'],
    ['Salvador', '+503'], ['Samoa', '+685'], ['Sao Tomé-et-Principe', '+239'],
    ['Sénégal', '+221'], ['Serbie', '+381'], ['Seychelles', '+248'],
    ['Sierra Leone', '+232'], ['Singapour', '+65'], ['Slovaquie', '+421'],
    ['Slovénie', '+386'], ['Somalie', '+252'], ['Soudan', '+249'],
    ['Soudan du Sud', '+211'], ['Sri Lanka', '+94'], ['Suède', '+46'],
    ['Suisse', '+41'], ['Suriname', '+597'], ['Syrie', '+963'],
    ['Tadjikistan', '+992'], ['Tanzanie', '+255'], ['Tchad', '+235'],
    ['Thaïlande', '+66'], ['Timor oriental', '+670'], ['Togo', '+228'],
    ['Tonga', '+676'], ['Trinité-et-Tobago', '+1-868'], ['Tunisie', '+216'],
    ['Turkménistan', '+993'], ['Turquie', '+90'], ['Tuvalu', '+688'],
    ['Ukraine', '+380'], ['Uruguay', '+598'], ['Vanuatu', '+678'],
    ['Vatican', '+379'], ['Venezuela', '+58'], ['Viêt Nam', '+84'],
    ['Yémen', '+967'], ['Zambie', '+260'], ['Zimbabwe', '+263']
  ];

  const regionSelect = document.getElementById('region');
  const villeSelect = document.getElementById('ville');
  const indicatifSelect = document.getElementById('indicatif');

  Object.keys(REGIONS).forEach(region => {
    const opt = document.createElement('option');
    opt.value = region;
    opt.textContent = region;
    regionSelect.appendChild(opt);
  });

  INDICATIFS.forEach(([pays, code]) => {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = `${pays} (${code})`;
    indicatifSelect.appendChild(opt);
  });

  function remplirVilles() {
    const region = regionSelect.value;
    villeSelect.innerHTML = '';

    const placeholder = document.createElement('option');
    placeholder.value = '';
    placeholder.disabled = true;
    placeholder.selected = true;
    villeSelect.appendChild(placeholder);

    if (!region) {
      placeholder.textContent = "Sélectionnez d'abord une région";
      villeSelect.disabled = true;
      return;
    }

    placeholder.textContent = 'Sélectionnez une ville';
    (REGIONS[region] || []).forEach(ville => {
      const opt = document.createElement('option');
      opt.value = ville;
      opt.textContent = ville;
      villeSelect.appendChild(opt);
    });
    villeSelect.disabled = false;
    villeSelect.classList.remove('invalid');
  }

  regionSelect.addEventListener('change', remplirVilles);
  remplirVilles();

  /* =========================================================
     LIMITE DE 3 SUJETS
     ========================================================= */
  const MAX_SUJETS = 3;
  const subjectHint = document.getElementById('subjectHint');
  const HINT_DEFAULT = '3 sujets maximum.';
  const HINT_LIMIT = 'Vous pouvez sélectionner au maximum 3 sujets.';

  form.querySelectorAll('input[name="q5"]').forEach(input => {
    input.addEventListener('change', () => {
      if (form.querySelectorAll('input[name="q5"]:checked').length > MAX_SUJETS) {
        input.checked = false;
        subjectHint.textContent = HINT_LIMIT;
        subjectHint.classList.add('warn');
        showToast(HINT_LIMIT, true);
        return;
      }
      subjectHint.textContent = HINT_DEFAULT;
      subjectHint.classList.remove('warn');
    });
  });

  /* =========================================================
     MODALE « VOS INFORMATIONS »
     ========================================================= */
  const partiModal = document.getElementById('participer-modal');
  const partiModalClose = document.getElementById('participerModalClose');
  const openFormBtn = document.getElementById('openFormBtn');
  let modaleOuverte = false;

  function ouvrirModale() {
    modaleOuverte = true;
    partiModal.classList.add('is-open');
    partiModal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('participer-modal-open');
    requestAnimationFrame(() => document.getElementById('nom').focus());
  }

  function fermerModale() {
    if (!modaleOuverte) return;
    modaleOuverte = false;
    partiModal.classList.remove('is-open');
    partiModal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('participer-modal-open');
    openFormBtn.focus();
  }

  partiModalClose.addEventListener('click', fermerModale);
  partiModal.addEventListener('click', (e) => {
    if (e.target === partiModal) fermerModale();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modaleOuverte) fermerModale();
  });
  partiModal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab' || !modaleOuverte) return;
    const focusables = partiModal.querySelectorAll(
      'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* =========================================================
     VALIDATION
     ========================================================= */
  function validerChamps() {
    // 1. Champs obligatoires
    const fields = ['nom', 'prenoms', 'region', 'ville', 'telephone', 'email'];
    let firstInvalid = null;
    fields.forEach(f => {
      const el = document.getElementById(f);
      const empty = !el.value.trim();
      setInvalid(el, empty);
      if (empty && !firstInvalid) firstInvalid = el;
    });

    // Email basique
    const emailEl = document.getElementById('email');
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailEl.value.trim());
    if (emailEl.value.trim() && !emailOk) {
      setInvalid(emailEl, true);
      if (!firstInvalid) firstInvalid = emailEl;
    }

    // Consentement
    const consent = document.getElementById('consent');
    if (!consent.checked) {
      showToast('Veuillez accepter les règles de confidentialité.', true);
      consent.focus();
      return false;
    }

    if (firstInvalid) {
      showToast('Veuillez remplir tous les champs obligatoires.', true);
      firstInvalid.focus();
      return false;
    }
    return true;
  }

  function validerQuestions() {
    // 2. Questions à choix unique
    ['q1','q2','q3','age'].forEach(q => {
      const qEl = document.querySelector(`.question[data-group="${q}"]`);
      const checked = document.querySelector(`input[name="${q}"]:checked`);
      qEl.classList.toggle('has-error', !checked);
    });

    if (document.querySelector('.question.has-error')) {
      showToast('Veuillez répondre à toutes les questions.', true);
      return false;
    }

    // 3. q4 et q5 : au moins une case
    ['q4','q5'].forEach(q => {
      const qEl = document.querySelector(`.question[data-group="${q}"]`);
      const checked = document.querySelector(`input[name="${q}"]:checked`);
      qEl.classList.toggle('has-error', !checked);
    });
    if (document.querySelector('.question.has-error')) {
      showToast('Veuillez sélectionner au moins une option pour chaque question.', true);
      return false;
    }
    return true;
  }

  openFormBtn.addEventListener('click', () => {
    if (!validerQuestions()) return;
    ouvrirModale();
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (submitting) return;

    if (!validerChamps()) return;
    if (!validerQuestions()) return;

    // 4. Collecte des données
    const emailEl = document.getElementById('email');
    const data = {
      identite: {
        nom: document.getElementById('nom').value.trim(),
        prenoms: document.getElementById('prenoms').value.trim(),
        region: document.getElementById('region').value.trim(),
        ville: document.getElementById('ville').value.trim(),
        telephone: indicatifSelect.value + ' ' + document.getElementById('telephone').value.trim(),
        email: emailEl.value.trim()
      },
      situation_electorale: {
        vote_derniere_election: document.querySelector('input[name="q1"]:checked').value,
        carte_electorale: document.querySelector('input[name="q2"]:checked').value,
        encarte_parti: document.querySelector('input[name="q3"]:checked').value,
        tranche_age: document.querySelector('input[name="age"]:checked').value
      },
      engagement: {
        participation: Array.from(document.querySelectorAll('input[name="q4"]:checked')).map(i => i.value),
        sujet_prioritaire: Array.from(document.querySelectorAll('input[name="q5"]:checked')).map(i => i.value),
        amelioration: amelioration.value.trim()
      },
      consentement: {
        donne: true,
        horodatage: new Date().toISOString(),
        texte: document.querySelector('label[for="consent"]').textContent.trim()
      }
    };

    if (!ENDPOINT) {
      showToast("Le service d'envoi n'est pas encore configuré. Écrivez-nous à support@moncandidat.net.", true);
      return;
    }

    submitting = true;
    submitBtn.disabled = true;
    submitBtn.setAttribute('aria-busy', 'true');
    submitBtn.textContent = 'Envoi en cours…';

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        signal: controller.signal
      });
      if (!response.ok) throw new Error('HTTP ' + response.status);
      fermerModale();
      showToast('✓ Merci ! Votre participation a bien été enregistrée.');
    } catch (err) {
      console.error('Échec de l’envoi de la participation :', err);
      const message = err.name === 'AbortError'
        ? 'Le service ne répond pas. Vérifiez votre connexion et réessayez.'
        : "Échec de l'envoi. Vérifiez votre connexion et réessayez, ou écrivez à support@moncandidat.net.";
      showToast(message, true);
    } finally {
      clearTimeout(timer);
      submitting = false;
      submitBtn.disabled = false;
      submitBtn.removeAttribute('aria-busy');
      submitBtn.innerHTML = submitLabel;
    }
  });

  /* =========================================================
     RESET
     ========================================================= */
  document.getElementById('resetBtn').addEventListener('click', () => {
    if (!confirm('Voulez-vous vraiment réinitialiser le formulaire ?')) return;
    fermerModale();
    form.reset();
    remplirVilles();
    document.querySelectorAll('.invalid').forEach(el => el.classList.remove('invalid'));
    document.querySelectorAll('.has-error').forEach(el => el.classList.remove('has-error'));
    charCounter.textContent = '0/25';
    charCounter.classList.remove('warn');
    subjectHint.textContent = HINT_DEFAULT;
    subjectHint.classList.remove('warn');
    updateProgress();
    showToast('Formulaire réinitialisé.');
  });

  /* Retirer l'état invalid au saisie */
  form.querySelectorAll('input, select').forEach(el => {
    ['input', 'change'].forEach(evt => {
      el.addEventListener(evt, () => el.classList.remove('invalid'));
    });
  });
  form.querySelectorAll('input[type="radio"], input[type="checkbox"]').forEach(input => {
    input.addEventListener('change', () => {
      const q = input.closest('.question');
      if (q) q.classList.remove('has-error');
    });
  });
})();

/* ======================================================== footer */
(function () {
// ===== Gestion de la soumission du formulaire d'abonnement =====
  const form = document.getElementById('newsletter-form');
  const input = document.getElementById('newsletter-email');
  const successMsg = document.getElementById('newsletter-success');

  form.addEventListener('submit', function (e) {
    e.preventDefault(); // Empêche le rechargement de la page

    const email = input.value.trim();
    // Validation simple du format e-mail
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (!isValid) {
      input.focus();
      input.style.boxShadow = '0 0 0 2px rgba(250,204,21,.35)';
      setTimeout(() => { input.style.boxShadow = 'none'; }, 1500);
      return;
    }

    // Confirmation affichée sous le formulaire
    successMsg.hidden = false;
    successMsg.textContent = 'Merci ! Votre inscription est confirmée (' + email + ').';
    input.value = '';

    // Masque le message après quelques secondes
    setTimeout(() => { successMsg.hidden = true; }, 5000);
  });
})();
