/* ============================================================
   DASHBOARD CAMPAGNE — point d'entrée JavaScript
   Assemblage : données (DEMO) → shell (thème/nav/routeur) →
   modules de vues → démarrage. Aucun build requis.
   ============================================================ */

/* ============================================================
   DONNÉES DE DÉMONSTRATION — objet unique facile à remplacer
   ------------------------------------------------------------
   Chaque clé correspond à une vue du dashboard. Pour brancher de
   vraies données, remplacez le contenu de ces objets (mêmes formes)
   ou injectez-les via une API : le reste du code n'en dépend pas.
   ============================================================ */
const DEMO = {

  /* --- Accueil : web / social / stats + carte --- */
  accueil: {
  web: {
    label: "WEB",
    visitors: { humans: 12450, robots: 2130, crawlers: 870 },
    participants: 4620,
    potentials: 1533,
    topArticles: [
      { title: "Programme municipal 2027", views: 3420 },
      { title: "Meeting de Nylon — retour en images", views: 2180 },
      { title: "Rencontre avec les chefs de quartier", views: 1745 }
    ],
    // Données d'évolution (nombre/temps)
    series: {
      labels: ["Sem 1","Sem 2","Sem 3","Sem 4","Sem 5","Sem 6","Sem 7","Sem 8"],
      datasets: [
        { name:"Visiteurs humains", color:"#FACC15", data:[1200,1650,1980,2310,2580,2900,3100,3420] },
        { name:"Robots",            color:"#16A34A", data:[180,260,310,380,420,470,510,540] },
        { name:"Crawlers",          color:"#DC2626", data:[90,120,150,180,210,240,260,280] }
      ]
    },
    // Répartition (camembert)
    pie: {
      labels: ["Humains","Robots","Crawlers"],
      values: [12450,2130,870],
      colors: ["#FACC15","#16A34A","#DC2626"]
    },
    // Histogramme
    bar: {
      labels: ["Article 1","Article 2","Article 3","Participants","Potentiels"],
      values: [3420,2180,1745,4620,1533],
      color: "#FACC15"
    }
  },

  social: {
    label: "SOCIAL",
    totals: {
      posts: 10486,
      likes: 8234,
      comments: 2252
    },
    byNetwork: {
      TikTok:   7845,
      Facebook: 1589,
      X:        987,
      Instagram:65
    },
    series: {
      labels: ["Sem 1","Sem 2","Sem 3","Sem 4","Sem 5","Sem 6","Sem 7","Sem 8"],
      datasets: [
        { name:"TikTok",    color:"#FACC15", data:[620,980,1420,1860,2210,2580,2790,3010] },
        { name:"Facebook",  color:"#16A34A", data:[180,260,340,420,510,600,680,740] },
        { name:"X",         color:"#DC2626", data:[110,160,210,260,310,360,400,440] },
        { name:"Instagram", color:"#A16207", data:[5,10,15,20,25,30,35,40] }
      ]
    },
    pie: {
      labels: ["TikTok","Facebook","X","Instagram"],
      values: [7845,1589,987,65],
      colors: ["#FACC15","#16A34A","#DC2626","#A16207"]
    },
    bar: {
      labels: ["Posts","Likes","Commentaires"],
      values: [10486,8234,2252],
      color: "#16A34A"
    }
  },

  stats: {
    label: "STATS",
    age: { "18-25":22, "26-35":28, "36-50":26, "51-65":16, "65+":8 },
    sex: { Hommes:784, Femmes:984 },
    party: { total:500, PCRN:400, autres:100 },
    voterCard: 156,
    resident5: 88, // %
    series: {
      labels: ["18-25","26-35","36-50","51-65","65+"],
      datasets: [
        { name:"% par tranche d'âge", color:"#FACC15", data:[22,28,26,16,8] }
      ]
    },
    pie: {
      labels: ["Hommes","Femmes"],
      values: [784,984],
      colors: ["#FACC15","#16A34A"]
    },
    bar: {
      labels: ["Encartés PCRN","Encartés autres","Carte électorale","Résidents 5e (%)"],
      values: [400,100,156,88],
      color: "#16A34A"
    }
  },

  /* Quartiers de Douala 5e — polygones de démonstration */
  quarters: [
    { name:"Logbaba",    color:"#FACC15", pop:"82k", poly:[[4.080,9.710],[4.095,9.712],[4.098,9.725],[4.083,9.728],[4.072,9.720]] },
    { name:"Ndogbong",   color:"#16A34A", pop:"64k", poly:[[4.095,9.712],[4.110,9.710],[4.115,9.722],[4.098,9.725]] },
    { name:"Makepe",     color:"#DC2626", pop:"71k", poly:[[4.110,9.710],[4.125,9.708],[4.130,9.720],[4.115,9.722]] },
    { name:"Nylon",      color:"#FDE047", pop:"95k", poly:[[4.072,9.720],[4.083,9.728],[4.080,9.742],[4.065,9.740],[4.060,9.728]] },
    { name:"PK8",        color:"#CA8A04", pop:"48k", poly:[[4.083,9.728],[4.098,9.725],[4.102,9.740],[4.080,9.742]] },
    { name:"PK10",       color:"#F87171", pop:"55k", poly:[[4.098,9.725],[4.115,9.722],[4.118,9.738],[4.102,9.740]] },
    { name:"PK12",       color:"#A16207", pop:"39k", poly:[[4.115,9.722],[4.130,9.720],[4.135,9.735],[4.118,9.738]] },
    { name:"Bassa",      color:"#4ADE80", pop:"60k", poly:[[4.060,9.728],[4.065,9.740],[4.055,9.752],[4.045,9.742]] }
  ],

  /* Points d'événements et agenda sur la carte */
  events: [
    { type:"event",  lat:4.085, lng:9.718, label:"Grand meeting — Logbaba" },
    { type:"event",  lat:4.108, lng:9.715, label:"Portes ouvertes — Ndogbong" },
    { type:"event",  lat:4.072, lng:9.735, label:"Caravane — Nylon" }
  ],
  agenda: [
    { type:"agenda", lat:4.120, lng:9.714, label:"Permanence — Makepe (15 déc.)" },
    { type:"agenda", lat:4.090, lng:9.732, label:"Réunion de quartier — PK8 (18 déc.)" },
    { type:"agenda", lat:4.055, lng:9.748, label:"Forum jeunesse — Bassa (22 déc.)" }
  ]
},

  /* --- Landing : hero, candidat, programme, actualité, galerie, participer --- */
  landing: {
  /* --- HERO : slider (titre, sous-titre, bouton, images) --- */
  hero: {
    slides: [
      { id: 1, title: "Ensemble, bâtissons Douala 5e", subtitle: "Une vision portée par la jeunesse et l'expérience.", buttonText: "Rejoindre la campagne", images: [] },
      { id: 2, title: "Proximité, transparence, action", subtitle: "Des engagements concrets pour chaque quartier.", buttonText: "Découvrir le programme", images: [] },
      { id: 3, title: "2027 : l'année du renouveau", subtitle: "Législatives et municipales, un double scrutin décisif.", buttonText: "Je participe", images: [] }
    ]
  },

  /* --- CANDIDAT : bienvenue, bio, équipe, suppléants --- */
  candidat: {
    welcome: "Chères citoyennes, chers citoyens du Douala 5e, c'est avec humilité et détermination que je porte notre projet commun pour les années à venir.",
    bio: {
      image: "",
      text: "Né à Douala, engagé depuis plus de 15 ans dans la vie associative et locale, je connais les forces et les défis de notre arrondissement. Mon parcours d'élu et de professionnel me permet de proposer un projet réaliste, ambitieux et centré sur les habitants."
    },
    team: {
      image: "",
      text: "Une équipe pluraliste, paritaire et représentative de la diversité du 5e : chefs de quartiers, jeunes entrepreneurs, femmes leaders, universitaires et acteurs de la société civile."
    },
    deputies: {
      image: "",
      text: "Des suppléants engagés, issus de la société civile et du tissu économique local, prêts à relayer chaque voix et à porter les dossiers prioritaires à l'Assemblée."
    }
  },

  /* --- PROGRAMME : événements + agenda --- */
  programme: {
    events: [
      { id: 1, title: "Meeting de lancement", date: "2026-12-15", time: "17:00", location: "Esplanade de Ndogbong", description: "Grande rencontre publique d'ouverture de campagne." },
      { id: 2, title: "Forum jeunesse", date: "2026-12-22", time: "15:00", location: "Salle des fêtes de Bonamoussadi", description: "Ateliers participatifs avec les jeunes du 5e." },
      { id: 3, title: "Portes ouvertes programme", date: "2027-01-10", time: "10:00", location: "Siège de campagne", description: "Présentation détaillée des 30 engagements." }
    ],
    agenda: [
      { id: 1, title: "Réunion de coordination", date: "2026-12-05", time: "18:30", notes: "Préparation meeting lancement" },
      { id: 2, title: "Formation assesseurs", date: "2026-12-12", time: "09:00", notes: "Salle Mandela" }
    ]
  },

  /* --- ACTUALITÉ : articles du blog (sélection max 7) --- */
  actualite: {
    allArticles: [
      { id: 1, title: "Notre projet pour l'éducation", date: "2026-11-28", featured: true },
      { id: 2, title: "Rencontre avec les chefs de quartiers", date: "2026-11-25", featured: true },
      { id: 3, title: "Santé : 5 mesures concrètes", date: "2026-11-20", featured: false },
      { id: 4, title: "Mobilité : repenser les transports", date: "2026-11-15", featured: true },
      { id: 5, title: "Jeunesse et emploi", date: "2026-11-10", featured: false },
      { id: 6, title: "Environnement et salubrité", date: "2026-11-05", featured: false },
      { id: 7, title: "Culture : soutenir la création locale", date: "2026-10-30", featured: false },
      { id: 8, title: "Sécurité de proximité", date: "2026-10-22", featured: false },
      { id: 9, title: "Digitalisation des services", date: "2026-10-15", featured: false }
    ]
  },

  /* --- GALERIE : vidéos + images --- */
  galerie: {
    videos: [
      { id: 1, title: "Discours de candidature", url: "https://exemple.com/video1", thumbnail: "" },
      { id: 2, title: "Témoignages habitants", url: "https://exemple.com/video2", thumbnail: "" }
    ],
    images: [
      { id: 1, title: "Meeting Ndogbong", src: "" },
      { id: 2, title: "Rencontre Bonamoussadi", src: "" },
      { id: 3, title: "Atelier jeunesse", src: "" }
    ]
  },

  /* --- PARTICIPER : formulaire + questions (max 6) --- */
  participer: {
    form: {
      title: "Rejoignez la campagne",
      description: "Remplissez ce formulaire pour recevoir nos actualités et participer aux actions.",
      fields: [
        { id: 1, label: "Nom complet", type: "text", required: true },
        { id: 2, label: "Email", type: "email", required: true },
        { id: 3, label: "Quartier", type: "text", required: false }
      ]
    },
    questions: [
      { id: 1, text: "Quelle est votre priorité pour le Douala 5e ?", type: "choice" },
      { id: 2, text: "Souhaitez-vous devenir bénévole ?", type: "yesno" },
      { id: 3, text: "Comment avez-vous connu la campagne ?", type: "choice" }
    ]
  }
},

  /* --- Participants / donateurs / archives --- */
  liste: {
    quartiers: [
  { nom:"Kotto",             couleur:"#FACC15" },
  { nom:"Bonamoussadi",      couleur:"#16A34A" },
  { nom:"Makèpè Missokè",    couleur:"#DC2626" },
  { nom:"Ndokoti",           couleur:"#FACC15" },
  { nom:"Ndogbong",          couleur:"#FDE047" },
  { nom:"Ndoghem",           couleur:"#CA8A04" },
  { nom:"Ndogbati",          couleur:"#15803D" },
  { nom:"Logpom",            couleur:"#A16207" },
  { nom:"Bépanda",           couleur:"#F87171" },
  { nom:"Kotto Bassin",      couleur:"#4ADE80" }
],
    ages: ["18-25","26-35","36-45","46-55","56-65","66+"],
    sources: ["formulaire","admin","AI Master"],
    methodes: ["Orange Money","MTN MoMo","Espèces","Virement","Carte bancaire"],
    villes: ["Douala","Yaoundé","Bafoussam","Limbé","Édéa"],
    hors: "Hors circonscription",
    participants: [
    {nom:"Ngosso",prenom:"Alain",email:"alain.ngosso@example.cm",tel:"+237 655 12 40 18",ville:"Douala",residence:"Kotto",age:"26-35",scrutateur:"oui",benevole:"non",donateur:"oui",carte:"oui",creePar:"formulaire"},
    {nom:"Mbarga",prenom:"Sylvie",email:"sylvie.mbarga@example.cm",tel:"+237 677 45 09 22",ville:"Douala",residence:"Bonamoussadi",age:"36-45",scrutateur:"oui",benevole:"oui",donateur:"oui",carte:"oui",creePar:"formulaire"},
    {nom:"Ekwalla",prenom:"Jean",email:"jean.ekwalla@example.cm",tel:"+237 699 33 71 05",ville:"Douala",residence:"Ndokoti",age:"46-55",scrutateur:"non",benevole:"oui",donateur:"non",carte:"oui",creePar:"admin"},
    {nom:"Ndoumbé",prenom:"Clarisse",email:"clarisse.ndoumbe@example.cm",tel:"+237 651 88 12 47",ville:"Douala",residence:"Logpom",age:"18-25",scrutateur:"non",benevole:"oui",donateur:"non",carte:"non",creePar:"formulaire"},
    {nom:"Tchoumi",prenom:"Patrick",email:"patrick.tchoumi@example.cm",tel:"+237 678 20 55 90",ville:"Yaoundé",residence:"Hors circonscription",age:"36-45",scrutateur:"non",benevole:"non",donateur:"oui",carte:"oui",creePar:"AI Master"},
    {nom:"Fotso",prenom:"Aline",email:"aline.fotso@example.cm",tel:"+237 690 74 31 26",ville:"Douala",residence:"Makèpè Missokè",age:"26-35",scrutateur:"oui",benevole:"non",donateur:"oui",carte:"oui",creePar:"formulaire"},
    {nom:"Bell",prenom:"Samuel",email:"samuel.bell@example.cm",tel:"+237 655 09 87 14",ville:"Douala",residence:"Ndogbong",age:"56-65",scrutateur:"oui",benevole:"non",donateur:"oui",carte:"oui",creePar:"admin"},
    {nom:"Yonga",prenom:"Mireille",email:"mireille.yonga@example.cm",tel:"+237 677 62 18 03",ville:"Douala",residence:"Ndoghem",age:"26-35",scrutateur:"non",benevole:"oui",donateur:"non",carte:"oui",creePar:"formulaire"},
    {nom:"Kamdem",prenom:"Yves",email:"yves.kamdem@example.cm",tel:"+237 699 41 26 77",ville:"Bafoussam",residence:"Hors circonscription",age:"46-55",scrutateur:"non",benevole:"non",donateur:"oui",carte:"non",creePar:"formulaire"},
    {nom:"Epassi",prenom:"Nadège",email:"nadege.epassi@example.cm",tel:"+237 651 30 99 62",ville:"Douala",residence:"Bépanda",age:"36-45",scrutateur:"oui",benevole:"oui",donateur:"non",carte:"oui",creePar:"AI Master"},
    {nom:"Moukoko",prenom:"Didier",email:"didier.moukoko@example.cm",tel:"+237 678 55 44 21",ville:"Douala",residence:"Kotto Bassin",age:"18-25",scrutateur:"non",benevole:"oui",donateur:"non",carte:"non",creePar:"formulaire"},
    {nom:"Njoh",prenom:"Estelle",email:"estelle.njoh@example.cm",tel:"+237 690 12 78 35",ville:"Douala",residence:"Ndogbati",age:"26-35",scrutateur:"oui",benevole:"non",donateur:"oui",carte:"oui",creePar:"formulaire"},
    {nom:"Ebodé",prenom:"Marcel",email:"marcel.ebode@example.cm",tel:"+237 655 47 63 08",ville:"Limbé",residence:"Hors circonscription",age:"66+",scrutateur:"non",benevole:"non",donateur:"oui",carte:"oui",creePar:"admin"},
    {nom:"Ngando",prenom:"Prisca",email:"prisca.ngando@example.cm",tel:"+237 677 91 25 40",ville:"Douala",residence:"Kotto",age:"36-45",scrutateur:"oui",benevole:"oui",donateur:"oui",carte:"oui",creePar:"formulaire"},
    {nom:"Sone",prenom:"Bernard",email:"bernard.sone@example.cm",tel:"+237 699 68 03 57",ville:"Douala",residence:"Bonamoussadi",age:"46-55",scrutateur:"non",benevole:"non",donateur:"non",carte:"oui",creePar:"AI Master"},
    {nom:"Dibongue",prenom:"Rachelle",email:"rachelle.dibongue@example.cm",tel:"+237 651 22 86 19",ville:"Douala",residence:"Logpom",age:"18-25",scrutateur:"non",benevole:"oui",donateur:"non",carte:"non",creePar:"formulaire"},
    {nom:"Mpondo",prenom:"Hervé",email:"herve.mpondo@example.cm",tel:"+237 678 39 50 74",ville:"Douala",residence:"Ndokoti",age:"56-65",scrutateur:"oui",benevole:"non",donateur:"oui",carte:"oui",creePar:"admin"},
    {nom:"Nkolo",prenom:"Sandrine",email:"sandrine.nkolo@example.cm",tel:"+237 690 65 14 92",ville:"Édéa",residence:"Hors circonscription",age:"26-35",scrutateur:"non",benevole:"non",donateur:"oui",carte:"non",creePar:"formulaire"},
    {nom:"Bilé",prenom:"Guy",email:"guy.bile@example.cm",tel:"+237 655 73 28 60",ville:"Douala",residence:"Ndogbong",age:"36-45",scrutateur:"oui",benevole:"oui",donateur:"non",carte:"oui",creePar:"formulaire"},
    {nom:"Essomba",prenom:"Léa",email:"lea.essomba@example.cm",tel:"+237 677 04 96 31",ville:"Douala",residence:"Makèpè Missokè",age:"18-25",scrutateur:"non",benevole:"oui",donateur:"non",carte:"oui",creePar:"AI Master"},
    {nom:"Ntone",prenom:"Fabrice",email:"fabrice.ntone@example.cm",tel:"+237 699 87 52 13",ville:"Douala",residence:"Bépanda",age:"46-55",scrutateur:"oui",benevole:"non",donateur:"oui",carte:"oui",creePar:"formulaire"},
    {nom:"Manga",prenom:"Odile",email:"odile.manga@example.cm",tel:"+237 651 46 07 85",ville:"Douala",residence:"Ndoghem",age:"66+",scrutateur:"non",benevole:"non",donateur:"oui",carte:"oui",creePar:"admin"},
    {nom:"Ekambi",prenom:"Serge",email:"serge.ekambi@example.cm",tel:"+237 678 13 74 29",ville:"Douala",residence:"Kotto Bassin",age:"26-35",scrutateur:"oui",benevole:"oui",donateur:"non",carte:"non",creePar:"formulaire"},
    {nom:"Ndi",prenom:"Aurélie",email:"aurelie.ndi@example.cm",tel:"+237 690 59 31 68",ville:"Douala",residence:"Ndogbati",age:"36-45",scrutateur:"oui",benevole:"non",donateur:"oui",carte:"oui",creePar:"formulaire"},
    {nom:"Tamba",prenom:"Roger",email:"roger.tamba@example.cm",tel:"+237 655 82 46 07",ville:"Yaoundé",residence:"Hors circonscription",age:"46-55",scrutateur:"non",benevole:"non",donateur:"oui",carte:"oui",creePar:"AI Master"},
    {nom:"Bikoi",prenom:"Chantal",email:"chantal.bikoi@example.cm",tel:"+237 677 35 19 84",ville:"Douala",residence:"Kotto",age:"56-65",scrutateur:"oui",benevole:"oui",donateur:"oui",carte:"oui",creePar:"formulaire"},
    {nom:"Ngwa",prenom:"Éric",email:"eric.ngwa@example.cm",tel:"+237 699 26 80 43",ville:"Douala",residence:"Bonamoussadi",age:"18-25",scrutateur:"non",benevole:"oui",donateur:"non",carte:"non",creePar:"formulaire"},
    {nom:"Etondè",prenom:"Josiane",email:"josiane.etonde@example.cm",tel:"+237 651 94 62 30",ville:"Douala",residence:"Logpom",age:"26-35",scrutateur:"oui",benevole:"non",donateur:"oui",carte:"oui",creePar:"admin"},
    {nom:"Lobe",prenom:"Armand",email:"armand.lobe@example.cm",tel:"+237 678 70 15 56",ville:"Douala",residence:"Ndokoti",age:"36-45",scrutateur:"non",benevole:"non",donateur:"non",carte:"oui",creePar:"formulaire"},
    {nom:"Ndjock",prenom:"Béatrice",email:"beatrice.ndjock@example.cm",tel:"+237 690 41 27 93",ville:"Douala",residence:"Ndogbong",age:"46-55",scrutateur:"oui",benevole:"oui",donateur:"oui",carte:"oui",creePar:"AI Master"},
    {nom:"Mbonda",prenom:"Lionel",email:"lionel.mbonda@example.cm",tel:"+237 655 18 73 42",ville:"Bafoussam",residence:"Hors circonscription",age:"26-35",scrutateur:"non",benevole:"oui",donateur:"non",carte:"non",creePar:"formulaire"},
    {nom:"Nseke",prenom:"Vanessa",email:"vanessa.nseke@example.cm",tel:"+237 677 52 08 61",ville:"Douala",residence:"Makèpè Missokè",age:"18-25",scrutateur:"non",benevole:"oui",donateur:"non",carte:"oui",creePar:"formulaire"},
    {nom:"Ekane",prenom:"Peter",email:"peter.ekane@example.cm",tel:"+237 699 39 64 20",ville:"Douala",residence:"Bépanda",age:"56-65",scrutateur:"oui",benevole:"non",donateur:"oui",carte:"oui",creePar:"admin"},
    {nom:"Ngo Bell",prenom:"Amina",email:"amina.ngobell@example.cm",tel:"+237 651 67 90 15",ville:"Douala",residence:"Ndoghem",age:"36-45",scrutateur:"oui",benevole:"oui",donateur:"oui",carte:"oui",creePar:"formulaire"},
    {nom:"Tchatchoua",prenom:"Boris",email:"boris.tchatchoua@example.cm",tel:"+237 678 24 58 39",ville:"Douala",residence:"Kotto Bassin",age:"26-35",scrutateur:"non",benevole:"non",donateur:"non",carte:"non",creePar:"AI Master"},
    {nom:"Wandji",prenom:"Solange",email:"solange.wandji@example.cm",tel:"+237 690 83 41 72",ville:"Douala",residence:"Ndogbati",age:"46-55",scrutateur:"oui",benevole:"oui",donateur:"oui",carte:"oui",creePar:"formulaire"}
  ],
    donateurs: [
    {nom:"Ngosso",prenom:"Alain",email:"alain.ngosso@example.cm",tel:"+237 655 12 40 18",ville:"Douala",residence:"Kotto",montant:25000,methode:"Orange Money",date:"2026-09-14",recu:"oui",creePar:"formulaire"},
    {nom:"Mbarga",prenom:"Sylvie",email:"sylvie.mbarga@example.cm",tel:"+237 677 45 09 22",ville:"Douala",residence:"Bonamoussadi",montant:50000,methode:"MTN MoMo",date:"2026-09-18",recu:"oui",creePar:"formulaire"},
    {nom:"Tchoumi",prenom:"Patrick",email:"patrick.tchoumi@example.cm",tel:"+237 699 33 71 05",ville:"Yaoundé",residence:"Hors circonscription",montant:100000,methode:"Virement",date:"2026-09-22",recu:"oui",creePar:"formulaire"},
    {nom:"Fotso",prenom:"Aline",email:"aline.fotso@example.cm",tel:"+237 690 74 31 26",ville:"Douala",residence:"Makèpè Missokè",montant:10000,methode:"Orange Money",date:"2026-10-02",recu:"non",creePar:"formulaire"},
    {nom:"Bell",prenom:"Samuel",email:"samuel.bell@example.cm",tel:"+237 655 09 87 14",ville:"Douala",residence:"Ndogbong",montant:75000,methode:"Espèces",date:"2026-10-05",recu:"oui",creePar:"admin"},
    {nom:"Kamdem",prenom:"Yves",email:"yves.kamdem@example.cm",tel:"+237 699 41 26 77",ville:"Bafoussam",residence:"Hors circonscription",montant:20000,methode:"MTN MoMo",date:"2026-10-11",recu:"non",creePar:"formulaire"},
    {nom:"Ebodé",prenom:"Marcel",email:"marcel.ebode@example.cm",tel:"+237 655 47 63 08",ville:"Limbé",residence:"Hors circonscription",montant:150000,methode:"Carte bancaire",date:"2026-10-19",recu:"oui",creePar:"formulaire"},
    {nom:"Ngando",prenom:"Prisca",email:"prisca.ngando@example.cm",tel:"+237 677 91 25 40",ville:"Douala",residence:"Kotto",montant:5000,methode:"Orange Money",date:"2026-10-23",recu:"non",creePar:"formulaire"},
    {nom:"Njoh",prenom:"Estelle",email:"estelle.njoh@example.cm",tel:"+237 690 12 78 35",ville:"Douala",residence:"Ndogbati",montant:30000,methode:"MTN MoMo",date:"2026-11-01",recu:"oui",creePar:"formulaire"},
    {nom:"Mpondo",prenom:"Hervé",email:"herve.mpondo@example.cm",tel:"+237 678 39 50 74",ville:"Douala",residence:"Ndokoti",montant:60000,methode:"Virement",date:"2026-11-04",recu:"oui",creePar:"AI Master"},
    {nom:"Nkolo",prenom:"Sandrine",email:"sandrine.nkolo@example.cm",tel:"+237 690 65 14 92",ville:"Édéa",residence:"Hors circonscription",montant:15000,methode:"Orange Money",date:"2026-11-08",recu:"non",creePar:"formulaire"},
    {nom:"Ntone",prenom:"Fabrice",email:"fabrice.ntone@example.cm",tel:"+237 699 87 52 13",ville:"Douala",residence:"Bépanda",montant:45000,methode:"Espèces",date:"2026-11-12",recu:"oui",creePar:"admin"},
    {nom:"Manga",prenom:"Odile",email:"odile.manga@example.cm",tel:"+237 651 46 07 85",ville:"Douala",residence:"Ndoghem",montant:25000,methode:"MTN MoMo",date:"2026-11-15",recu:"oui",creePar:"formulaire"},
    {nom:"Ndi",prenom:"Aurélie",email:"aurelie.ndi@example.cm",tel:"+237 690 59 31 68",ville:"Douala",residence:"Ndogbati",montant:10000,methode:"Orange Money",date:"2026-11-19",recu:"non",creePar:"formulaire"},
    {nom:"Tamba",prenom:"Roger",email:"roger.tamba@example.cm",tel:"+237 655 82 46 07",ville:"Yaoundé",residence:"Hors circonscription",montant:200000,methode:"Virement",date:"2026-11-22",recu:"oui",creePar:"formulaire"},
    {nom:"Bikoi",prenom:"Chantal",email:"chantal.bikoi@example.cm",tel:"+237 677 35 19 84",ville:"Douala",residence:"Kotto",montant:35000,methode:"MTN MoMo",date:"2026-11-26",recu:"oui",creePar:"formulaire"},
    {nom:"Etondè",prenom:"Josiane",email:"josiane.etonde@example.cm",tel:"+237 651 94 62 30",ville:"Douala",residence:"Logpom",montant:8000,methode:"Orange Money",date:"2026-11-29",recu:"non",creePar:"AI Master"},
    {nom:"Ndjock",prenom:"Béatrice",email:"beatrice.ndjock@example.cm",tel:"+237 690 41 27 93",ville:"Douala",residence:"Ndogbong",montant:120000,methode:"Carte bancaire",date:"2026-12-01",recu:"oui",creePar:"formulaire"}
  ],
    archives: [
    {nom:"Abena",prenom:"Gérard",email:"gerard.abena@example.cm",tel:"+237 655 30 11 74",ville:"Douala",residence:"Kotto",age:"46-55",scrutateur:"non",benevole:"non",donateur:"non",carte:"non",creePar:"formulaire",origine:"participants",archivedAt:"2026-10-08"},
    {nom:"Nkeng",prenom:"Alice",email:"alice.nkeng@example.cm",tel:"+237 677 82 45 09",ville:"Douala",residence:"Logpom",age:"26-35",scrutateur:"non",benevole:"oui",donateur:"non",carte:"oui",creePar:"admin",origine:"participants",archivedAt:"2026-10-14"},
    {nom:"Eyenga",prenom:"Paul",email:"paul.eyenga@example.cm",tel:"+237 699 17 63 28",ville:"Yaoundé",residence:"Hors circonscription",age:"36-45",scrutateur:"non",benevole:"non",donateur:"oui",carte:"non",creePar:"formulaire",origine:"participants",archivedAt:"2026-10-21"},
    {nom:"Mballa",prenom:"Cécile",email:"cecile.mballa@example.cm",tel:"+237 651 75 90 36",ville:"Douala",residence:"Ndokoti",age:"56-65",scrutateur:"oui",benevole:"non",donateur:"non",carte:"oui",creePar:"AI Master",origine:"participants",archivedAt:"2026-10-27"},
    {nom:"Nkoa",prenom:"Serge",email:"serge.nkoa@example.cm",tel:"+237 678 44 28 51",ville:"Douala",residence:"Ndoghem",age:"18-25",scrutateur:"non",benevole:"non",donateur:"non",carte:"non",creePar:"formulaire",origine:"participants",archivedAt:"2026-11-02"},
    {nom:"Bisseck",prenom:"Hélène",email:"helene.bisseck@example.cm",tel:"+237 690 36 82 17",ville:"Douala",residence:"Bépanda",age:"36-45",scrutateur:"non",benevole:"oui",donateur:"oui",carte:"oui",creePar:"formulaire",origine:"participants",archivedAt:"2026-11-06"},
    {nom:"Oyono",prenom:"Didier",email:"didier.oyono@example.cm",tel:"+237 655 91 04 63",ville:"Bafoussam",residence:"Hors circonscription",age:"46-55",scrutateur:"non",benevole:"non",donateur:"non",carte:"non",creePar:"admin",origine:"participants",archivedAt:"2026-11-10"},
    {nom:"Tchinda",prenom:"Laure",email:"laure.tchinda@example.cm",tel:"+237 677 28 57 90",ville:"Douala",residence:"Bonamoussadi",age:"26-35",scrutateur:"oui",benevole:"oui",donateur:"non",carte:"oui",creePar:"formulaire",origine:"participants",archivedAt:"2026-11-14"},
    {nom:"Mvondo",prenom:"Yann",email:"yann.mvondo@example.cm",tel:"+237 699 63 20 48",ville:"Douala",residence:"Kotto Bassin",age:"18-25",scrutateur:"non",benevole:"non",donateur:"non",carte:"non",creePar:"AI Master",origine:"participants",archivedAt:"2026-11-18"},
    {nom:"Ngono",prenom:"Fatou",email:"fatou.ngono@example.cm",tel:"+237 651 09 74 25",ville:"Douala",residence:"Makèpè Missokè",age:"66+",scrutateur:"non",benevole:"non",donateur:"oui",carte:"oui",creePar:"formulaire",origine:"participants",archivedAt:"2026-11-23"},
    {nom:"Ebongue",prenom:"Marc",email:"marc.ebongue@example.cm",tel:"+237 678 65 39 12",ville:"Douala",residence:"Ndogbong",age:"36-45",scrutateur:"oui",benevole:"non",donateur:"non",carte:"oui",creePar:"formulaire",origine:"participants",archivedAt:"2026-11-27"},
    {nom:"Salla",prenom:"Ivan",email:"ivan.salla@example.cm",tel:"+237 690 22 86 57",ville:"Douala",residence:"Ndogbati",age:"26-35",scrutateur:"non",benevole:"oui",donateur:"non",carte:"non",creePar:"admin",origine:"donateurs",archivedAt:"2026-11-30"}
  ],
    inflate: true,
    nomsPool: ["Ngosso","Mbarga","Ekwalla","Ndoumbé","Tchoumi","Fotso","Bell","Yonga","Kamdem","Epassi","Moukoko","Njoh","Ebodé","Ngando","Sone","Dibongue","Mpondo","Nkolo","Bilé","Essomba","Ntone","Manga","Ekambi","Ndi","Tamba","Bikoi","Ngwa","Etondè","Lobe","Ndjock"],
    prenomsPool: ["Alain","Sylvie","Jean","Clarisse","Patrick","Aline","Samuel","Mireille","Yves","Nadège","Didier","Estelle","Marcel","Prisca","Bernard","Rachelle","Hervé","Sandrine","Guy","Léa","Fabrice","Odile","Serge","Aurélie","Roger","Chantal","Éric","Josiane","Armand","Béatrice"]
  },

  /* --- Événements & agenda (quartiers/polygones fictifs) --- */
  evenements: {
    events: [
      { id: "e1", date: '2027-02-06', heure: '10:00', lieu: 'Espace culturel Akwa',      quartier: 'Akwa',         intitule: 'Exposition « Mémoires du Wouri »' },
      { id: "e2", date: '2027-02-14', heure: '16:30', lieu: 'Stade de Bonamoussadi',      quartier: 'Bonamoussadi', intitule: 'Tournoi inter-quartiers' },
      { id: "e3", date: '2027-02-21', heure: '09:00', lieu: 'Marché central',             quartier: 'Deido',        intitule: 'Forum économique des commerçants' },
      { id: "e4", date: '2027-03-01', heure: '18:00', lieu: 'Centre artistique Wouri',    quartier: 'Makepe',       intitule: 'Soirée artistique et slam' }
    ],
    agenda: [
      { id: "e5", date: '2027-02-08', heure: '08:30', lieu: 'Siège de campagne',          quartier: 'Bonapriso',    intitule: 'Réunion des coordinateurs de quartier' },
      { id: "e6", date: '2027-02-12', heure: '15:00', lieu: 'Salle des fêtes de Deido',   quartier: 'Deido',        intitule: 'Rencontre avec les associations de femmes' },
      { id: "e7", date: '2027-02-19', heure: '11:00', lieu: 'École publique de Logbaba',  quartier: 'Logbaba',      intitule: 'Porte-à-porte jeunesse' },
      { id: "e8", date: '2027-02-26', heure: '17:00', lieu: 'Place des fêtes de Bonabéri', quartier: 'Bonabéri',     intitule: 'Meeting de mi-parcours' }
    ],
    months: ['JANV', 'FÉVR', 'MARS', 'AVR', 'MAI', 'JUIN',
                'JUIL', 'AOÛT', 'SEPT', 'OCT', 'NOV', 'DÉC']
  },

  /* --- Actions terrain (matrice d'Eisenhower) --- */
  actions: {
    titre: "LEGISLATIVES ET MUNICIPALES 2027 — DOUALA 5e",
    quartiers: [
      { id: "q1", nom: "Bonabéri" },
      { id: "q2", nom: "Makèpè" },
      { id: "q3", nom: "Ndobo" },
      { id: "q4", nom: "Bépanda" }
    ],
    taches: [
      { id:"t1",  titre:"Réunion de coordination avec les chefs de bloc", quartierId:"q1", quadrant:"ui", type:"Réunion",   date:"2027-02-10", responsable:"Hon. Ngo Bakang",       done:false },
      { id:"t2",  titre:"Porte-à-porte secteur Aluminium",               quartierId:"q1", quadrant:"ni", type:"Porte-à-porte", date:"2027-03-05", responsable:"Équipe A. Mbappe",   done:false },
      { id:"t3",  titre:"Meeting populaire au carrefour Bonabéri",       quartierId:"q1", quadrant:"ui", type:"Meeting",    date:"2027-02-14", responsable:"Coordination 5e",       done:true  },
      { id:"t4",  titre:"Colloque sur l'emploi des jeunes",              quartierId:"q1", quadrant:"nn", type:"Colloque",   date:"2027-04-22", responsable:"Commission jeunesse",   done:false },
      { id:"t5",  titre:"Visite des marchés de Bonabéri",                quartierId:"q1", quadrant:"un", type:"Visite",     date:"2027-02-20", responsable:"Cellule terrain",       done:false },

      { id:"t6",  titre:"Réunion de quartier Makèpè I",                  quartierId:"q2", quadrant:"ui", type:"Réunion",    date:"2027-02-11", responsable:"Chef de quartier",      done:false },
      { id:"t7",  titre:"Distribution de tracts — axe principal",        quartierId:"q2", quadrant:"un", type:"Distribution", date:"2027-02-18", responsable:"Équipe B",            done:false },
      { id:"t8",  titre:"Visite des écoles primaires",                   quartierId:"q2", quadrant:"ni", type:"Visite",     date:"2027-03-12", responsable:"Commission éducation",  done:true  },
      { id:"t9",  titre:"Assemblée générale des femmes de Makèpè",       quartierId:"q2", quadrant:"nn", type:"Meeting",    date:"2027-05-08", responsable:"Cellule femmes",        done:false },

      { id:"t10", titre:"Meeting de proximité Ndobo centre",             quartierId:"q3", quadrant:"ui", type:"Meeting",    date:"2027-02-16", responsable:"Candidat",              done:false },
      { id:"t11", titre:"Réunion avec les transporteurs",                quartierId:"q3", quadrant:"ni", type:"Réunion",    date:"2027-03-02", responsable:"Commission transport",  done:false },
      { id:"t12", titre:"Journée de nettoyage citoyen",                  quartierId:"q3", quadrant:"nn", type:"Visite",     date:"2027-04-05", responsable:"Cellule environnement", done:false },
      { id:"t13", titre:"Visite des PME du secteur",                     quartierId:"q3", quadrant:"un", type:"Visite",     date:"2027-02-25", responsable:"Commission économie",   done:false },

      { id:"t14", titre:"Réunion de coordination Bépanda",               quartierId:"q4", quadrant:"ui", type:"Réunion",    date:"2027-02-12", responsable:"Coordination 5e",       done:false },
      { id:"t15", titre:"Colloque santé communautaire",                  quartierId:"q4", quadrant:"ni", type:"Colloque",   date:"2027-03-20", responsable:"Commission santé",      done:false },
      { id:"t16", titre:"Porte-à-porte Omnisport",                       quartierId:"q4", quadrant:"un", type:"Porte-à-porte", date:"2027-02-19", responsable:"Équipe C",           done:true  },
      { id:"t17", titre:"Tournoi de football inter-quartiers",           quartierId:"q4", quadrant:"nn", type:"Meeting",    date:"2027-06-14", responsable:"Cellule jeunesse",      done:false }
    ],
    quadrants: [
    { key: "ui", label: "Urgent & important" },
    { key: "ni", label: "Pas urgent & important" },
    { key: "un", label: "Urgent & pas important" },
    { key: "nn", label: "Pas urgent & pas important" }
  ],
    types: ["Réunion", "Meeting", "Colloque", "Visite", "Porte-à-porte", "Distribution"]
  },

  /* --- Compte administrateur connecté --- */
  profil: {
    nom: "Henri Mbarga",
    initiales: "HM",
    email: "h.mbarga@douala5.cm",
    role: "Superadmin",
    circonscription: "Douala 5e (DLA 5)",
    telephone: "+237 655 00 11 22",
    creeLe: "2025-01-12",
    derniereConnexion: "2026-12-02 08:14",
    sessions: [
      { libelle: "Double authentification (2FA)", actif: true },
      { libelle: "Code PIN de validation", actif: true },
      { libelle: "Alertes de connexion par e-mail", actif: true }
    ]
  }
};

/* ============================================================
   PERSISTANCE : sauvegarde locale des modifications (localStorage)
   ------------------------------------------------------------
   Les modules mutent DEMO en place ; deux magasins internes (liste,
   actions) s'enregistrent ici. Sauvegarde à la fermeture/navigation.
   ============================================================ */
const AppStore = (function () {
  "use strict";
  /* shortcut: pas de réinitialisation ni de migration de schéma — incrémenter
     la version de KEY pour repartir des données de démonstration. */
  const KEY = "moncandidat:data:v1";
  const stores = {};
  let saved = null, saveFailed = false;
  try { saved = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { saved = null; }

  /* Fusionne source dans target SANS casser les références existantes
     (les modules gardent des références vers DEMO et ses tableaux). */
  function merge(target, source) {
    if (Array.isArray(target) && Array.isArray(source)) {
      target.length = 0;
      source.forEach((v) => { if (v != null) target.push(v); });
      return target;
    }
    if (target && typeof target === "object" && source && typeof source === "object") {
      Object.keys(source).forEach((k) => {
        target[k] = (k in target) ? merge(target[k], source[k]) : source[k];
      });
      return target;
    }
    return source;
  }

  if (saved && saved.demo) merge(DEMO, saved.demo);

  function register(name, get, set) {
    stores[name] = { get, set };
    if (saved && saved.stores && name in saved.stores) {
      try { set(saved.stores[name]); } catch (e) { /* état incompatible : on ignore */ }
    }
  }

  function save() {
    const payload = { demo: DEMO, stores: {} };
    Object.keys(stores).forEach((k) => { payload.stores[k] = stores[k].get(); });
    try { localStorage.setItem(KEY, JSON.stringify(payload)); saveFailed = false; }
    catch (e) { saveFailed = true; /* quota / navigation privée */ }
  }

  window.addEventListener("pagehide", save);
  window.addEventListener("beforeunload", save);
  window.addEventListener("beforeunload", (e) => {
    if (!saveFailed) return;
    e.preventDefault();
    e.returnValue = "";
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") save();
  });

  return { register: register, save: save, merge: merge };
})();

/* ============================================================
   SHELL : thème, navbar, sidebar, recherche, routeur
   ============================================================ */

/* Registre des vues (rempli par chaque module en bas de fichier) */
const AppModules = {};

(function shell() {
  "use strict";

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;

  /* ---------- Thème (sombre par défaut, mémorisé) ---------- */
  const THEME_KEY = "adm-theme";

  function setTheme(theme, persist) {
    root.setAttribute("data-theme", theme);
    if (persist) { try { localStorage.setItem(THEME_KEY, theme); } catch (e) { /* silencieux */ } }
    document.dispatchEvent(new CustomEvent("app:theme", { detail: theme }));
  }

  $("#theme-btn").addEventListener("click", () => {
    setTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
  });

  /* ---------- Petite notification interne ---------- */
  let toastEl = null, toastTimer = null;
  function shellToast(message) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.setAttribute("role", "status");
      toastEl.style.cssText =
        "position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:300;" +
        "max-width:min(92vw,420px);padding:11px 16px;border-radius:12px;font-size:13px;" +
        "background:var(--card-bg);border:1px solid var(--border-strong);color:var(--text);" +
        "backdrop-filter:blur(14px) saturate(160%);box-shadow:var(--shadow);" +
        "opacity:0;transition:opacity .2s ease;pointer-events:none";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.style.opacity = "1";
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.style.opacity = "0"; }, 2600);
  }

  $("#notif-btn").addEventListener("click", () => shellToast("3 notifications non lues (démonstration)."));
  $("#logout-btn").addEventListener("click", () => shellToast("Déconnexion simulée — démo hors ligne."));

  /* ---------- Recherche (clear + mobile + diffusion) ---------- */
  const form   = $("#search-form");
  const input  = $("#search-input");
  const clear  = $("#search-clear");
  const toggle = $("#search-toggle");

  function syncClear() { form.classList.toggle("has-text", input.value.length > 0); }
  function broadcast(live) {
    document.dispatchEvent(new CustomEvent("app:search", { detail: { q: input.value, live: live } }));
  }

  input.addEventListener("input", () => { syncClear(); broadcast(true); });
  clear.addEventListener("click", () => { input.value = ""; syncClear(); input.focus(); broadcast(true); });
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const q = input.value.trim();
    if (!q) return;
    // La recherche du header cible les participants : on bascule sur leur vue.
    if (!location.hash.startsWith("#/participants")) {
      location.hash = "#/participants/participants";
      setTimeout(() => broadcast(false), 60);
    } else {
      broadcast(false);
    }
  });
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("search-open");
    toggle.setAttribute("aria-expanded", String(open));
    if (open) input.focus();
  });
  syncClear();

  /* ---------- Menu avatar (clic ET survol, clavier, extérieur) ---------- */
  const avWrap = $("#avatar-wrap");
  const avBtn  = $("#avatar-btn");
  const avMenu = $("#avatar-menu");

  function openMenu() { avWrap.classList.add("open"); avBtn.setAttribute("aria-expanded", "true"); }
  function closeMenu(refocus) {
    avWrap.classList.remove("open");
    avBtn.setAttribute("aria-expanded", "false");
    if (refocus) avBtn.focus();
  }
  avBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    avWrap.classList.contains("open") ? closeMenu(false) : openMenu();
  });
  avBtn.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " " || e.key === "ArrowDown") { e.preventDefault(); openMenu(); }
  });
  avWrap.addEventListener("mouseleave", () => closeMenu(false));
  avWrap.addEventListener("focusout", (e) => {
    if (!avWrap.contains(e.relatedTarget)) closeMenu(false);
  });
  avMenu.addEventListener("click", (e) => { if (e.target.closest(".menu-item")) closeMenu(false); });
  document.addEventListener("click", (e) => { if (!avWrap.contains(e.target)) closeMenu(false); });

  /* ---------- Sidebar : 3 états + survol temporaire ---------- */
  const sidebar = $("#sidebar");
  const scrim   = $("#scrim");
  const SIDE_KEY = "adm-sb";
  const isMobile = () => window.matchMedia("(max-width: 980px)").matches;
  const canHover = () => window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  let peekTimer = null;
  let suppressPeek = false;

  function isCollapsed() { return root.classList.contains("sb-collapsed"); }

  function syncSidebarAria() {
    const btn = $("#menuBtn");
    const expanded = isMobile() ? root.classList.contains("sb-mobile-open") : !isCollapsed();
    btn.setAttribute("aria-expanded", String(expanded));
    const toggle = $("#toggleSidebar");
    if (toggle) {
      toggle.querySelector(".label").textContent = isCollapsed() ? "Étendre" : "Réduire";
      toggle.title = isCollapsed() ? "Étendre la navigation" : "Réduire la navigation";
    }
  }

  function closeMobile() {
    root.classList.remove("sb-mobile-open");
    scrim.classList.remove("show");
    syncSidebarAria();
  }
  function openMobile() {
    root.classList.add("sb-mobile-open");
    scrim.classList.add("show");
    syncSidebarAria();
  }
  function toggleSidebar() {
    if (isMobile()) {
      root.classList.contains("sb-mobile-open") ? closeMobile() : openMobile();
      return;
    }
    suppressPeek = true;
    const collapsed = root.classList.toggle("sb-collapsed");
    sidebar.classList.remove("peek");
    try { localStorage.setItem(SIDE_KEY, collapsed ? "collapsed" : "expanded"); } catch (e) { /* silencieux */ }
    syncSidebarAria();
  }

  $("#menuBtn").addEventListener("click", toggleSidebar);
  $("#toggleSidebar").addEventListener("click", toggleSidebar);
  scrim.addEventListener("click", closeMobile);

  /* Survol : n'ouvre que si réduite, desktop, pointeur fin */
  sidebar.addEventListener("mouseenter", () => {
    if (isMobile() || !isCollapsed() || !canHover() || suppressPeek) return;
    clearTimeout(peekTimer);
    sidebar.classList.add("peek");
  });
  sidebar.addEventListener("mouseleave", () => {
    suppressPeek = false;
    if (!sidebar.classList.contains("peek")) return;
    clearTimeout(peekTimer);
    peekTimer = setTimeout(() => sidebar.classList.remove("peek"), 140);
  });
  sidebar.addEventListener("focusin", () => {
    if (!isMobile() && isCollapsed()) { clearTimeout(peekTimer); sidebar.classList.add("peek"); }
  });
  sidebar.addEventListener("focusout", (e) => {
    if (isMobile() || !isCollapsed()) return;
    if (!sidebar.contains(e.relatedTarget)) {
      peekTimer = setTimeout(() => sidebar.classList.remove("peek"), 120);
    }
  });
  window.addEventListener("resize", () => {
    if (!isMobile()) { closeMobile(); }
    else { sidebar.classList.remove("peek"); }
    syncSidebarAria();
  });

  /* Sous-menus : clic sur l'entête de groupe */
  $$(".side-group > .side-link").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!isMobile() && isCollapsed() && !sidebar.classList.contains("peek")) {
        // En mode réduit, on étend d'abord la sidebar
        root.classList.remove("sb-collapsed");
        try { localStorage.setItem(SIDE_KEY, "expanded"); } catch (e) { /* silencieux */ }
        syncSidebarAria();
        return;
      }
      const group = btn.closest(".side-group");
      const open = group.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); btn.click(); }
    });
  });

  syncSidebarAria();

  /* ---------- Routeur (hash) ---------- */
  const ROUTES = {
    "accueil/dashboard":        { view: "view-accueil", mod: "accueil", sub: "dashboard" },
    "accueil/circonscription":  { view: "view-accueil", mod: "accueil", sub: "circonscription" },

    "landing/hero":      { view: "view-landing", mod: "landing", sub: "hero" },
    "landing/candidat":  { view: "view-landing", mod: "landing", sub: "candidat" },
    "landing/programme": { view: "view-landing", mod: "landing", sub: "programme" },
    "landing/actualite": { view: "view-landing", mod: "landing", sub: "actualite" },
    "landing/galerie":   { view: "view-landing", mod: "landing", sub: "galerie" },
    "landing/participer":{ view: "view-landing", mod: "landing", sub: "participer" },

    "participants/participants": { view: "view-liste", mod: "liste", sub: "participants" },
    "participants/donateurs":    { view: "view-liste", mod: "liste", sub: "donateurs" },
    "participants/archives":     { view: "view-liste", mod: "liste", sub: "archives" },

    "evenements/events": { view: "view-events", mod: "evenements", sub: "events" },
    "evenements/agenda": { view: "view-events", mod: "evenements", sub: "agenda" },

    "actions/all": { view: "view-actions", mod: "actions", sub: "all" },
    "actions/ui":  { view: "view-actions", mod: "actions", sub: "ui" },
    "actions/ni":  { view: "view-actions", mod: "actions", sub: "ni" },
    "actions/un":  { view: "view-actions", mod: "actions", sub: "un" },
    "actions/nn":  { view: "view-actions", mod: "actions", sub: "nn" },

    "profil": { view: "view-profil", mod: "profil", sub: "profil" }
  };

  function routeFromHash() {
    const h = (location.hash || "").replace(/^#\/?/, "");
    return ROUTES[h] ? h : "accueil/dashboard";
  }

  function markActive(route) {
    $$(".side-link[data-route]").forEach((a) => {
      const on = a.dataset.route === route;
      a.classList.toggle("active", on);
      if (on) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
    const link = document.querySelector('.side-link[data-route="' + route + '"]');
    if (link) {
      const group = link.closest(".side-group");
      if (group) {
        group.classList.add("open");
        const head = group.querySelector(":scope > .side-link");
        if (head) head.setAttribute("aria-expanded", "true");
      }
    }
  }

  let currentView = null;
  function navigate(route) {
    const r = ROUTES[route] || ROUTES["accueil/dashboard"];
    $$(".view").forEach((v) => { v.hidden = (v.id !== r.view); });
    markActive(route);
    currentView = r.mod;

    const mod = AppModules[r.mod];
    if (mod) {
      if (!mod.__started) { mod.__started = true; if (mod.init) mod.init(); }
      if (mod.show) mod.show(r.sub);
    }
    document.title = "Dashboard campagne — " + route.replace("/", " · ") + " — MYCANDIDATE";
    window.scrollTo(0, 0);
    if (isMobile()) closeMobile();
  }

  /* ---------- Écoute globale du clavier ---------- */
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    if (sidebar.classList.contains("peek")) sidebar.classList.remove("peek");
    closeMenu(false);
    if (root.classList.contains("sb-mobile-open")) closeMobile();
  });

  /* ---------- Démarrage ---------- */
  function boot() {
    if (!ROUTES[(location.hash || "").replace(/^#\/?/, "")]) {
      try { history.replaceState(null, "", "#/accueil/dashboard"); } catch (e) { location.hash = "#/accueil/dashboard"; }
    }
    navigate(routeFromHash());
    window.addEventListener("hashchange", () => navigate(routeFromHash()));
    // Ferme la recherche mobile après redimensionnement desktop
    window.addEventListener("resize", () => {
      if (!isMobile()) { document.body.classList.remove("search-open"); $("#search-toggle").setAttribute("aria-expanded", "false"); }
    });
  }

  window.__shell = { boot: boot, navigate: navigate, shellToast: shellToast, get currentView() { return currentView; } };
})();

/* ============================================================
   OUTILS GLOBAUX : confirmation suppression + toast annulation
   ============================================================ */
(function ConfirmTools() {
  const backdrop = document.getElementById("appConfirmBackdrop");
  const msgEl = document.getElementById("appConfirmMsg");
  const titleEl = document.getElementById("appConfirmTitle");
  const okBtn = document.getElementById("appConfirmOk");
  const cancelBtn = document.getElementById("appConfirmCancel");
  const toastEl = document.getElementById("appToast");
  const toastMsg = document.getElementById("appToastMsg");
  const toastUndo = document.getElementById("appToastUndo");
  let resolveFn = null, lastFocus = null, undoFn = null, toastTimer = null;

  function close(result) {
    backdrop.classList.remove("open");
    if (resolveFn) { const r = resolveFn; resolveFn = null; r(result); }
    if (lastFocus) { lastFocus.focus(); lastFocus = null; }
  }
  window.askDelete = function (message, title) {
    return new Promise(function (resolve) {
      resolveFn = resolve;
      if (titleEl) titleEl.textContent = title || "Confirmer la suppression";
      if (msgEl) msgEl.textContent = message;
      lastFocus = document.activeElement;
      backdrop.classList.add("open");
      if (cancelBtn) cancelBtn.focus();
    });
  };
  if (okBtn) okBtn.addEventListener("click", () => close(true));
  if (cancelBtn) cancelBtn.addEventListener("click", () => close(false));
  if (backdrop) backdrop.addEventListener("click", (e) => { if (e.target === backdrop) close(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && backdrop.classList.contains("open")) close(false); });
  if (toastUndo) toastUndo.addEventListener("click", function () {
    if (undoFn) { const u = undoFn; undoFn = null; u(); }
    undoFn = null; clearTimeout(toastTimer); toastEl.hidden = true; toastEl.classList.remove("show");
  });
  window.notifyUndo = function (message, undo) {
    clearTimeout(toastTimer);
    if (toastMsg) toastMsg.textContent = message;
    undoFn = undo || null;
    if (toastUndo) toastUndo.hidden = !undo;
    if (toastEl) { toastEl.hidden = false; toastEl.classList.add("show"); }
    toastTimer = setTimeout(function () { if (toastEl) { toastEl.hidden = true; toastEl.classList.remove("show"); } undoFn = null; }, undo ? 6500 : 3200);
  };
})();

/* ============================================================
   MODULE ACCUEIL : tableau de bord (graphes) + circonscription (carte)
   ============================================================ */
(function Accueil() {
  "use strict";

  const DATA = DEMO.accueil;
  const state = { cat: "web", autoTimer: null };
  let lineChart, pieChart, barChart, mapInited = false;

  const $ = (s) => document.querySelector(s);

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
  const escAttr = (s) => esc(s).replace(/"/g, "&quot;");

  function tableSeries(caption, series) {
    const heads = series.datasets.map(ds => `<th scope="col">${escAttr(ds.name)}</th>`).join("");
    const rows = series.labels.map((lab, i) =>
      `<tr><th scope="row">${escAttr(lab)}</th>${series.datasets.map(ds => `<td>${ds.data[i]}</td>`).join("")}</tr>`
    ).join("");
    return `<table><caption>${escAttr(caption)}</caption><thead><tr><th scope="col">Période</th>${heads}</tr></thead><tbody>${rows}</tbody></table>`;
  }
  function tablePairs(caption, labels, values, lHead, vHead) {
    const rows = labels.map((lab, i) => `<tr><th scope="row">${escAttr(lab)}</th><td>${values[i]}</td></tr>`).join("");
    return `<table><caption>${escAttr(caption)}</caption><thead><tr><th scope="col">${escAttr(lHead)}</th><th scope="col">${escAttr(vHead)}</th></tr></thead><tbody>${rows}</tbody></table>`;
  }

  function renderAccessibleCharts(cat) {
    const d = DATA[cat];
    const lineBox = document.getElementById("lineChartData");
    const pieBox = document.getElementById("pieChartData");
    const barBox = document.getElementById("barChartData");
    if (lineBox) lineBox.innerHTML = tableSeries("Évolution — " + escAttr(d.label || cat), d.series);
    if (pieBox) pieBox.innerHTML = tablePairs("Répartition — " + escAttr(d.label || cat), d.pie.labels, d.pie.values, "Catégorie", "Valeur");
    if (barBox) barBox.innerHTML = tablePairs("Comparaison — " + escAttr(d.label || cat), d.bar.labels, d.bar.values, "Élément", "Valeur");
    const lineEl = document.getElementById("lineChart");
    const pieEl = document.getElementById("pieChart");
    const barEl = document.getElementById("barChart");
    if (lineEl) lineEl.setAttribute("aria-label", "Graphique d'évolution des statistiques " + (d.label || cat) + ".");
    if (pieEl) pieEl.setAttribute("aria-label", "Graphique de répartition des statistiques " + (d.label || cat) + ".");
    if (barEl) barEl.setAttribute("aria-label", "Graphique de comparaison des statistiques " + (d.label || cat) + ".");
  }

  function renderMapData() {
    const box = document.getElementById("mapData");
    if (!box) return;
    const q = DATA.quarters.map(x => `<li>${escAttr(x.name)} — population ~${escAttr(x.pop)}</li>`).join("");
    const ev = DATA.events.map(x => `<li>${escAttr(x.label)}</li>`).join("");
    const ag = DATA.agenda.map(x => `<li>${escAttr(x.label)}</li>`).join("");
    box.innerHTML = `<h4>Quartiers</h4><ul>${q}</ul><h4>Événements</h4><ul>${ev}</ul><h4>Agenda de campagne</h4><ul>${ag}</ul>`;
  }

  /* ---- Cartes de statistiques (WEB / SOCIAL / STATS) ---- */
  function renderStatCards() {
    const row = document.getElementById("statsRow");
    if (!row) return;
    const w = DATA.web, s = DATA.social, st = DATA.stats;

    const webHTML = `
      <div class="stat-card">
        <h2>WEB</h2>
        <div class="kv"><span class="k">Visiteurs humains</span><span class="v">${w.visitors.humans.toLocaleString("fr-FR")}</span></div>
        <div class="kv"><span class="k">Robots</span><span class="v">${w.visitors.robots.toLocaleString("fr-FR")}</span></div>
        <div class="kv"><span class="k">Crawlers</span><span class="v">${w.visitors.crawlers.toLocaleString("fr-FR")}</span></div>
        <div class="kv"><span class="k">Participants</span><span class="v">${w.participants.toLocaleString("fr-FR")}</span></div>
        <div class="kv"><span class="k">Potentiels</span><span class="v">${w.potentials.toLocaleString("fr-FR")}</span></div>
        <div style="margin-top:10px">
          <div class="k" style="color:var(--text-muted);font-size:11px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:6px">Top 3 articles</div>
          <ul>${w.topArticles.map(a => `<li><span>${a.title}</span><b>${a.views.toLocaleString("fr-FR")}</b></li>`).join("")}</ul>
        </div>
      </div>`;

    const socialHTML = `
      <div class="stat-card">
        <h2>SOCIAL</h2>
        <div class="kv"><span class="k">Posts</span><span class="v">${s.totals.posts.toLocaleString("fr-FR")}</span></div>
        <div class="kv"><span class="k">Likes</span><span class="v">${s.totals.likes.toLocaleString("fr-FR")}</span></div>
        <div class="kv"><span class="k">Commentaires</span><span class="v">${s.totals.comments.toLocaleString("fr-FR")}</span></div>
        <div style="margin-top:10px">
          <div class="k" style="color:var(--text-muted);font-size:11px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:6px">Par réseau</div>
          <ul>${Object.entries(s.byNetwork).map(([k, v]) => `<li><span>${k}</span><b>${v.toLocaleString("fr-FR")}</b></li>`).join("")}</ul>
        </div>
      </div>`;

    const ageList = Object.entries(st.age).map(([k, v]) => `<li><span>${k}</span><b>${v} %</b></li>`).join("");
    const statsHTML = `
      <div class="stat-card">
        <h2>STATS</h2>
        <div class="kv"><span class="k">Sexe — Hommes</span><span class="v">${st.sex.Hommes}</span></div>
        <div class="kv"><span class="k">Sexe — Femmes</span><span class="v">${st.sex.Femmes}</span></div>
        <div class="kv"><span class="k">Encartés (total)</span><span class="v">${st.party.total}</span><span class="sub">PCRN ${st.party.PCRN} · autres ${st.party.autres}</span></div>
        <div class="kv"><span class="k">Carte électorale</span><span class="v">${st.voterCard}</span></div>
        <div class="kv"><span class="k">Résidents Douala 5e</span><span class="v">${st.resident5} %</span></div>
        <div style="margin-top:10px">
          <div class="k" style="color:var(--text-muted);font-size:11px;letter-spacing:.12em;text-transform:uppercase;margin-bottom:6px">Tranches d'âge (%)</div>
          <ul>${ageList}</ul>
        </div>
      </div>`;

    row.innerHTML = webHTML + socialHTML + statsHTML;
  }

  /* ---- Couleurs des graphes selon le thème ---- */
  function themeChartColors() {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    return {
      grid: isDark ? "rgba(250,204,21,.10)" : "rgba(28,27,10,.10)",
      tick: isDark ? "#B5B598" : "#6B6A4E",
      tooltipBg: isDark ? "#1C1C10" : "#ffffff",
      tooltipText: isDark ? "#FBFBF2" : "#1A1202",
      tooltipBorder: isDark ? "rgba(250,204,21,.26)" : "rgba(28,27,10,.18)"
    };
  }

  function renderLegend(cat) {
    const legend = document.getElementById("legend");
    if (!legend) return;
    const d = DATA[cat];
    legend.innerHTML = d.series.datasets.map(ds =>
      `<span><span class="dot" style="background:${ds.color}"></span>${ds.name}</span>`
    ).join("");
  }

  function renderCharts(cat) {
    renderAccessibleCharts(cat);
    if (typeof Chart === "undefined") return;
    const d = DATA[cat];
    const t = themeChartColors();

    const lineData = {
      labels: d.series.labels,
      datasets: d.series.datasets.map(ds => ({
        label: ds.name, data: ds.data, borderColor: ds.color, backgroundColor: ds.color + "33",
        tension: .35, fill: true, pointRadius: 3, pointHoverRadius: 5, borderWidth: 2
      }))
    };
    const lineOpts = {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { backgroundColor: t.tooltipBg, titleColor: t.tooltipText, bodyColor: t.tooltipText, borderColor: t.tooltipBorder, borderWidth: 1 }
      },
      scales: { x: { ticks: { color: t.tick }, grid: { color: t.grid } }, y: { ticks: { color: t.tick }, grid: { color: t.grid } } }
    };
    if (lineChart) { lineChart.data = lineData; lineChart.options = lineOpts; lineChart.update(); }
    else { lineChart = new Chart(document.getElementById("lineChart"), { type: "line", data: lineData, options: lineOpts }); }

    const pieData = {
      labels: d.pie.labels,
      datasets: [{ data: d.pie.values, backgroundColor: d.pie.colors, borderColor: "transparent", borderWidth: 0 }]
    };
    const pieOpts = {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { position: "bottom", labels: { color: t.tick, boxWidth: 12, padding: 8, font: { size: 11 } } },
        tooltip: { backgroundColor: t.tooltipBg, titleColor: t.tooltipText, bodyColor: t.tooltipText, borderColor: t.tooltipBorder, borderWidth: 1 }
      }
    };
    if (pieChart) { pieChart.data = pieData; pieChart.options = pieOpts; pieChart.update(); }
    else { pieChart = new Chart(document.getElementById("pieChart"), { type: "doughnut", data: pieData, options: pieOpts }); }

    const barData = {
      labels: d.bar.labels,
      datasets: [{ data: d.bar.values, backgroundColor: d.bar.color + "cc", borderColor: d.bar.color, borderWidth: 1, borderRadius: 6 }]
    };
    const barOpts = {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        tooltip: { backgroundColor: t.tooltipBg, titleColor: t.tooltipText, bodyColor: t.tooltipText, borderColor: t.tooltipBorder, borderWidth: 1 }
      },
      scales: { x: { ticks: { color: t.tick }, grid: { color: t.grid } }, y: { ticks: { color: t.tick }, grid: { color: t.grid } } }
    };
    if (barChart) { barChart.data = barData; barChart.options = barOpts; barChart.update(); }
    else { barChart = new Chart(document.getElementById("barChart"), { type: "bar", data: barData, options: barOpts }); }

    renderLegend(cat);
  }

  /* ---- Auto-play : opt-in, pause au survol/focus, respecte reduced-motion ---- */
  let autoHovered = false, autoFocused = false;
  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function autoEnabled() {
    const box = document.getElementById("autoPlay");
    return !!(box && box.checked) && !reduceMotion() && !autoHovered && !autoFocused;
  }
  function startAuto() {
    stopAuto();
    if (!autoEnabled()) return;
    state.autoTimer = setInterval(() => {
      const btn = document.getElementById("nextBtn");
      if (btn) btn.click();
    }, 4500);
  }
  function stopAuto() {
    if (state.autoTimer) { clearInterval(state.autoTimer); state.autoTimer = null; }
  }
  function bindAutoPause() {
    const wrap = document.querySelector(".charts-wrap");
    if (wrap) {
      wrap.addEventListener("pointerenter", () => { autoHovered = true; stopAuto(); });
      wrap.addEventListener("pointerleave", () => { autoHovered = false; startAuto(); });
      wrap.addEventListener("focusin", () => { autoFocused = true; stopAuto(); });
      wrap.addEventListener("focusout", (e) => {
        if (!wrap.contains(e.relatedTarget)) { autoFocused = false; startAuto(); }
      });
    }
    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      const sync = () => {
        if (reduceMotion()) {
          const box = document.getElementById("autoPlay");
          if (box) box.checked = false;
          stopAuto();
        }
      };
      if (mq.addEventListener) mq.addEventListener("change", sync);
      else if (mq.addListener) mq.addListener(sync);
    }
    if (reduceMotion()) {
      const box = document.getElementById("autoPlay");
      if (box) box.checked = false;
    }
  }

  /* ---- Carte Leaflet (polygones de démonstration) ---- */
  function initMap() {
    if (typeof L === "undefined") return;
    if (mapInited) { if (window.__map) window.__map.invalidateSize(); return; }
    mapInited = true;

    const map = L.map("map", { center: [4.095, 9.725], zoom: 13, zoomControl: true, attributionControl: true });
    window.__map = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19, attribution: "&copy; OpenStreetMap"
    }).addTo(map);

    /* Bouton plein écran simple */
    const FullCtrl = L.Control.extend({
      options: { position: "topleft" },
      onAdd() {
        const c = L.DomUtil.create("div", "leaflet-bar leaflet-control-fullscreen");
        const a = L.DomUtil.create("a", "", c);
        a.href = "#"; a.title = "Plein écran"; a.innerHTML = "⛶";
        a.style.cssText = "display:block;padding:0 8px;line-height:30px;font-size:16px;text-decoration:none";
        L.DomEvent.on(a, "click", L.DomEvent.preventDefault);
        L.DomEvent.on(a, "click", () => {
          const el = document.getElementById("map");
          if (!document.fullscreenElement) el.requestFullscreen?.();
          else document.exitFullscreen?.();
        });
        return c;
      }
    });
    map.addControl(new FullCtrl());

    DATA.quarters.forEach(q => {
      L.polygon(q.poly, {
        color: q.color, weight: 3, opacity: 1, fillColor: q.color, fillOpacity: 0.5
      }).bindTooltip(`<b>${q.name}</b><br>Pop. ~${q.pop}`, { sticky: true }).addTo(map);
    });

    DATA.events.forEach(ev => {
      L.circleMarker([ev.lat, ev.lng], { radius: 7, color: "#DC2626", fillColor: "#DC2626", fillOpacity: .9, weight: 2 })
        .bindTooltip(ev.label).addTo(map);
    });
    DATA.agenda.forEach(ev => {
      L.circleMarker([ev.lat, ev.lng], { radius: 7, color: "#FACC15", fillColor: "#FACC15", fillOpacity: .9, weight: 2 })
        .bindTooltip(ev.label).addTo(map);
    });

    const qlist = document.getElementById("qlist");
    DATA.quarters.forEach(q => {
      const el = document.createElement("div");
      el.className = "qitem";
      el.innerHTML = `
        <span class="chip" style="background:${q.color}"></span>
        <span class="name" style="color:var(--text)">${q.name}</span>
        <span class="meta">~${q.pop}</span>`;
      el.addEventListener("click", () => {
        const bounds = L.polygon(q.poly).getBounds();
        map.fitBounds(bounds, { padding: [40, 40] });
      });
      qlist.appendChild(el);
    });

    renderMapData();
    setTimeout(() => map.invalidateSize(), 120);
  }

  /* ---- API du module ---- */
  function init() {
    renderStatCards();

    document.getElementById("segCat").addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-cat]");
      if (!btn) return;
      document.querySelectorAll("#segCat button").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      state.cat = btn.dataset.cat;
      renderCharts(state.cat);
    });

    document.getElementById("nextBtn").addEventListener("click", () => {
      const order = ["web", "social", "stats"];
      const idx = (order.indexOf(state.cat) + 1) % order.length;
      state.cat = order[idx];
      document.querySelectorAll("#segCat button").forEach(b => b.classList.toggle("active", b.dataset.cat === state.cat));
      renderCharts(state.cat);
    });

    document.getElementById("autoPlay").addEventListener("change", (e) => {
      if (e.target.checked && reduceMotion()) { e.target.checked = false; return; }
      e.target.checked ? startAuto() : stopAuto();
    });

    document.addEventListener("app:theme", () => {
      renderCharts(state.cat);
      if (window.__map) window.__map.invalidateSize();
    });

    renderCharts(state.cat);
    bindAutoPause();
    startAuto();
  }

  function show(sub) {
    const dash = document.getElementById("page-dashboard");
    const circ = document.getElementById("page-circonscription");
    dash.classList.toggle("active", sub === "dashboard");
    circ.classList.toggle("active", sub === "circonscription");

    if (sub === "dashboard") {
      renderCharts(state.cat);
      startAuto();
      if (lineChart) lineChart.resize();
      if (pieChart) pieChart.resize();
      if (barChart) barChart.resize();
    } else {
      stopAuto();
      setTimeout(initMap, 80);
    }
  }

  AppModules.accueil = { init, show };
})();
/* ============================================================
   MODULE LANDING : 6 sous-pages (hero, candidat, programme,
   actualité, galerie, participer)
   ============================================================ */
(function Landing() {
  "use strict";

/* =========================================================
   DONNÉES DE DÉMONSTRATION
   Objet unique "DEMO_DATA" — facile à remplacer par un appel API.
   ========================================================= */
const DEMO_DATA = DEMO.landing;

/* =========================================================
   THÈME : bascule + mémorisation localStorage
   ========================================================= */
/* (thème géré par le shell) */

/* Conteneur de la vue landing */
const content = document.getElementById("landingContent");

/* =========================================================
   UTILITAIRES : modal, IDs, escape HTML
   ========================================================= */
const modalBackdrop = document.getElementById("landingModalBackdrop");
const modalEl = document.getElementById("landingModal");
function openModal(html) {
  modalEl.innerHTML = html;
  modalBackdrop.classList.add("open");
}
function closeModal() {
  if (!modalBackdrop.classList.contains("open")) return;
  modalBackdrop.classList.remove("open");
  modalEl.innerHTML = "";
}
modalBackdrop.addEventListener("click", (e) => { if (e.target === modalBackdrop) closeModal(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModal(); });

function nextId(arr) { return arr.length ? Math.max(...arr.map(x => x.id)) + 1 : 1; }
function esc(str) { return String(str ?? "").replace(/[&<>"']/g, s => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[s])); }

/* =========================================================
   UPLOAD : FileReader + aperçu local
   ========================================================= */
function readFilesAsDataURL(files, onEach) {
  Array.from(files).forEach(file => {
    if (!file.type.startsWith("image/")) return;
    const reader = new FileReader();
    reader.onload = (e) => onEach(e.target.result, file.name);
    reader.readAsDataURL(file);
  });
}

/* =========================================================
   RENDU DES PAGES
   ========================================================= */
function renderPage(key) {
  const renderers = { hero: renderHero, candidat: renderCandidat, programme: renderProgramme, actualite: renderActualite, galerie: renderGalerie, participer: renderParticiper };
  content.innerHTML = "";
  const wrap = document.createElement("div");
  wrap.className = "page active";
  wrap.innerHTML = renderers[key]();
  content.appendChild(wrap);
  // Brancher les événements spécifiques à la page
  const binders = { hero: bindHero, candidat: bindCandidat, programme: bindProgramme, actualite: bindActualite, galerie: bindGalerie, participer: bindParticiper };
  binders[key]();
}

/* ---------------- PAGE HERO ---------------- */
function renderHero() {
  const d = DEMO_DATA.hero;
  const slidesHtml = d.slides.map((s, i) => `
    <div class="card" data-slide="${s.id}">
      <h3>Slide ${i+1} — ${esc(s.title)}</h3>
      <div class="field">
        <label>Titre</label>
        <input type="text" data-k="title" value="${esc(s.title)}" />
      </div>
      <div class="field">
        <label>Sous-titre</label>
        <input type="text" data-k="subtitle" value="${esc(s.subtitle)}" />
      </div>
      <div class="field">
        <label>Texte du bouton</label>
        <input type="text" data-k="buttonText" value="${esc(s.buttonText)}" />
      </div>
      <div class="field">
        <label>Images du slider</label>
        <div class="upload-zone" data-upload="${s.id}">
          <div>📷 Cliquez ou déposez des images</div>
          <input type="file" accept="image/*" multiple />
        </div>
        <div class="preview-grid" data-preview="${s.id}">
          ${s.images.map((src, idx) => `
            <div class="preview-item">
              <img src="${src}" alt="" />
              <button class="rm" data-rm="${s.id}:${idx}" aria-label="Supprimer">×</button>
            </div>
          `).join("")}
        </div>
      </div>
    </div>
  `).join("");
  return `
    <div class="page-head">
      <div>
        <div class="page-title">Hero</div>
        <div class="page-sub">Gérez les slides d'accueil : images, titre, sous-titre et bouton.</div>
      </div>
      <button class="btn btn-primary" id="addSlide">+ Ajouter un slide</button>
    </div>
    ${slidesHtml}
  `;
}
function bindHero() {
  const d = DEMO_DATA.hero;
  content.querySelectorAll(".card[data-slide]").forEach(card => {
    const id = +card.dataset.slide;
    const slide = d.slides.find(s => s.id === id);
    card.querySelectorAll("input[data-k]").forEach(inp => {
      inp.addEventListener("input", () => { slide[inp.dataset.k] = inp.value; });
    });
    const zone = card.querySelector(".upload-zone");
    zone.addEventListener("click", () => zone.querySelector("input").click());
    zone.querySelector("input").addEventListener("change", (e) => {
      readFilesAsDataURL(e.target.files, (dataUrl) => {
        slide.images.push(dataUrl);
        refreshPreview(slide);
      });
      e.target.value = "";
    });
    card.querySelectorAll(".rm").forEach(btn => {
      btn.addEventListener("click", () => {
        const [sid, idx] = btn.dataset.rm.split(":").map(Number);
        const sl = d.slides.find(s => s.id === sid);
        sl.images.splice(idx, 1);
        refreshPreview(sl);
      });
    });
  });
  document.getElementById("addSlide").addEventListener("click", () => {
    d.slides.push({ id: nextId(d.slides), title: "Nouveau slide", subtitle: "Sous-titre", buttonText: "Bouton", images: [] });
    
  });
}
function refreshPreview(slide) {
  const grid = content.querySelector(`[data-preview="${slide.id}"]`);
  grid.innerHTML = slide.images.map((src, idx) => `
    <div class="preview-item">
      <img src="${src}" alt="" />
      <button class="rm" data-rm="${slide.id}:${idx}" aria-label="Supprimer">×</button>
    </div>
  `).join("");
  grid.querySelectorAll(".rm").forEach(btn => {
    btn.addEventListener("click", () => {
      const [, idx] = btn.dataset.rm.split(":").map(Number);
      slide.images.splice(idx, 1);
      refreshPreview(slide);
    });
  });
}

/* ---------------- PAGE CANDIDAT ---------------- */
function renderCandidat() {
  const d = DEMO_DATA.candidat;
  return `
    <div class="page-head">
      <div>
        <div class="page-title">Candidat</div>
        <div class="page-sub">Texte de bienvenue, biographie, équipe et suppléants.</div>
      </div>
    </div>
    <div class="card">
      <h3>Message de bienvenue</h3>
      <div class="field">
        <label>Texte affiché en haut de page</label>
        <textarea id="welcome">${esc(d.welcome)}</textarea>
      </div>
    </div>
    <div class="grid-2">
      <div class="card">
        <h3>Biographie</h3>
        <div class="field"><label>Image</label>
          <div class="upload-zone" data-up="bio"><div>📷 Choisir une image</div><input type="file" accept="image/*"/></div>
          <div class="preview-grid" data-prev="bio">
            ${d.bio.image ? `<div class="preview-item"><img src="${d.bio.image}"/><button class="rm" data-rmbio>×</button></div>` : ""}
          </div>
        </div>
        <div class="field"><label>Texte</label><textarea id="bioText">${esc(d.bio.text)}</textarea></div>
      </div>
      <div class="card">
        <h3>Équipe</h3>
        <div class="field"><label>Image</label>
          <div class="upload-zone" data-up="team"><div>📷 Choisir une image</div><input type="file" accept="image/*"/></div>
          <div class="preview-grid" data-prev="team">
            ${d.team.image ? `<div class="preview-item"><img src="${d.team.image}"/><button class="rm" data-rmteam>×</button></div>` : ""}
          </div>
        </div>
        <div class="field"><label>Texte</label><textarea id="teamText">${esc(d.team.text)}</textarea></div>
      </div>
    </div>
    <div class="card">
      <h3>Suppléants</h3>
      <div class="field"><label>Image</label>
        <div class="upload-zone" data-up="dep"><div>📷 Choisir une image</div><input type="file" accept="image/*"/></div>
        <div class="preview-grid" data-prev="dep">
          ${d.deputies.image ? `<div class="preview-item"><img src="${d.deputies.image}"/><button class="rm" data-rmdep>×</button></div>` : ""}
        </div>
      </div>
      <div class="field"><label>Texte</label><textarea id="depText">${esc(d.deputies.text)}</textarea></div>
    </div>
  `;
}
function bindCandidat() {
  const d = DEMO_DATA.candidat;
  document.getElementById("welcome").addEventListener("input", (e) => d.welcome = e.target.value);
  document.getElementById("bioText").addEventListener("input", (e) => d.bio.text = e.target.value);
  document.getElementById("teamText").addEventListener("input", (e) => d.team.text = e.target.value);
  document.getElementById("depText").addEventListener("input", (e) => d.deputies.text = e.target.value);

  const map = { bio: d.bio, team: d.team, dep: d.deputies };
  Object.entries(map).forEach(([key, obj]) => {
    const zone = content.querySelector(`[data-up="${key}"]`);
    const input = zone.querySelector("input");
    zone.addEventListener("click", () => input.click());
    input.addEventListener("change", (e) => {
      readFilesAsDataURL(e.target.files, (dataUrl) => {
        obj.image = dataUrl;
        content.querySelector(`[data-prev="${key}"]`).innerHTML =
          `<div class="preview-item"><img src="${dataUrl}"/><button class="rm" data-rm${key}>×</button></div>`;
        content.querySelector(`[data-rm${key}]`).addEventListener("click", () => {
          obj.image = "";
          content.querySelector(`[data-prev="${key}"]`).innerHTML = "";
        });
      });
      e.target.value = "";
    });
    const rm = content.querySelector(`[data-rm${key}]`);
    if (rm) rm.addEventListener("click", () => { obj.image = ""; content.querySelector(`[data-prev="${key}"]`).innerHTML = ""; });
  });
}

/* ---------------- PAGE PROGRAMME ---------------- */
function renderProgramme() {
  const d = DEMO_DATA.programme;
  const evHtml = d.events.map(e => itemRow(e, `${e.date} · ${e.time} · ${esc(e.location)}`, "programme-event", e.id)).join("");
  const agHtml = d.agenda.map(a => itemRow(a, `${a.date} · ${a.time}`, "programme-agenda", a.id)).join("");
  return `
    <div class="page-head">
      <div>
        <div class="page-title">Programme</div>
        <div class="page-sub">Événements publics et agenda interne de campagne.</div>
      </div>
    </div>
    <div class="grid-2">
      <div class="card">
        <h3>Événements <span class="badge">${d.events.length}</span></h3>
        <button class="btn btn-primary btn-sm" id="landingAddEvent" style="margin-bottom:12px">+ Ajouter</button>
        <div class="item-list" id="landingEventsList">${evHtml || '<p>Aucun événement.</p>'}</div>
      </div>
      <div class="card">
        <h3>Agenda <span class="badge">${d.agenda.length}</span></h3>
        <button class="btn btn-primary btn-sm" id="landingAddAgenda" style="margin-bottom:12px">+ Ajouter</button>
        <div class="item-list" id="landingAgendaList">${agHtml || '<p>Aucune entrée.</p>'}</div>
      </div>
    </div>
  `;
}
function itemRow(obj, meta, type, id) {
  return `
    <div class="item-row" data-type="${type}" data-id="${id}">
      <div class="item-thumb">📅</div>
      <div class="item-body">
        <div class="item-title">${esc(obj.title)}</div>
        <div class="item-meta">${esc(meta)}</div>
      </div>
      <div class="item-actions">
        <button class="btn btn-sm" data-edit>Modifier</button>
        <button class="btn btn-sm btn-danger" data-del>Supprimer</button>
      </div>
    </div>
  `;
}
function bindProgramme() {
  const d = DEMO_DATA.programme;
  bindCrudList("landingEventsList", d.events, "programme-event", (obj, isNew) => openEventModal(obj, isNew, (saved) => {
    if (isNew) d.events.push(saved); else Object.assign(d.events.find(x => x.id === saved.id), saved);
    renderPage("programme");
  }));
  bindCrudList("landingAgendaList", d.agenda, "programme-agenda", (obj, isNew) => openAgendaModal(obj, isNew, (saved) => {
    if (isNew) d.agenda.push(saved); else Object.assign(d.agenda.find(x => x.id === saved.id), saved);
    renderPage("programme");
  }));
  document.getElementById("landingAddEvent").addEventListener("click", () => {
    openEventModal({ title: "", date: "", time: "", location: "", description: "" }, true, (saved) => {
      saved.id = nextId(d.events); d.events.push(saved); renderPage("programme");
    });
  });
  document.getElementById("landingAddAgenda").addEventListener("click", () => {
    openAgendaModal({ title: "", date: "", time: "", notes: "" }, true, (saved) => {
      saved.id = nextId(d.agenda); d.agenda.push(saved); renderPage("programme");
    });
  });
}
function bindCrudList(listId, arr, type, onEdit) {
  const list = document.getElementById(listId);
  if (!list) return;
  list.querySelectorAll(".item-row").forEach(row => {
    const id = +row.dataset.id;
    const obj = arr.find(x => x.id === id);
    row.querySelector("[data-edit]").addEventListener("click", () => onEdit({ ...obj }, false));
    row.querySelector("[data-del]").addEventListener("click", async () => {
      const idx = arr.findIndex(x => x.id === id);
      if (idx < 0) return;
      const label = (obj && (obj.title || obj.intitule)) || "cet élément";
      if (!(await window.askDelete("Supprimer cet élément ?", "Supprimer l'élément"))) return;
      const [removed] = arr.splice(idx, 1);
      renderPage("programme");
      window.notifyUndo(`Élément « ${label} » supprimé.`, () => { arr.splice(idx, 0, removed); renderPage("programme"); });
    });
  });
}
function openEventModal(obj, isNew, onSave) {
  openModal(`
    <div class="modal-head"><h3>${isNew ? "Nouvel événement" : "Modifier l'événement"}</h3><button class="btn btn-icon" onclick="document.getElementById('landingModalBackdrop').classList.remove('open')">×</button></div>
    <div class="field"><label>Titre</label><input id="f_title" type="text" value="${esc(obj.title)}"/></div>
    <div class="grid-2">
      <div class="field"><label>Date</label><input id="f_date" type="date" value="${esc(obj.date)}"/></div>
      <div class="field"><label>Heure</label><input id="f_time" type="time" value="${esc(obj.time)}"/></div>
    </div>
    <div class="field"><label>Lieu</label><input id="f_loc" type="text" value="${esc(obj.location || "")}"/></div>
    <div class="field"><label>Description</label><textarea id="f_desc">${esc(obj.description || "")}</textarea></div>
    <div class="modal-actions">
      <button class="btn" id="m_cancel">Annuler</button>
      <button class="btn btn-primary" id="m_save">Enregistrer</button>
    </div>
  `);
  document.getElementById("m_cancel").addEventListener("click", closeModal);
  document.getElementById("m_save").addEventListener("click", () => {
    onSave({
      id: obj.id,
      title: document.getElementById("f_title").value.trim(),
      date: document.getElementById("f_date").value,
      time: document.getElementById("f_time").value,
      location: document.getElementById("f_loc").value.trim(),
      description: document.getElementById("f_desc").value.trim()
    });
    closeModal();
  });
}
function openAgendaModal(obj, isNew, onSave) {
  openModal(`
    <div class="modal-head"><h3>${isNew ? "Nouvelle entrée" : "Modifier l'entrée"}</h3><button class="btn btn-icon" onclick="document.getElementById('landingModalBackdrop').classList.remove('open')">×</button></div>
    <div class="field"><label>Titre</label><input id="f_title" type="text" value="${esc(obj.title)}"/></div>
    <div class="grid-2">
      <div class="field"><label>Date</label><input id="f_date" type="date" value="${esc(obj.date)}"/></div>
      <div class="field"><label>Heure</label><input id="f_time" type="time" value="${esc(obj.time)}"/></div>
    </div>
    <div class="field"><label>Notes</label><textarea id="f_notes">${esc(obj.notes || "")}</textarea></div>
    <div class="modal-actions">
      <button class="btn" id="m_cancel">Annuler</button>
      <button class="btn btn-primary" id="m_save">Enregistrer</button>
    </div>
  `);
  document.getElementById("m_cancel").addEventListener("click", closeModal);
  document.getElementById("m_save").addEventListener("click", () => {
    onSave({
      id: obj.id,
      title: document.getElementById("f_title").value.trim(),
      date: document.getElementById("f_date").value,
      time: document.getElementById("f_time").value,
      notes: document.getElementById("f_notes").value.trim()
    });
    closeModal();
  });
}

/* ---------------- PAGE ACTUALITÉ ---------------- */
function renderActualite() {
  const d = DEMO_DATA.actualite;
  const featured = d.allArticles.filter(a => a.featured);
  const count = featured.length;
  const max = 7;
  const atLimit = count >= max;
  const nonFeatured = d.allArticles.filter(a => !a.featured);
  return `
    <div class="page-head">
      <div>
        <div class="page-title">Actualité</div>
        <div class="page-sub">Sélectionnez jusqu'à 7 articles du blog à mettre en vedette.</div>
      </div>
      <span class="counter ${atLimit ? "warn" : ""}">${count} / ${max} en vedette</span>
    </div>
    <div class="card">
      <h3>Articles en vedette</h3>
      <div class="item-list">
        ${featured.map(a => `
          <div class="item-row">
            <div class="item-thumb">⭐</div>
            <div class="item-body">
              <div class="item-title">${esc(a.title)}</div>
              <div class="item-meta">${esc(a.date)}</div>
            </div>
            <div class="item-actions">
              <button class="btn btn-sm btn-danger" data-unfeat="${a.id}">Retirer</button>
            </div>
          </div>
        `).join("") || '<p>Aucun article en vedette.</p>'}
      </div>
    </div>
    <div class="card">
      <h3>Articles disponibles ${atLimit ? '<span class="badge">Limite atteinte</span>' : ""}</h3>
      <div class="item-list">
        ${nonFeatured.map(a => `
          <div class="item-row">
            <div class="item-thumb">📰</div>
            <div class="item-body">
              <div class="item-title">${esc(a.title)}</div>
              <div class="item-meta">${esc(a.date)}</div>
            </div>
            <div class="item-actions">
              <button class="btn btn-sm btn-primary" data-feat="${a.id}" ${atLimit ? "disabled style=\"opacity:.5;cursor:not-allowed\"" : ""}>Mettre en vedette</button>
            </div>
          </div>
        `).join("") || '<p>Tous les articles sont déjà en vedette.</p>'}
      </div>
    </div>
  `;
}
function bindActualite() {
  const d = DEMO_DATA.actualite;
  content.querySelectorAll("[data-feat]").forEach(btn => {
    btn.addEventListener("click", () => {
      if (d.allArticles.filter(a => a.featured).length >= 7) return;
      const id = +btn.dataset.feat;
      const a = d.allArticles.find(x => x.id === id);
      if (a) { a.featured = true; renderPage("actualite"); }
    });
  });
  content.querySelectorAll("[data-unfeat]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = +btn.dataset.unfeat;
      const a = d.allArticles.find(x => x.id === id);
      if (a) { a.featured = false; renderPage("actualite"); }
    });
  });
}

/* ---------------- PAGE GALERIE ---------------- */
function renderGalerie() {
  const d = DEMO_DATA.galerie;
  const vidHtml = d.videos.map(v => `
    <div class="item-row" data-vid="${v.id}">
      <div class="item-thumb">🎬</div>
      <div class="item-body">
        <div class="item-title">${esc(v.title)}</div>
        <div class="item-meta">${esc(v.url)}</div>
      </div>
      <div class="item-actions">
        <button class="btn btn-sm" data-vedit>Modifier</button>
        <button class="btn btn-sm btn-danger" data-vdel>Supprimer</button>
      </div>
    </div>
  `).join("");
  const imgHtml = d.images.map(im => `
    <div class="item-row" data-img="${im.id}">
      <div class="item-thumb">${im.src ? `<img src="${im.src}" alt=""/>` : "🖼️"}</div>
      <div class="item-body">
        <div class="item-title">${esc(im.title)}</div>
      </div>
      <div class="item-actions">
        <button class="btn btn-sm" data-iedit>Modifier</button>
        <button class="btn btn-sm btn-danger" data-idel>Supprimer</button>
      </div>
    </div>
  `).join("");
  return `
    <div class="page-head">
      <div>
        <div class="page-title">Galerie</div>
        <div class="page-sub">Vidéos et images du carrousel public.</div>
      </div>
    </div>
    <div class="grid-2">
      <div class="card">
        <h3>Vidéos <span class="badge">${d.videos.length}</span></h3>
        <button class="btn btn-primary btn-sm" id="addVideo" style="margin-bottom:12px">+ Ajouter une vidéo</button>
        <div class="item-list">${vidHtml || '<p>Aucune vidéo.</p>'}</div>
      </div>
      <div class="card">
        <h3>Images <span class="badge">${d.images.length}</span></h3>
        <button class="btn btn-primary btn-sm" id="addImage" style="margin-bottom:12px">+ Ajouter une image</button>
        <div class="item-list">${imgHtml || '<p>Aucune image.</p>'}</div>
      </div>
    </div>
  `;
}
function bindGalerie() {
  const d = DEMO_DATA.galerie;
  content.querySelectorAll("[data-vid]").forEach(row => {
    const id = +row.dataset.vid;
    const v = d.videos.find(x => x.id === id);
    row.querySelector("[data-vedit]").addEventListener("click", () => openVideoModal({ ...v }, (s) => { Object.assign(v, s); renderPage("galerie"); }));
    row.querySelector("[data-vdel]").addEventListener("click", async () => {
      const idx = d.videos.findIndex(x => x.id === id);
      if (idx < 0) return;
      const vDel = d.videos[idx];
      const label = vDel && (vDel.title || "sans titre") || "cet élément";
      if (!(await window.askDelete("Supprimer cette vidéo ?", "Supprimer la vidéo"))) return;
      d.videos.splice(idx, 1); renderPage("galerie");
      window.notifyUndo(`Vidéo « ${label} » supprimée.`, () => { d.videos.splice(idx, 0, vDel); renderPage("galerie"); });
    });
  });
  content.querySelectorAll("[data-img]").forEach(row => {
    const id = +row.dataset.img;
    const im = d.images.find(x => x.id === id);
    row.querySelector("[data-iedit]").addEventListener("click", () => openImageModal({ ...im }, (s) => { Object.assign(im, s); renderPage("galerie"); }));
    row.querySelector("[data-idel]").addEventListener("click", async () => {
      const idx = d.images.findIndex(x => x.id === id);
      if (idx < 0) return;
      const imDel = d.images[idx];
      const label = imDel && (imDel.title || "sans titre") || "cet élément";
      if (!(await window.askDelete("Supprimer cette image ?", "Supprimer l'image"))) return;
      d.images.splice(idx, 1); renderPage("galerie");
      window.notifyUndo(`Image « ${label} » supprimée.`, () => { d.images.splice(idx, 0, imDel); renderPage("galerie"); });
    });
  });
  document.getElementById("addVideo").addEventListener("click", () => {
    openVideoModal({ title: "", url: "", thumbnail: "" }, (s) => { s.id = nextId(d.videos); d.videos.push(s); renderPage("galerie"); });
  });
  document.getElementById("addImage").addEventListener("click", () => {
    openImageModal({ title: "", src: "" }, (s) => { s.id = nextId(d.images); d.images.push(s); renderPage("galerie"); });
  });
}
function openVideoModal(obj, onSave) {
  openModal(`
    <div class="modal-head"><h3>Vidéo</h3><button class="btn btn-icon" onclick="document.getElementById('landingModalBackdrop').classList.remove('open')">×</button></div>
    <div class="field"><label>Titre</label><input id="v_title" type="text" value="${esc(obj.title)}"/></div>
    <div class="field"><label>URL</label><input id="v_url" type="url" value="${esc(obj.url)}"/></div>
    <div class="modal-actions">
      <button class="btn" id="m_cancel">Annuler</button>
      <button class="btn btn-primary" id="m_save">Enregistrer</button>
    </div>
  `);
  document.getElementById("m_cancel").addEventListener("click", closeModal);
  document.getElementById("m_save").addEventListener("click", () => {
    onSave({ id: obj.id, title: document.getElementById("v_title").value.trim(), url: document.getElementById("v_url").value.trim(), thumbnail: obj.thumbnail });
    closeModal();
  });
}
function openImageModal(obj, onSave) {
  openModal(`
    <div class="modal-head"><h3>Image</h3><button class="btn btn-icon" onclick="document.getElementById('landingModalBackdrop').classList.remove('open')">×</button></div>
    <div class="field"><label>Titre</label><input id="i_title" type="text" value="${esc(obj.title)}"/></div>
    <div class="field"><label>Fichier image</label>
      <div class="upload-zone" id="i_zone"><div>📷 Choisir une image</div><input type="file" accept="image/*"/></div>
      ${obj.src ? `<div class="preview-grid"><div class="preview-item"><img src="${obj.src}"/></div></div>` : ""}
    </div>
    <div class="modal-actions">
      <button class="btn" id="m_cancel">Annuler</button>
      <button class="btn btn-primary" id="m_save">Enregistrer</button>
    </div>
  `);
  let newSrc = obj.src;
  const zone = document.getElementById("i_zone");
  zone.addEventListener("click", () => zone.querySelector("input").click());
  zone.querySelector("input").addEventListener("change", (e) => {
    readFilesAsDataURL(e.target.files, (dataUrl) => {
      newSrc = dataUrl;
      const prev = zone.nextElementSibling;
      if (prev && prev.classList.contains("preview-grid")) prev.remove();
      const div = document.createElement("div");
      div.className = "preview-grid";
      div.innerHTML = `<div class="preview-item"><img src="${dataUrl}"/></div>`;
      zone.after(div);
    });
    e.target.value = "";
  });
  document.getElementById("m_cancel").addEventListener("click", closeModal);
  document.getElementById("m_save").addEventListener("click", () => {
    onSave({ id: obj.id, title: document.getElementById("i_title").value.trim(), src: newSrc });
    closeModal();
  });
}

/* ---------------- PAGE PARTICIPER ---------------- */
function renderParticiper() {
  const d = DEMO_DATA.participer;
  const fieldsHtml = d.form.fields.map(f => `
    <div class="item-row" data-field="${f.id}">
      <div class="item-thumb">📝</div>
      <div class="item-body">
        <div class="item-title">${esc(f.label)} ${f.required ? '<span class="badge">requis</span>' : ""}</div>
        <div class="item-meta">Type : ${esc(f.type)}</div>
      </div>
      <div class="item-actions">
        <button class="btn btn-sm" data-fedit>Modifier</button>
        <button class="btn btn-sm btn-danger" data-fdel>Supprimer</button>
      </div>
    </div>
  `).join("");
  const qCount = d.questions.length;
  const qMax = 6;
  const atLimit = qCount >= qMax;
  const qHtml = d.questions.map(q => `
    <div class="item-row" data-q="${q.id}">
      <div class="item-thumb">❓</div>
      <div class="item-body">
        <div class="item-title">${esc(q.text)}</div>
        <div class="item-meta">Type : ${esc(q.type)}</div>
      </div>
      <div class="item-actions">
        <button class="btn btn-sm" data-qedit>Modifier</button>
        <button class="btn btn-sm btn-danger" data-qdel>Supprimer</button>
      </div>
    </div>
  `).join("");
  return `
    <div class="page-head">
      <div>
        <div class="page-title">Participer</div>
        <div class="page-sub">Formulaire de contact et questions à poser aux visiteurs.</div>
      </div>
    </div>
    <div class="card">
      <h3>En-tête du formulaire</h3>
      <div class="field"><label>Titre</label><input id="formTitle" type="text" value="${esc(d.form.title)}"/></div>
      <div class="field"><label>Description</label><textarea id="formDesc">${esc(d.form.description)}</textarea></div>
    </div>
    <div class="card">
      <h3>Champs du formulaire <span class="badge">${d.form.fields.length}</span></h3>
      <button class="btn btn-primary btn-sm" id="addField" style="margin-bottom:12px">+ Ajouter un champ</button>
      <div class="item-list">${fieldsHtml || '<p>Aucun champ.</p>'}</div>
    </div>
    <div class="card">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px">
        <h3 style="margin:0">Questions <span class="badge">${qCount}</span></h3>
        <span class="counter ${atLimit ? "warn" : ""}">${qCount} / ${qMax}</span>
      </div>
      <button class="btn btn-primary btn-sm" id="addQuestion" style="margin-bottom:12px" ${atLimit ? "disabled style=\"opacity:.5;cursor:not-allowed\"" : ""}>+ Ajouter une question</button>
      <div class="item-list">${qHtml || '<p>Aucune question.</p>'}</div>
    </div>
  `;
}
function bindParticiper() {
  const d = DEMO_DATA.participer;
  document.getElementById("formTitle").addEventListener("input", (e) => d.form.title = e.target.value);
  document.getElementById("formDesc").addEventListener("input", (e) => d.form.description = e.target.value);

  // Champs du formulaire
  content.querySelectorAll("[data-field]").forEach(row => {
    const id = +row.dataset.field;
    const f = d.form.fields.find(x => x.id === id);
    row.querySelector("[data-fedit]").addEventListener("click", () => openFieldModal({ ...f }, (s) => { Object.assign(f, s); renderPage("participer"); }));
    row.querySelector("[data-fdel]").addEventListener("click", async () => {
      const idx = d.form.fields.findIndex(x => x.id === id);
      if (idx < 0) return;
      const fDel = d.form.fields[idx];
      const label = fDel && (fDel.label || fDel.type || "cet élément") || "cet élément";
      if (!(await window.askDelete("Supprimer ce champ ?", "Supprimer le champ"))) return;
      d.form.fields.splice(idx, 1); renderPage("participer");
      window.notifyUndo(`Champ « ${label} » supprimé.`, () => { d.form.fields.splice(idx, 0, fDel); renderPage("participer"); });
    });
  });
  document.getElementById("addField").addEventListener("click", () => {
    openFieldModal({ label: "", type: "text", required: false }, (s) => { s.id = nextId(d.form.fields); d.form.fields.push(s); renderPage("participer"); });
  });

  // Questions (max 6)
  content.querySelectorAll("[data-q]").forEach(row => {
    const id = +row.dataset.q;
    const q = d.questions.find(x => x.id === id);
    row.querySelector("[data-qedit]").addEventListener("click", () => openQuestionModal({ ...q }, (s) => { Object.assign(q, s); renderPage("participer"); }));
    row.querySelector("[data-qdel]").addEventListener("click", async () => {
      const idx = d.questions.findIndex(x => x.id === id);
      if (idx < 0) return;
      const qDel = d.questions[idx];
      const label = qDel && (qDel.text || "cette question") || "cette question";
      if (!(await window.askDelete("Supprimer cette question ?", "Supprimer la question"))) return;
      d.questions.splice(idx, 1); renderPage("participer");
      window.notifyUndo(`Question « ${label} » supprimée.`, () => { d.questions.splice(idx, 0, qDel); renderPage("participer"); });
    });
  });
  const addQ = document.getElementById("addQuestion");
  addQ.addEventListener("click", () => {
    if (d.questions.length >= 6) return;
    openQuestionModal({ text: "", type: "choice" }, (s) => { s.id = nextId(d.questions); d.questions.push(s); renderPage("participer"); });
  });
}
function openFieldModal(obj, onSave) {
  openModal(`
    <div class="modal-head"><h3>Champ du formulaire</h3><button class="btn btn-icon" onclick="document.getElementById('landingModalBackdrop').classList.remove('open')">×</button></div>
    <div class="field"><label>Libellé</label><input id="ff_label" type="text" value="${esc(obj.label)}"/></div>
    <div class="field"><label>Type</label>
      <select id="ff_type">
        <option value="text" ${obj.type==="text"?"selected":""}>Texte</option>
        <option value="email" ${obj.type==="email"?"selected":""}>Email</option>
        <option value="tel" ${obj.type==="tel"?"selected":""}>Téléphone</option>
        <option value="textarea" ${obj.type==="textarea"?"selected":""}>Zone de texte</option>
      </select>
    </div>
    <div class="field"><label><input type="checkbox" id="ff_req" ${obj.required?"checked":""}/> Champ requis</label></div>
    <div class="modal-actions">
      <button class="btn" id="m_cancel">Annuler</button>
      <button class="btn btn-primary" id="m_save">Enregistrer</button>
    </div>
  `);
  document.getElementById("m_cancel").addEventListener("click", closeModal);
  document.getElementById("m_save").addEventListener("click", () => {
    onSave({ id: obj.id, label: document.getElementById("ff_label").value.trim(), type: document.getElementById("ff_type").value, required: document.getElementById("ff_req").checked });
    closeModal();
  });
}
function openQuestionModal(obj, onSave) {
  openModal(`
    <div class="modal-head"><h3>Question</h3><button class="btn btn-icon" onclick="document.getElementById('landingModalBackdrop').classList.remove('open')">×</button></div>
    <div class="field"><label>Texte de la question</label><textarea id="q_text">${esc(obj.text)}</textarea></div>
    <div class="field"><label>Type de réponse</label>
      <select id="q_type">
        <option value="choice" ${obj.type==="choice"?"selected":""}>Choix multiples</option>
        <option value="yesno" ${obj.type==="yesno"?"selected":""}>Oui / Non</option>
        <option value="text" ${obj.type==="text"?"selected":""}>Texte libre</option>
      </select>
    </div>
    <div class="modal-actions">
      <button class="btn" id="m_cancel">Annuler</button>
      <button class="btn btn-primary" id="m_save">Enregistrer</button>
    </div>
  `);
  document.getElementById("m_cancel").addEventListener("click", closeModal);
  document.getElementById("m_save").addEventListener("click", () => {
    onSave({ id: obj.id, text: document.getElementById("q_text").value.trim(), type: document.getElementById("q_type").value });
    closeModal();
  });
}

/* =========================================================
   INIT : affichage de la page par défaut
   ========================================================= */

  /* ---- API du module ---- */
  function init() { renderPage("hero"); }
  function show(sub) { renderPage(sub); }

  AppModules.landing = { init, show };
})();
/* ============================================================
   MODULE LISTE : participants, donateurs, archives
   (tables, filtres, pagination, archivage / restauration)
   ============================================================ */
(function Liste() {
  "use strict";

"use strict";
/* ==========================================================================
   A. DONNÉES DE DÉMONSTRATION
   --------------------------------------------------------------------------
   ➜ Pour brancher de vraies données : remplacer le contenu de DEMO_DATA
     (mêmes clés) et mettre INFLATE_DEMO à false. Aucune autre partie du code
     ne dépend du volume ou du contenu de ces tableaux.
   ========================================================================== */

/* ⚠️ QUARTIERS FICTIFS / INDICATIFS ⚠️
   Les contours officiels des quartiers de Douala 5e ne sont pas fournis.
   Les polygones sont donc GÉNÉRÉS plus bas (grille jitterée, voir buildMap)
   et ne représentent AUCUNE limite administrative réelle. Remplacer par un
   GeoJSON officiel pour un usage production. */
const QUARTIERS = DEMO.liste.quartiers;
const QUARTIER_NOMS = QUARTIERS.map(q => q.nom);
const AGES      = DEMO.liste.ages;
const SOURCES   = DEMO.liste.sources;
const METHODES  = DEMO.liste.methodes;
const VILLES    = DEMO.liste.villes;
const HORS      = DEMO.liste.hors;

const DEMO_DATA = { participants: DEMO.liste.participants, donateurs: DEMO.liste.donateurs, archives: DEMO.liste.archives };

/* --- Mise à l'échelle de la démo (uniquement pour tester la pagination) ----
   ➜ Mettre INFLATE_DEMO = false pour utiliser DEMO_DATA tel quel. */
const INFLATE_DEMO = DEMO.liste.inflate;
const NOMS_POOL = DEMO.liste.nomsPool;
const PRENOMS_POOL = DEMO.liste.prenomsPool;

function buildDb(){
  const db = { participants:[], donateurs:[], archives:[] };
  const copies = { participants:12, donateurs:10, archives:8 };
  let seed = 20270501;
  const rnd = () => ((seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff);
  const pick = a => a[Math.floor(rnd() * a.length)];
  const pad = n => String(n).padStart(2, "0");
  const slug = s => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z]/g, "");

  Object.keys(db).forEach(kind => {
    const base = DEMO_DATA[kind];
    const total = INFLATE_DEMO ? copies[kind] : 1;
    let n = 0;
    for (let c = 0; c < total; c++){
      base.forEach((row, i) => {
        const r = Object.assign({}, row);
        if (c > 0){ // variantes déterministes (démo uniquement)
          const nom = pick(NOMS_POOL), prenom = pick(PRENOMS_POOL);
          n++;
          r.nom = nom; r.prenom = prenom;
          r.email = slug(prenom) + "." + slug(nom) + n + "@example.cm";
          r.tel = "+237 " + String(600000000 + Math.floor(rnd() * 99999999))
                    .replace(/(\d{3})(\d{2})(\d{2})(\d{2})/, "$1 $2 $3 $4");
          r.ville = rnd() < .84 ? "Douala" : pick(VILLES);
          r.residence = r.ville === "Douala" ? QUARTIER_NOMS[(i + c) % QUARTIER_NOMS.length] : HORS;
          r.creePar = SOURCES[(i + c) % SOURCES.length];
          if ("age" in r) r.age = AGES[(i * 2 + c) % AGES.length];
          if ("scrutateur" in r) r.scrutateur = (i + c) % 3 === 0 ? "oui" : "non";
          if ("benevole" in r)   r.benevole   = (i + c) % 4 === 1 ? "oui" : "non";
          if ("donateur" in r)   r.donateur   = (i + c) % 5 === 2 ? "oui" : "non";
          if ("carte" in r)      r.carte      = (i + c) % 4 === 3 ? "non" : "oui";
          if ("montant" in r)    r.montant    = [2000,5000,10000,25000,50000,100000,150000][Math.floor(rnd()*7)];
          if ("methode" in r)    r.methode   = pick(METHODES);
          if ("recu" in r)       r.recu      = rnd() < .6 ? "oui" : "non";
          if ("date" in r)       r.date      = "2026-" + pad(1 + Math.floor(rnd()*12)) + "-" + pad(1 + Math.floor(rnd()*28));
          if ("archivedAt" in r) r.archivedAt= "2026-" + pad(1 + Math.floor(rnd()*12)) + "-" + pad(1 + Math.floor(rnd()*28));
        }
        r.id = kind.charAt(0) + (db[kind].length + 1);
        db[kind].push(r);
      });
    }
  });
  return db;
}

/* ==========================================================================
   B. ÉTAT DE L'APPLICATION
   ========================================================================== */
const PER_PAGE = 30;                 // 30 lignes par page
const DB = buildDb();
AppStore.register("liste", () => DB, (saved) => {
  ["participants", "donateurs", "archives"].forEach((k) => {
    if (Array.isArray(saved[k])) AppStore.merge(DB[k], saved[k]);
  });
});
const state = {
  page: "participants",
  pageNum: { participants:1, donateurs:1, archives:1 },
  search:  { participants:"", donateurs:"", archives:"" },
  chips: new Set()                   // potentiels / scrutateurs / benevoles
};
const $  = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
const nf = new Intl.NumberFormat("fr-FR");
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[c]));
const isDouala5 = r => r.ville === "Douala" && QUARTIER_NOMS.indexOf(r.residence) !== -1;
const isPotentiel = r => r.carte === "oui" && isDouala5(r);

/* ==========================================================================
   C. SCHÉMAS DES TABLES (colonnes + champs du formulaire)
   ========================================================================== */
const OUI_NON = ["oui","non"];
const SCHEMAS = {
  participants: {
    title:"Participants",
    desc:"Personnes ayant rempli le formulaire de la landing page.",
    columns:[
      {key:"nom",label:"Nom",strong:true},{key:"prenom",label:"Prénom"},
      {key:"email",label:"Email"},{key:"tel",label:"Téléphone"},
      {key:"ville",label:"Ville"},{key:"residence",label:"Résidence"},
      {key:"age",label:"Tranche d'âge"},
      {key:"scrutateur",label:"Scrutateur",type:"bool"},
      {key:"benevole",label:"Bénévole",type:"bool"},
      {key:"donateur",label:"Donateur",type:"bool"},
      {key:"carte",label:"Carte électorale",type:"bool"},
      {key:"creePar",label:"Créé par",type:"src"}
    ],
    actions:["add","edit","archive"]
  },
  donateurs: {
    title:"Donateurs",
    desc:"Dons enregistrés via le formulaire de la landing page.",
    columns:[
      {key:"nom",label:"Nom",strong:true},{key:"prenom",label:"Prénom"},
      {key:"email",label:"Email"},{key:"tel",label:"Téléphone"},
      {key:"ville",label:"Ville"},{key:"residence",label:"Résidence"},
      {key:"montant",label:"Montant",type:"money"},
      {key:"methode",label:"Méthode"},{key:"date",label:"Date"},
      {key:"recu",label:"Reçu",type:"bool"},
      {key:"creePar",label:"Créé par",type:"src"}
    ],
    actions:["add","edit","archive"]
  },
  archives: {
    title:"Archives",
    desc:"Enregistrements archivés — la restauration les renvoie dans leur table d'origine (Participants par défaut).",
    columns:[
      {key:"nom",label:"Nom",strong:true},{key:"prenom",label:"Prénom"},
      {key:"email",label:"Email"},{key:"tel",label:"Téléphone"},
      {key:"ville",label:"Ville"},{key:"residence",label:"Résidence"},
      {key:"carte",label:"Carte électorale",type:"bool"},
      {key:"creePar",label:"Créé par",type:"src"},
      {key:"origine",label:"Origine"},{key:"archivedAt",label:"Archivé le"}
    ],
    actions:["edit","restore","delete"]
  }
};
const FIELDS = {
  participants:[
    {key:"nom",label:"Nom",required:true},{key:"prenom",label:"Prénom",required:true},
    {key:"email",label:"Email",type:"email",required:true},{key:"tel",label:"Téléphone",required:true},
    {key:"ville",label:"Ville",type:"select",options:VILLES},
    {key:"residence",label:"Résidence (quartier)",type:"select",options:QUARTIER_NOMS.concat([HORS])},
    {key:"age",label:"Tranche d'âge",type:"select",options:AGES},
    {key:"scrutateur",label:"Scrutateur",type:"select",options:OUI_NON},
    {key:"benevole",label:"Bénévole",type:"select",options:OUI_NON},
    {key:"donateur",label:"Donateur",type:"select",options:OUI_NON},
    {key:"carte",label:"Carte électorale",type:"select",options:OUI_NON},
    {key:"creePar",label:"Créé par",type:"select",options:SOURCES}
  ],
  donateurs:[
    {key:"nom",label:"Nom",required:true},{key:"prenom",label:"Prénom",required:true},
    {key:"email",label:"Email",type:"email",required:true},{key:"tel",label:"Téléphone",required:true},
    {key:"ville",label:"Ville",type:"select",options:VILLES},
    {key:"residence",label:"Résidence (quartier)",type:"select",options:QUARTIER_NOMS.concat([HORS])},
    {key:"montant",label:"Montant (FCFA)",type:"number",required:true},
    {key:"methode",label:"Méthode",type:"select",options:METHODES},
    {key:"date",label:"Date du don",type:"date",required:true},
    {key:"recu",label:"Reçu émis",type:"select",options:OUI_NON},
    {key:"creePar",label:"Créé par",type:"select",options:SOURCES}
  ],
  archives:[
    {key:"nom",label:"Nom",required:true},{key:"prenom",label:"Prénom",required:true},
    {key:"email",label:"Email",type:"email"},{key:"tel",label:"Téléphone"},
    {key:"ville",label:"Ville",type:"select",options:VILLES},
    {key:"residence",label:"Résidence (quartier)",type:"select",options:QUARTIER_NOMS.concat([HORS])},
    {key:"carte",label:"Carte électorale",type:"select",options:OUI_NON},
    {key:"creePar",label:"Créé par",type:"select",options:SOURCES},
    {key:"archivedAt",label:"Archivé le",type:"date"}
  ]
};
const DEFAULTS = {
  participants:{ville:"Douala",residence:QUARTIER_NOMS[0],age:AGES[0],scrutateur:"non",benevole:"non",donateur:"non",carte:"non",creePar:"admin"},
  donateurs:{ville:"Douala",residence:QUARTIER_NOMS[0],montant:5000,methode:METHODES[0],date:new Date().toISOString().slice(0,10),recu:"non",creePar:"admin"},
  archives:{ville:"Douala",residence:QUARTIER_NOMS[0],carte:"non",creePar:"admin",origine:"participants",archivedAt:new Date().toISOString().slice(0,10)}
};

/* ==========================================================================
   F. CONSTRUCTION DES SECTIONS DE TABLES
   ========================================================================== */
const tablesHost = $("#tablesHost");
function buildTableSection(kind){
  const s = SCHEMAS[kind];
  const sec = document.createElement("section");
  sec.className = "page"; sec.id = "page-" + kind; sec.hidden = true;
  const chips = kind === "participants" ? `
      <div class="chips" role="group" aria-label="Filtres rapides">
        <button class="chip" data-chip="potentiels" aria-pressed="false" title="Résidents de Douala 5e avec carte électorale">Potentiels</button>
        <button class="chip" data-chip="scrutateurs" aria-pressed="false">Scrutateurs</button>
        <button class="chip" data-chip="benevoles" aria-pressed="false">Bénévoles</button>
      </div>` : "";
  sec.innerHTML = `
    <div class="page-head">
      <div><h2>${esc(s.title)}</h2><p>${esc(s.desc)}</p></div>
      <div class="spacer"></div>
      <button class="btn btn-primary" data-add="${kind}"><svg class="ico" aria-hidden="true"><use href="#i-plus"/></svg> Nouvel enregistrement</button>
    </div>
    <div class="toolbar">
      <label class="search">
        <svg class="ico" aria-hidden="true"><use href="#i-search"/></svg>
        <input type="search" data-search="${kind}" placeholder="Rechercher un nom, un email, un quartier…" aria-label="Rechercher dans ${esc(s.title)}">
      </label>
      ${chips}
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th class="num" scope="col">#</th>
          ${s.columns.map(c => `<th scope="col">${esc(c.label)}</th>`).join("")}
          <th class="act" scope="col">Actions</th>
        </tr></thead>
        <tbody id="tbody-${kind}"></tbody>
      </table>
    </div>
    <div class="pager">
      <div class="info" id="info-${kind}" aria-live="polite"></div>
      <div class="pages" id="pages-${kind}" role="group" aria-label="Pagination ${esc(s.title)}"></div>
    </div>`;
  tablesHost.appendChild(sec);
}
Object.keys(SCHEMAS).forEach(buildTableSection);

/* ==========================================================================
   G. RENDU DES TABLES (filtrage, alternance, actions au survol)
   ========================================================================== */
function filterRows(kind){
  let rows = DB[kind].slice();
  const q = state.search[kind].trim().toLowerCase();
  if (q) rows = rows.filter(r => Object.keys(r).some(k => k !== "id" && String(r[k]).toLowerCase().includes(q)));
  if (kind === "participants"){
    if (state.chips.has("potentiels"))  rows = rows.filter(isPotentiel);
    if (state.chips.has("scrutateurs")) rows = rows.filter(r => r.scrutateur === "oui");
    if (state.chips.has("benevoles"))   rows = rows.filter(r => r.benevole === "oui");
  }
  return rows;
}
function cellHtml(col, row){
  const v = row[col.key];
  if (col.type === "bool") return `<span class="badge ${v === "oui" ? "yes" : "no"}">${v === "oui" ? "Oui" : "Non"}</span>`;
  if (col.type === "src")  return `<span class="badge src">${esc(v)}</span>`;
  if (col.type === "money")return `<span class="amount">${nf.format(Number(v) || 0)} FCFA</span>`;
  return esc(v);
}
const ACT_META = {
  add:     {icon:"#i-plus",    label:"Ajouter un enregistrement similaire"},
  edit:    {icon:"#i-edit",    label:"Modifier"},
  archive: {icon:"#i-archive", label:"Archiver"},
  restore: {icon:"#i-restore", label:"Restaurer"},
  delete:  {icon:"#i-trash",   label:"Supprimer définitivement"}
};
function renderTable(kind){
  const s = SCHEMAS[kind];
  const rows = filterRows(kind);
  const totalPages = Math.max(1, Math.ceil(rows.length / PER_PAGE));
  state.pageNum[kind] = Math.min(Math.max(1, state.pageNum[kind]), totalPages);
  const page = state.pageNum[kind];
  const start = (page - 1) * PER_PAGE;
  const slice = rows.slice(start, start + PER_PAGE);

  const tbody = $("#tbody-" + kind);
  if (!slice.length){
    const q = state.search[kind].trim();
    const filtered = kind === "participants" && state.chips.size > 0;
    const msg = q
      ? `Aucun résultat pour « ${esc(q)} »${filtered ? " avec ces filtres" : ""}.`
      : filtered
        ? "Aucun enregistrement ne correspond aux filtres actifs."
        : "Aucun enregistrement pour le moment.";
    tbody.innerHTML = `<tr><td class="empty" colspan="${s.columns.length + 2}">${msg}</td></tr>`;
  } else {
    tbody.innerHTML = slice.map((r, i) => `
      <tr>
        <td class="num">${start + i + 1}</td>
        ${s.columns.map(c => `<td class="${c.strong ? "strong" : ""}">${cellHtml(c, r)}</td>`).join("")}
        <td class="act">
          <span class="row-actions">
            ${s.actions.map(a => `<button type="button" data-act="${a}" data-kind="${kind}" data-id="${esc(r.id)}"
                title="${ACT_META[a].label}" aria-label="${ACT_META[a].label}">
                <svg class="ico" aria-hidden="true"><use href="${ACT_META[a].icon}"/></svg></button>`).join("")}
          </span>
        </td>
      </tr>`).join("");
  }
  $("#info-" + kind).textContent = rows.length
    ? `Lignes ${start + 1}–${Math.min(start + PER_PAGE, rows.length)} sur ${nf.format(rows.length)} · page ${page}/${totalPages}`
    : "0 résultat";
  renderPager(kind, page, totalPages);
}

/* ==========================================================================
   H. PAGINATION — blocs de 10 pages (1-10, 11-20, …) + précédent / suivant
   ========================================================================== */
function renderPager(kind, page, totalPages){
  const host = $("#pages-" + kind);
  const blockStart = Math.floor((page - 1) / 10) * 10 + 1;
  const blockEnd = Math.min(blockStart + 9, totalPages);
  let html = `<button class="pg" data-pg="prev" data-kind="${kind}" ${page === 1 ? "disabled" : ""} aria-label="Page précédente"><svg class="ico" aria-hidden="true"><use href="#i-left"/></svg></button>`;
  if (blockStart > 1){
    html += `<button class="pg" data-pg="1" data-kind="${kind}">1</button>`;
    if (blockStart > 2) html += `<button class="pg dots" data-pg="${blockStart - 1}" data-kind="${kind}" title="Bloc précédent">…</button>`;
  }
  for (let p = blockStart; p <= blockEnd; p++){
    html += `<button class="pg" data-pg="${p}" data-kind="${kind}" ${p === page ? 'aria-current="true"' : ""}>${p}</button>`;
  }
  if (blockEnd < totalPages){
    if (blockEnd < totalPages - 1) html += `<button class="pg dots" data-pg="${blockEnd + 1}" data-kind="${kind}" title="Bloc suivant">…</button>`;
    html += `<button class="pg" data-pg="${totalPages}" data-kind="${kind}">${totalPages}</button>`;
  }
  html += `<button class="pg" data-pg="next" data-kind="${kind}" ${page === totalPages ? "disabled" : ""} aria-label="Page suivante"><svg class="ico" aria-hidden="true"><use href="#i-chev"/></svg></button>`;
  host.innerHTML = html;
}

/* ==========================================================================
   I. STATISTIQUES + COMPTEURS DE MENU
   ========================================================================== */
function updateStats(){
  const p = DB.participants;
  const total = DB.donateurs.reduce((s, d) => s + (Number(d.montant) || 0), 0);
  const cards = [
    ["Participants", nf.format(p.length)],
    ["Potentiels", nf.format(p.filter(isPotentiel).length)],
    ["Scrutateurs", nf.format(p.filter(r => r.scrutateur === "oui").length)],
    ["Bénévoles", nf.format(p.filter(r => r.benevole === "oui").length)],
    ["Donateurs", nf.format(DB.donateurs.length)],
    ["Collecté", nf.format(total) + " FCFA"]
  ];
  $("#stats").innerHTML = cards.map(c => `<div class="stat"><span class="stat-lbl">${esc(c[0])}</span><b class="stat-num">${esc(c[1])}</b></div>`).join("");
  ["participants","donateurs","archives"].forEach(k => { $("#count-" + k).textContent = DB[k].length; });
}

/* ==========================================================================
   J. NAVIGATION / RENDU GLOBAL
   ========================================================================== */
function setPage(page){
  state.page = page;
  ["participants","donateurs","archives"].forEach(p => { $("#page-" + p).hidden = (p !== page); });
  render();
}
function render(){
  updateStats();
  renderTable(state.page);
}

/* ==========================================================================
   K. ÉVÉNEMENTS : recherche, filtres, pagination, actions de ligne
   ========================================================================== */
document.addEventListener("input", e => {
  const s = e.target.closest("[data-search]");
  if (!s) return;
  state.search[s.dataset.search] = s.value;
  state.pageNum[s.dataset.search] = 1;
  renderTable(s.dataset.search);
});
document.addEventListener("click", e => {
  if (!e.target.closest("#view-liste")) return;
  const chip = e.target.closest("[data-chip]");
  if (chip){
    const k = chip.dataset.chip;
    state.chips.has(k) ? state.chips.delete(k) : state.chips.add(k);
    chip.setAttribute("aria-pressed", String(state.chips.has(k)));
    state.pageNum.participants = 1;
    renderTable("participants");
    return;
  }
  const pg = e.target.closest("[data-pg]");
  if (pg && !pg.disabled){
    const kind = pg.dataset.kind, v = pg.dataset.pg;
    const total = Math.max(1, Math.ceil(filterRows(kind).length / PER_PAGE));
    let p = state.pageNum[kind];
    if (v === "prev") p--; else if (v === "next") p++; else p = parseInt(v, 10);
    state.pageNum[kind] = Math.min(Math.max(1, p), total);
    renderTable(kind);
    $("#page-" + kind).querySelector(".table-wrap").scrollTop = 0;
    return;
  }
  const add = e.target.closest("[data-add]");
  if (add){ openForm(add.dataset.add, null); return; }

  const act = e.target.closest("[data-act]");
  if (act){ handleAction(act.dataset.act, act.dataset.kind, act.dataset.id).catch(() => {}); return; }

  const q = e.target.closest("[data-quartier]");
  if (q){
    state.search.participants = q.dataset.quartier;
    state.chips.clear();
    $$(".chip").forEach(c => c.setAttribute("aria-pressed","false"));
    $('[data-search="participants"]').value = q.dataset.quartier;
    state.pageNum.participants = 1;
    setPage("participants");
  }
});

function findRow(kind, id){ return DB[kind].find(r => r.id === id); }
function nextId(kind){
  let n = DB[kind].length + 1;
  while (DB[kind].some(r => r.id === kind.charAt(0) + n)) n++;
  return kind.charAt(0) + n;
}
async function handleAction(act, kind, id){
  const row = findRow(kind, id);
  if (!row) return;
  if (act === "add"){ openForm(kind, null, row); return; }
  if (act === "edit"){ openForm(kind, row); return; }
  if (act === "archive"){
    DB[kind] = DB[kind].filter(r => r.id !== id);
    const copy = Object.assign({}, row, {
      id: nextId("archives"), origine: kind, archivedAt: new Date().toISOString().slice(0,10)
    });
    DB.archives.unshift(copy);
    render();
    toast(`${row.prenom} ${row.nom} archivé.`, () => {
      DB.archives = DB.archives.filter(r => r.id !== copy.id);
      DB[kind].unshift(Object.assign({}, row));
      render();
    });
    return;
  }
  if (act === "restore"){
    const target = row.origine === "donateurs" ? "donateurs" : "participants";
    DB.archives = DB.archives.filter(r => r.id !== id);
    const back = Object.assign({}, row);
    delete back.archivedAt; delete back.origine;
    back.id = nextId(target);
    if (target === "participants"){ // complète les champs attendus par Participants
      ["scrutateur","benevole","donateur"].forEach(k => { if (!(k in back)) back[k] = "non"; });
      if (!back.age) back.age = AGES[0];
    }
    DB[target].unshift(back);
    render();
    toast(`${back.prenom} ${back.nom} restauré vers ${SCHEMAS[target].title}.`);
    return;
  }
  if (act === "delete"){
    const del = await window.askDelete(`Supprimer définitivement ${row.prenom} ${row.nom} ?`, "Supprimer l'enregistrement");
    if (!del) return;
    const idx = DB.archives.findIndex(r => r.id === id);
    const removed = DB.archives[idx];
    DB.archives = DB.archives.filter(r => r.id !== id);
    render();
    toast(`${row.prenom} ${row.nom} supprimé.`, () => { DB.archives.splice(idx, 0, removed); render(); });
  }
}

/* ==========================================================================
   L. MODALE : ajout / modification
   ========================================================================== */
const listeModalScrim = $("#listeModalScrim"), form = $("#recordForm"), formFields = $("#formFields");
let editing = null; // {kind, id}
function openForm(kind, row, prefill){
  editing = { kind, id: row ? row.id : null };
  const data = Object.assign({}, DEFAULTS[kind], prefill || {}, row || {});
  if (!row){ delete data.id; if (prefill){ data.nom = ""; data.prenom = ""; data.email = ""; data.tel = ""; } }
  $("#listeModalTitle").textContent = (row ? "Modifier — " : "Ajouter — ") + SCHEMAS[kind].title;
  formFields.innerHTML = FIELDS[kind].map(f => {
    const val = data[f.key] ?? "";
    const id = "f-" + f.key;
    const input = f.type === "select"
      ? `<select id="${id}" name="${f.key}">${f.options.map(o => `<option value="${esc(o)}" ${String(val) === o ? "selected" : ""}>${esc(o)}</option>`).join("")}</select>`
      : `<input id="${id}" name="${f.key}" type="${f.type || "text"}" value="${esc(val)}" ${f.required ? "required" : ""} ${f.type === "number" ? 'min="0" step="500"' : ""}>`;
    return `<div class="field"><label for="${id}">${esc(f.label)}</label>${input}</div>`;
  }).join("");
  listeModalScrim.hidden = false;
  const first = formFields.querySelector("input,select");
  if (first) first.focus();
}
function closeForm(){ listeModalScrim.hidden = true; editing = null; }
$("#listeModalClose").addEventListener("click", closeForm);
$("#listeModalCancel").addEventListener("click", closeForm);
listeModalScrim.addEventListener("mousedown", e => { if (e.target === listeModalScrim) closeForm(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && !listeModalScrim.hidden) closeForm();
});
form.addEventListener("submit", e => {
  e.preventDefault();
  if (!form.checkValidity()){ form.reportValidity(); return; }
  const kind = editing.kind;
  const values = {};
  FIELDS[kind].forEach(f => {
    const el = form.elements[f.key];
    values[f.key] = f.type === "number" ? Number(el.value) : el.value.trim();
  });
  if (editing.id){
    Object.assign(findRow(kind, editing.id), values);
    toast("Enregistrement mis à jour.");
  } else {
    const rec = Object.assign({}, DEFAULTS[kind], values, { id: nextId(kind) });
    if (kind === "archives") rec.origine = rec.origine || "participants";
    DB[kind].unshift(rec);
    state.pageNum[kind] = 1;
    toast("Enregistrement ajouté.");
  }
  closeForm(); render();
});

/* ==========================================================================
   M. TOAST (avec action "Annuler" optionnelle)
   ========================================================================== */
const listeToastEl = $("#listeToast"), listeToastMsg = $("#listeToastMsg"), listeToastAction = $("#listeToastAction");
let toastTimer = null, undoFn = null;
function toast(msg, undo){
  clearTimeout(toastTimer);
  listeToastMsg.textContent = msg;
  undoFn = undo || null;
  listeToastAction.hidden = !undo;
  listeToastEl.hidden = false;
  toastTimer = setTimeout(() => { listeToastEl.hidden = true; undoFn = null; }, undo ? 6500 : 3200);
}
listeToastAction.addEventListener("click", () => {
  if (undoFn) undoFn();
  undoFn = null; listeToastEl.hidden = true; clearTimeout(toastTimer);
  toast("Action annulée.");
});

/* ==========================================================================
   O. DÉMARRAGE
   ========================================================================== */

/* ---- Recherche globale (barre du header) ---- */
document.addEventListener("app:search", (e) => {
  if (document.getElementById("view-liste").hidden) return;
  const q = (e.detail && e.detail.q) || "";
  state.search.participants = q;
  state.pageNum.participants = 1;
  const inp = document.querySelector('[data-search="participants"]');
  if (inp) inp.value = q;
  if (state.page !== "participants") setPage("participants");
  render();
});

  /* ---- API du module ---- */
  function init() { setPage("participants"); }
  function show(sub) { setPage(sub); }
  function setSearch(q) {
    state.search.participants = q;
    state.pageNum.participants = 1;
    const inp = document.querySelector('[data-search="participants"]');
    if (inp) inp.value = q;
    if (state.page !== "participants") setPage("participants");
    render();
  }

  AppModules.liste = { init, show, setSearch };
})();
/* ============================================================
   MODULE ÉVÉNEMENTS : deux panneaux (événements / agenda)
   avec ajout, modification, suppression et filtres
   ============================================================ */
(function () {
  'use strict';

  /* =======================================================
     6.1 — UTILITAIRES
     ======================================================= */
  var $  = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  };

  /* localStorage avec repli silencieux */
  var store = {
    get: function (k) { try { return window.localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { window.localStorage.setItem(k, v); } catch (e) { /* silencieux */ } }
  };

  /* Icônes SVG réutilisables */
  var ICON = {
    sun: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M19.07 4.93l-1.41 1.41M6.34 17.66l-1.41 1.41"/></svg>',
    moon: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    plus: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>',
    edit: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h4L19.5 8.5a2.12 2.12 0 0 0-3-3L5 17v3z"/></svg>',
    trash: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M6 7l1 13a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1l1-13"/></svg>',
    chevronLeft: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg>',
    chevronRight: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg>'
  };

  /* =======================================================
     6.5 — DONNÉES (Événements / Agenda)
     ======================================================= */
  var seq = 0;
  function uid() { seq += 1; return 'it-' + seq; }

  var data = {
    events: DEMO.evenements.events,
    agenda: DEMO.evenements.agenda
  };

  var MONTHS = DEMO.evenements.months;

  function dateParts(iso) {
    if (!iso) { return { day: '--', month: '---' }; }
    var p = iso.split('-');
    var y = Number(p[0]), m = Number(p[1]), d = Number(p[2]);
    if (!y || !m || !d) { return { day: '--', month: '---' }; }
    return { day: String(d).padStart(2, '0'), month: MONTHS[m - 1] || '---' };
  }

  /* =======================================================
     6.6 — RENDU DES LISTES
     ======================================================= */
  var LISTS = {
    events: { ul: $('#eventsList'), count: $('#eventsCount'), stat: $('#statEvents') },
    agenda: { ul: $('#agendaList'), count: $('#agendaCount'), stat: $('#statAgenda') }
  };

  function makeActionButton(label, svg, handler, variant) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'row-btn' + (variant ? ' ' + variant : '');
    btn.setAttribute('aria-label', label);
    btn.title = label;
    btn.innerHTML = svg;
    btn.addEventListener('click', handler);
    return btn;
  }

  function buildRow(key, item) {
    var li = document.createElement('li');
    li.className = 'row';

    /* Date */
    var parts = dateParts(item.date);
    var dateBox = document.createElement('div');
    dateBox.className = 'row-date';
    var dayEl = document.createElement('span');
    dayEl.className = 'row-day';
    dayEl.textContent = parts.day;
    var monthEl = document.createElement('span');
    monthEl.className = 'row-month';
    monthEl.textContent = parts.month;
    dateBox.appendChild(dayEl);
    dateBox.appendChild(monthEl);

    /* Corps : intitulé + heure / lieu / quartier */
    var body = document.createElement('div');
    body.className = 'row-body';

    var title = document.createElement('p');
    title.className = 'row-title';
    title.textContent = item.intitule || '(sans intitulé)';

    var meta = document.createElement('p');
    meta.className = 'row-meta';
    [item.heure || 'Heure à définir', item.lieu || 'Lieu à définir', item.quartier || 'Quartier à définir']
      .forEach(function (txt) {
        var chip = document.createElement('span');
        chip.className = 'chip';
        chip.textContent = txt;
        meta.appendChild(chip);
      });

    body.appendChild(title);
    body.appendChild(meta);

    /* Actions : ajouter / modifier / supprimer */
    var actions = document.createElement('div');
    actions.className = 'row-actions';
    actions.appendChild(makeActionButton('Ajouter un élément similaire', ICON.plus, function () {
      openModal(key, null, {
        date: item.date, heure: item.heure,
        lieu: item.lieu, quartier: item.quartier, intitule: ''
      });
    }));
    actions.appendChild(makeActionButton('Modifier', ICON.edit, function () {
      openModal(key, item.id);
    }));
    actions.appendChild(makeActionButton('Supprimer', ICON.trash, function () {
      removeItem(key, item.id);
    }, 'danger'));

    li.appendChild(dateBox);
    li.appendChild(body);
    li.appendChild(actions);
    return li;
  }

  function render(key) {
    var refs = LISTS[key];
    var items = data[key].slice().sort(function (a, b) {
      return (a.date + (a.heure || '')).localeCompare(b.date + (b.heure || ''));
    });

    refs.ul.textContent = '';
    items.forEach(function (item) { refs.ul.appendChild(buildRow(key, item)); });

    refs.count.textContent = String(items.length);
    if (refs.stat) { refs.stat.textContent = String(items.length); }

    if (!items.length) {
      var empty = document.createElement('li');
      empty.className = 'empty';
      empty.textContent = 'Aucun élément pour le moment. Utilisez le bouton « Ajouter ».';
      refs.ul.appendChild(empty);
    }
  }

  async function removeItem(key, id) {
    const item = data[key].find(function (x) { return x.id === id; });
    if (!item) return;
    const label = item.intitule || "cet élément";
    const del = await window.askDelete("Supprimer définitivement cet élément ?", "Supprimer l'élément");
    if (!del) return;
    const idx = data[key].indexOf(item);
    data[key] = data[key].filter(function (x) { return x.id !== id; });
    render(key);
    window.notifyUndo(`Élément « ${label} » supprimé.`, function () { data[key].splice(idx, 0, item); render(key); });
  }

  /* =======================================================
     6.7 — MODALE AJOUT / MODIFICATION
     ======================================================= */
  var modal       = $('#eventsModal');
  var modalTitle  = $('#eventsModalTitle');
  var form        = $('#itemForm');
  var modalCtx    = { key: 'events', id: null };
  var lastFocused = null;

  function openModal(key, id, prefill) {
    modalCtx = { key: key, id: id || null };

    var source = {};
    if (id) {
      source = data[key].filter(function (x) { return x.id === id; })[0] || {};
    } else if (prefill) {
      source = prefill;
    }

    form.elements.date.value     = source.date || '';
    form.elements.heure.value    = source.heure || '';
    form.elements.lieu.value     = source.lieu || '';
    form.elements.quartier.value = source.quartier || '';
    form.elements.intitule.value = source.intitule || '';

    modalTitle.textContent =
      (id ? 'Modifier' : 'Ajouter') + ' — ' + (key === 'events' ? 'Événements' : 'Agenda');

    lastFocused = document.activeElement;
    modal.hidden = false;
    document.body.classList.add('modal-open');

    window.setTimeout(function () { form.elements.date.focus(); }, 0);
  }

  function closeModal() {
    if (modal.hidden) { return; }
    modal.hidden = true;
    document.body.classList.remove('modal-open');
    if (lastFocused && typeof lastFocused.focus === 'function') { lastFocused.focus(); }
    lastFocused = null;
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var values = {
      date:     form.elements.date.value,
      heure:    form.elements.heure.value,
      lieu:     form.elements.lieu.value.trim(),
      quartier: form.elements.quartier.value.trim(),
      intitule: form.elements.intitule.value.trim()
    };

    if (!values.date || !values.intitule) { return; } // validation native en renfort

    var key = modalCtx.key;

    if (modalCtx.id) {
      var existing = data[key].filter(function (x) { return x.id === modalCtx.id; })[0];
      if (existing) {
        existing.date = values.date;
        existing.heure = values.heure;
        existing.lieu = values.lieu;
        existing.quartier = values.quartier;
        existing.intitule = values.intitule;
      }
    } else {
      data[key].push({
        id: uid(),
        date: values.date,
        heure: values.heure,
        lieu: values.lieu,
        quartier: values.quartier,
        intitule: values.intitule
      });
    }

    closeModal();
    render(key);
  });

  $$('[data-close]').forEach(function (btn) {
    btn.addEventListener('click', closeModal);
  });

  modal.addEventListener('click', function (event) {
    if (event.target === modal) { closeModal(); } // clic sur le fond
  });

  /* Boutons « Ajouter » des en-têtes de colonnes */
  $$('[data-add]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openModal(btn.dataset.add, null);
    });
  });

  /* Échap : ferme la modale, sinon le tiroir mobile */
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && !modal.hidden) { closeModal(); }
  });

  /* =======================================================
     6.8 — INITIALISATION
     ======================================================= */

  /* ---- API du module ---- */
  function init() { render('events'); render('agenda'); }
  function show() { render('events'); render('agenda'); }

  AppModules.evenements = { init, show };
})();
/* ============================================================
   MODULE ACTIONS TERRAIN : matrice d'Eisenhower
   (colonnes par quartier, filtres par quadrant, CRUD tâches)
   ============================================================ */
(function () {
  'use strict';

  /* ==========================================================
     1. DONNÉES DE DÉMONSTRATION — objet à remplacer facilement
     ========================================================== */
  const DATA = DEMO.actions;

  /* Quadrants Eisenhower — ordre imposé */
  const QUADRANTS = DEMO.actions.quadrants;

  const TYPES = DEMO.actions.types;

  /* ==========================================================
     2. ÉTAT DE L'APPLICATION
     ========================================================== */
  const state = {
    taches: DATA.taches.map(function (t) { return Object.assign({}, t); }),
    quadrantFiltre: "all",
    recherche: "",
    ouverts: new Set(),   // clés "quartierId::quadrant" dépliées
    edition: null         // id de la tâche en cours d'édition
  };

  AppStore.register("actions", () => state.taches, (saved) => {
    if (Array.isArray(saved)) state.taches = saved;
  });

  /* Déplie par défaut le quadrant « Urgent & important » de chaque colonne */
  DATA.quartiers.forEach(function (q) { state.ouverts.add(q.id + "::ui"); });

  /* ==========================================================
     3. UTILITAIRES
     ========================================================== */
  const $  = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function uid() {
    return "t" + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  }

  function fmtDate(iso) {
    if (!iso) return "—";
    const d = new Date(iso + "T00:00:00");
    if (isNaN(d.getTime())) return iso;
    return d.toLocaleDateString("fr-FR", { day: "2-digit", month: "short", year: "numeric" });
  }

  const isMobile = function () {
    return window.matchMedia("(max-width: 920px)").matches;
  };
  const canHover = function () {
    return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  };

  /* ==========================================================
     4. RÉFÉRENCES DOM
     ========================================================== */
  const board     = document.getElementById("board");
  const modal     = document.getElementById("actionsModal");
  const form      = document.getElementById("taskForm");
  const toastEl   = document.getElementById("actionsToast");

  let lastFocus = null;
  let toastTimer = null;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove("show"); }, 2600);
  }

  /* ==========================================================
     7. FILTRES
     ========================================================== */
  function setQuadrantFilter(key) {
    state.quadrantFiltre = key;
    syncFilterUI();
    renderBoard();
  }

  function syncFilterUI() {
    $$("[data-quadrant-filter]").forEach(function (btn) {
      const active = btn.getAttribute("data-quadrant-filter") === state.quadrantFiltre;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function tachesFiltrees() {
    const q = state.recherche.trim().toLowerCase();
    return state.taches.filter(function (t) {
      if (state.quadrantFiltre !== "all" && t.quadrant !== state.quadrantFiltre) return false;
      if (!q) return true;
      const hay = [t.titre, t.responsable, t.type, t.date].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });
  }

  /* ==========================================================
     8. RENDU DU TABLEAU
     ========================================================== */
  function taskHTML(t) {
    return (
      '<li class="task' + (t.done ? " done" : "") + '" data-id="' + esc(t.id) + '" tabindex="0">' +
        '<div class="task-main">' +
          '<p class="task-title">' + esc(t.titre) + '</p>' +
          '<p class="task-meta">' +
            '<span class="badge">' + esc(t.type) + '</span>' +
            '<span>' + esc(fmtDate(t.date)) + '</span>' +
            (t.responsable ? '<span>· ' + esc(t.responsable) + '</span>' : '') +
          '</p>' +
          '<div class="task-tools">' +
            '<button type="button" class="mini" data-action="edit" aria-label="Modifier : ' + esc(t.titre) + '">' +
              '<svg class="ico" aria-hidden="true"><use href="#i-edit"></use></svg>' +
            '</button>' +
            '<button type="button" class="mini" data-action="delete" aria-label="Supprimer : ' + esc(t.titre) + '">' +
              '<svg class="ico" aria-hidden="true"><use href="#i-trash"></use></svg>' +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="task-check">' +
          '<input type="checkbox" data-action="toggle"' + (t.done ? " checked" : "") +
            ' aria-label="Marquer comme accomplie : ' + esc(t.titre) + '">' +
        '</div>' +
      '</li>'
    );
  }

  function renderBoard() {
    /* Mémorisation du focus pour le restaurer après re-rendu */
    const act = document.activeElement;
    let focusId = null;
    let focusIsCheck = false;
    if (act && board.contains(act)) {
      const li = act.closest(".task");
      if (li) {
        focusId = li.getAttribute("data-id");
        focusIsCheck = act.matches('input[type="checkbox"]');
      }
    }

    const taches = tachesFiltrees();

    board.innerHTML = DATA.quartiers.map(function (q) {
      const liste = taches.filter(function (t) { return t.quartierId === q.id; });

      const sousMenus = QUADRANTS.map(function (quad) {
        const items = liste
          .filter(function (t) { return t.quadrant === quad.key; })
          .sort(function (a, b) {
            const d = (a.done ? 1 : 0) - (b.done ? 1 : 0);
            if (d !== 0) return d;
            return String(a.date || "").localeCompare(String(b.date || ""));
          });

        const cle = q.id + "::" + quad.key;
        const ouvert = state.ouverts.has(cle);
        const bodyId = "body-" + q.id + "-" + quad.key;

        return (
          '<div class="submenu' + (ouvert ? " is-open" : "") + '"' +
               ' data-quartier="' + esc(q.id) + '" data-quadrant="' + quad.key + '">' +
            '<button class="sub-head" type="button" aria-expanded="' + ouvert + '"' +
                    ' aria-controls="' + bodyId + '">' +
              '<span class="dot dot-' + quad.key + '" aria-hidden="true"></span>' +
              '<span class="sub-title">' + esc(quad.label) + '</span>' +
              '<span class="sub-count">' + items.length + '</span>' +
              '<svg class="ico chev" aria-hidden="true"><use href="#i-chevron"></use></svg>' +
            '</button>' +
            '<div class="sub-body" id="' + bodyId + '">' +
              (items.length
                ? '<ul class="tasks">' + items.map(taskHTML).join("") + '</ul>'
                : '<p class="empty">Aucune tâche dans ce quadrant.</p>') +
            '</div>' +
          '</div>'
        );
      }).join("");

      return (
        '<section class="col" id="col-' + esc(q.id) + '" data-quartier="' + esc(q.id) + '">' +
          '<header class="col-head">' +
            '<h3 class="col-title">' + esc(q.nom) + '</h3>' +
            '<span class="col-count" aria-label="' + liste.length + ' tâches">' + liste.length + '</span>' +
          '</header>' +
          sousMenus +
        '</section>'
      );
    }).join("");

    /* Restauration du focus */
    if (focusId) {
      const el = board.querySelector('.task[data-id="' + focusId + '"]');
      if (el) {
        const cible = focusIsCheck ? el.querySelector('input[type="checkbox"]') : el;
        if (cible) cible.focus({ preventScroll: true });
      }
    }
  }

  /* Indicateurs */
  function majStats() {
    const t = state.taches;
    document.getElementById("statTotal").textContent  = t.length;
    document.getElementById("statDone").textContent   = t.filter(function (x) { return x.done; }).length;
    document.getElementById("statRest").textContent   = t.filter(function (x) { return !x.done; }).length;
    document.getElementById("statUrgent").textContent = t.filter(function (x) { return !x.done && x.quadrant === "ui"; }).length;
  }

  /* ==========================================================
     9. INTERACTIONS DU TABLEAU
     ========================================================== */

  /* Clic : dépliage d'un sous-menu, édition, suppression */
  board.addEventListener("click", function (e) {
    const head = e.target.closest(".sub-head");
    if (head) {
      const sub = head.closest(".submenu");
      const cle = sub.getAttribute("data-quartier") + "::" + sub.getAttribute("data-quadrant");
      if (state.ouverts.has(cle)) state.ouverts.delete(cle);
      else state.ouverts.add(cle);
      const ouvert = state.ouverts.has(cle);
      sub.classList.toggle("is-open", ouvert);
      head.setAttribute("aria-expanded", String(ouvert));
      return;
    }

    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const li = btn.closest(".task");
    if (!li) return;
    const id = li.getAttribute("data-id");
    if (btn.getAttribute("data-action") === "edit") openModal(id);
    if (btn.getAttribute("data-action") === "delete") supprimerTache(id);
  });

  /* Case à cocher : marquer accomplie */
  board.addEventListener("change", function (e) {
    const input = e.target;
    if (!input.matches('input[data-action="toggle"]')) return;
    const li = input.closest(".task");
    const t = state.taches.find(function (x) { return x.id === li.getAttribute("data-id"); });
    if (!t) return;
    t.done = input.checked;
    li.classList.toggle("done", t.done);
    majStats();
    toast(t.done ? "Tâche marquée comme accomplie" : "Tâche réactivée");
  });

  /* Dépliage temporaire au survol (souris uniquement) */
  board.addEventListener("mouseover", function (e) {
    if (!canHover()) return;
    const sub = e.target.closest(".submenu");
    if (!sub) return;
    if (sub.contains(e.relatedTarget)) return;
    sub.classList.add("is-hover");
  });
  board.addEventListener("mouseout", function (e) {
    if (!canHover()) return;
    const sub = e.target.closest(".submenu");
    if (!sub) return;
    if (sub.contains(e.relatedTarget)) return;
    sub.classList.remove("is-hover");
  });

  /* Navigation clavier haut / bas entre les tâches visibles */
  board.addEventListener("keydown", function (e) {
    if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
    const act = document.activeElement;
    if (!act || !act.closest) return;
    const courant = act.closest(".task");
    if (!courant) return;

    const items = $$(".task", board).filter(function (el) { return el.offsetParent !== null; });
    const i = items.indexOf(courant);
    if (i === -1) return;

    const suivant = items[i + (e.key === "ArrowDown" ? 1 : -1)];
    if (suivant) {
      e.preventDefault();
      suivant.focus();
    }
  });

  /* ==========================================================
     10. MODALE AJOUT / MODIFICATION
     ========================================================== */
  (function initFormOptions() {
    const f = form.elements;
    f.namedItem("quartierId").innerHTML = DATA.quartiers.map(function (q) {
      return '<option value="' + esc(q.id) + '">' + esc(q.nom) + '</option>';
    }).join("");
    f.namedItem("quadrant").innerHTML = QUADRANTS.map(function (q) {
      return '<option value="' + q.key + '">' + esc(q.label) + '</option>';
    }).join("");
    f.namedItem("type").innerHTML = TYPES.map(function (t) {
      return '<option value="' + esc(t) + '">' + esc(t) + '</option>';
    }).join("");
  })();

  function openModal(id) {
    lastFocus = document.activeElement;
    state.edition = id || null;

    const t = id ? state.taches.find(function (x) { return x.id === id; }) : null;
    const f = form.elements;

    document.getElementById("actionsModalTitle").textContent = t ? "Modifier la tâche" : "Nouvelle tâche";
    f.namedItem("titre").value        = t ? t.titre : "";
    f.namedItem("quartierId").value   = t ? t.quartierId : DATA.quartiers[0].id;
    f.namedItem("quadrant").value     = t ? t.quadrant : "ui";
    f.namedItem("type").value         = t ? t.type : TYPES[0];
    f.namedItem("date").value         = t ? (t.date || "") : new Date().toISOString().slice(0, 10);
    f.namedItem("responsable").value  = t ? (t.responsable || "") : "";

    modal.hidden = false;
    setTimeout(function () { f.namedItem("titre").focus(); }, 20);
  }

  function closeModal() {
    modal.hidden = true;
    state.edition = null;
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  modal.addEventListener("click", function (e) {
    if (e.target === modal || e.target.getAttribute("data-close") === "1") closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const f = form.elements;
    const titre = f.namedItem("titre").value.trim();
    if (!titre) {
      f.namedItem("titre").focus();
      return;
    }

    const donnees = {
      titre: titre,
      quartierId: f.namedItem("quartierId").value,
      quadrant: f.namedItem("quadrant").value,
      type: f.namedItem("type").value,
      date: f.namedItem("date").value,
      responsable: f.namedItem("responsable").value.trim()
    };

    const edition = state.edition;

    if (edition) {
      const t = state.taches.find(function (x) { return x.id === edition; });
      if (t) Object.assign(t, donnees);
      toast("Tâche modifiée");
    } else {
      state.taches.push(Object.assign({ id: uid(), done: false }, donnees));
      toast("Tâche ajoutée");
    }

    /* On déplie le sous-menu concerné pour que l'utilisateur voie le résultat */
    state.ouverts.add(donnees.quartierId + "::" + donnees.quadrant);

    closeModal();
    renderBoard();
    majStats();
  });

  async function supprimerTache(id) {
    const t = state.taches.find(function (x) { return x.id === id; });
    if (!t) return;
    const del = await window.askDelete("Supprimer la tâche « " + t.titre + " » ?", "Supprimer la tâche");
    if (!del) return;
    const idx = state.taches.indexOf(t);
    state.taches = state.taches.filter(function (x) { return x.id !== id; });
    renderBoard();
    majStats();
    window.notifyUndo("Tâche supprimée.", function () { state.taches.splice(idx, 0, t); renderBoard(); majStats(); });
  }

  /* ==========================================================
     11. CÂBLAGE GLOBAL DES ACTIONS
     ========================================================== */

  /* Ajout de tâche (header) */
  document.getElementById("actionsAdd").addEventListener("click", function () { openModal(null); });

  /* Filtres par quadrant (chips du contenu principal) */
  document.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-quadrant-filter]");
    if (!btn) return;
    setQuadrantFilter(btn.getAttribute("data-quadrant-filter"));
  });

  /* Recherche */
  document.getElementById("search").addEventListener("input", function (e) {
    state.recherche = e.target.value;
    renderBoard();
  });

  /* ==========================================================
     12. DÉMARRAGE
     ========================================================== */
  /* ---- Recherche globale (barre du header) ---- */
  document.addEventListener("app:search", function (e) {
    if (document.getElementById("view-actions").hidden) return;
    var q = (e.detail && e.detail.q) || "";
    state.recherche = q;
    var inp = document.getElementById("search");
    if (inp) inp.value = q;
    renderBoard();
  });

  /* ---- API du module ---- */
  function init() { syncFilterUI(); renderBoard(); majStats(); }
  function show(sub) {
    if (sub && sub !== "all") setQuadrantFilter(sub);
    renderBoard();
    majStats();
  }

  AppModules.actions = { init, show };

})();

/* ============================================================
   MODULE PROFIL : compte connecté, mot de passe, code PIN
   ============================================================ */
(function Profil() {
  "use strict";

  const P = DEMO.profil;
  const $ = (s) => document.querySelector(s);

  let msgTimer = null;
  function message(el, text, ok) {
    el.textContent = text;
    el.classList.toggle("ok", !!ok);
    el.classList.toggle("err", !ok);
    el.hidden = false;
    clearTimeout(msgTimer);
    msgTimer = setTimeout(() => { el.hidden = true; }, 4200);
  }

  /* ---- Identité ---- */
  function renderIdentite() {
    $("#profilAvatar").textContent = P.initiales;
    $("#profilNom").textContent = P.nom;
    $("#profilRole").textContent = P.role;

    const rows = [
      ["Adresse e-mail", P.email],
      ["Circonscription", P.circonscription],
      ["Téléphone", P.telephone],
      ["Compte créé le", P.creeLe],
      ["Dernière connexion", P.derniereConnexion]
    ];
    $("#profilInfo").innerHTML = rows.map(([k, v]) =>
      `<div><dt>${k}</dt><dd>${v}</dd></div>`
    ).join("");
  }

  /* ---- Sécurité / sessions ---- */
  function renderSecurite() {
    const host = $("#psecurity");
    host.innerHTML = P.sessions.map((s, i) => `
      <li>
        <label class="pcheck">
          <input type="checkbox" data-sec="${i}" ${s.actif ? "checked" : ""}>
          ${s.libelle}
        </label>
      </li>`).join("");

    host.addEventListener("change", (e) => {
      const box = e.target.closest("[data-sec]");
      if (!box) return;
      P.sessions[Number(box.dataset.sec)].actif = box.checked;
    });
  }

  /* ---- Force du mot de passe ---- */
  function score(pwd) {
    let s = 0;
    if (pwd.length >= 8) s++;
    if (pwd.length >= 12) s++;
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) s++;
    if (/\d/.test(pwd)) s++;
    if (/[^A-Za-z0-9]/.test(pwd)) s++;
    return Math.min(s, 4);
  }

  function majForce() {
    const v = $("#pwdNext").value;
    const bar = $("#pstrengthBar");
    const txt = $("#pstrengthTxt");
    const n = score(v);
    const labels = ["—", "Faible", "Moyenne", "Bonne", "Forte"];
    const colors = ["var(--text-muted)", "#DC2626", "#16A34A", "#FACC15", "#FACC15"];
    bar.style.width = (n / 4) * 100 + "%";
    bar.style.background = colors[n];
    txt.textContent = "Force : " + (v ? labels[n] : "—");
    txt.style.color = v ? colors[n] : "var(--text-muted)";
  }

  /* ---- Formulaire mot de passe ---- */
  function bindPassword() {
    const form = $("#pwdForm");
    const msg = $("#pwdMsg");
    const next = $("#pwdNext");
    next.addEventListener("input", majForce);
    form.addEventListener("reset", () => {
      msg.hidden = true;
      setTimeout(majForce, 0);
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const f = form.elements;
      const cur = f.namedItem("current").value;
      const nxt = f.namedItem("next").value;
      const conf = f.namedItem("confirm").value;

      if (!cur) return message(msg, "Saisissez votre mot de passe actuel.", false);
      if (nxt.length < 8) return message(msg, "Le nouveau mot de passe doit contenir au moins 8 caractères.", false);
      if (nxt === cur) return message(msg, "Le nouveau mot de passe doit être différent de l'actuel.", false);
      if (nxt !== conf) return message(msg, "La confirmation ne correspond pas au nouveau mot de passe.", false);
      if (score(nxt) < 2) return message(msg, "Mot de passe trop faible : ajoutez majuscules, chiffres ou symboles.", false);

      message(msg, "Mot de passe mis à jour (démonstration — aucun envoi serveur).", true);
      form.reset();
      setTimeout(majForce, 0);
    });
  }

  /* ---- Formulaire PIN ---- */
  function bindPin() {
    const form = $("#pinForm");
    const msg = $("#pinMsg");
    const pin = $("#pinInput");
    const conf = form.elements.namedItem("pinConfirm");
    const show = $("#pinShow");

    [pin, conf].forEach((inp) => {
      inp.addEventListener("input", () => { inp.value = inp.value.replace(/\D/g, "").slice(0, 6); });
    });
    show.addEventListener("change", () => {
      const type = show.checked ? "text" : "password";
      pin.type = type;
      conf.type = type;
    });
    form.addEventListener("reset", () => { msg.hidden = true; show.checked = false; pin.type = "password"; conf.type = "password"; });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const a = pin.value;
      const b = conf.value;
      if (!/^\d{4,6}$/.test(a)) return message(msg, "Le PIN doit comporter de 4 à 6 chiffres.", false);
      if (a !== b) return message(msg, "Les deux PIN ne correspondent pas.", false);
      if (/^(\d)\1{3,5}$/.test(a)) return message(msg, "PIN trop simple : évitez les chiffres répétés.", false);
      if (/^(0123|1234|2345|3456|4567|5678|6789|9876|8765|7654|6543|5432|4321|3210)/.test(a))
        return message(msg, "PIN trop simple : évitez les suites logiques.", false);

      message(msg, "Code PIN enregistré (démonstration — à connecter au backend).", true);
      form.reset();
    });
  }

  function init() {
    renderIdentite();
    renderSecurite();
    bindPassword();
    bindPin();
  }

  function show() {
    renderIdentite();
  }

  AppModules.profil = { init, show };
})();

/* ============================================================
   DÉMARRAGE : route par défaut #/accueil/dashboard
   ============================================================ */
window.__shell.boot();
