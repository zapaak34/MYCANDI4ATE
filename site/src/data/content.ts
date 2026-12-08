import type { Lang } from '../i18n/ui';

export interface Localized<T> { fr: T; en: T }

export const navItems = [
  { key: 'nav.programme', path: 'programme' },
  { key: 'nav.agenda', path: 'agenda' },
  { key: 'nav.actualites', path: 'actualites' },
  { key: 'nav.circonscription', path: 'circonscription' },
  { key: 'nav.candidat', path: 'candidat' },
  { key: 'nav.medias', path: 'medias' },
  { key: 'nav.debats', path: 'debats' },
  { key: 'nav.contact', path: 'contact' },
] as const;

export interface Theme { id: string; icon: string; title: string; points: string[] }
export interface EventItem {
  slug: string; start: string; end: string; place: string;
  title: string; description: string; liveUrl?: string;
}
export interface ArticleItem {
  slug: string; date: string; title: string; excerpt: string; body: string;
}
export interface FaqItem { q: string; a: string }

export const site = {
  email: 'contact@moncandidat.fr',
  programPdf: '/programme.pdf',
  social: [
    { label: 'WhatsApp', href: 'https://wa.me/?text=' },
    { label: 'Facebook', href: 'https://www.facebook.com/' },
    { label: 'X', href: 'https://x.com/' },
    { label: 'Telegram', href: 'https://t.me/' },
  ],
};

export const home: Localized<{
  eyebrow: string; title: string; lead: string; ctaSecondary: string;
  stats: { value: string; label: string }[];
  pillars: { title: string; text: string }[];
}> = {
  fr: {
    eyebrow: 'Élections · Circonscription 3',
    title: 'Une campagne de terrain, des engagements clairs.',
    lead: 'Programme, agenda, échanges : tout est à portée de main. Participez, posez vos questions, rejoignez l’équipe.',
    ctaSecondary: 'Lire le programme',
    stats: [
      { value: '12', label: 'thèmes de campagne' },
      { value: '48', label: 'rencontres prévues' },
      { value: '100 %', label: 'financement transparent' },
    ],
    pillars: [
      { title: 'Proximité', text: 'Une permanence ouverte chaque semaine et des réunions dans toutes les communes.' },
      { title: 'Transparence', text: 'Comptes de campagne publiés, engagements suivis et accessibles.' },
      { title: 'Clarté', text: 'Des propositions concrètes, chiffrées, présentées simplement.' },
    ],
  },
  en: {
    eyebrow: 'Election · District 3',
    title: 'A grassroots campaign with clear commitments.',
    lead: 'Programme, events, conversations: everything within reach. Take part, ask questions, join the team.',
    ctaSecondary: 'Read the programme',
    stats: [
      { value: '12', label: 'campaign themes' },
      { value: '48', label: 'planned meetings' },
      { value: '100%', label: 'transparent funding' },
    ],
    pillars: [
      { title: 'Closeness', text: 'Weekly office hours and meetings in every municipality.' },
      { title: 'Transparency', text: 'Campaign accounts published, commitments tracked and accessible.' },
      { title: 'Clarity', text: 'Concrete, costed proposals explained in plain words.' },
    ],
  },
};

export const programme: Localized<{ intro: string; themes: Theme[] }> = {
  fr: {
    intro: 'Douze thèmes, des mesures concrètes. Le programme complet est téléchargeable en PDF accessible.',
    themes: [
      {
        id: 'pouvoir-achat', icon: '€',
        title: 'Pouvoir d’achat et travail',
        points: [
          'Revaloriser les salaires les plus bas et garantir un revenu décent.',
          'Encadrer les loyers dans les zones tendues.',
          'Soutenir les petites entreprises locales par la commande publique.',
        ],
      },
      {
        id: 'sante', icon: '+',
        title: 'Santé et solidarité',
        points: [
          'Rouvrir des maisons de santé dans chaque canton.',
          'Garantir un rendez-vous médical sous 7 jours.',
          'Renforcer l’accompagnement des personnes âgées isolées.',
        ],
      },
      {
        id: 'ecologie', icon: '♻',
        title: 'Écologie du quotidien',
        points: [
          'Plan vélo sécurisé et transports collectifs de proximité.',
          'Rénovation énergétique aidée des logements modestes.',
          'Zéro artificialisation nette des terres agricoles.',
        ],
      },
      {
        id: 'education', icon: '✎',
        title: 'Éducation et jeunesse',
        points: [
          'Priorité à l’école primaire et aux AESH.',
          'Bourses locales pour les étudiants du territoire.',
          'Maisons des jeunes et espaces de coworking rural.',
        ],
      },
    ],
  },
  en: {
    intro: 'Twelve themes, concrete measures. The full programme is available as an accessible PDF.',
    themes: [
      {
        id: 'purchasing-power', icon: '€',
        title: 'Purchasing power and work',
        points: [
          'Raise the lowest wages and guarantee a decent income.',
          'Regulate rents in tight markets.',
          'Support local small businesses through public procurement.',
        ],
      },
      {
        id: 'health', icon: '+',
        title: 'Health and solidarity',
        points: [
          'Reopen health centres in every canton.',
          'Guarantee a medical appointment within 7 days.',
          'Strengthen support for isolated older people.',
        ],
      },
      {
        id: 'ecology', icon: '♻',
        title: 'Everyday ecology',
        points: [
          'Safe cycling plan and local public transport.',
          'Aid for energy renovation of modest homes.',
          'Zero net land take on farmland.',
        ],
      },
      {
        id: 'education', icon: '✎',
        title: 'Education and youth',
        points: [
          'Priority to primary schools and classroom assistants.',
          'Local scholarships for students.',
          'Youth centres and rural coworking spaces.',
        ],
      },
    ],
  },
};

export const events: EventItem[] = [
  {
    slug: 'reunion-publique-centre',
    start: '2026-12-15T19:00:00Z',
    end: '2026-12-15T21:00:00Z',
    place: 'Salle des fêtes, Centre',
    title: 'Réunion publique : pouvoir d’achat',
    description: 'Échange ouvert sur les salaires, les loyers et les services publics.',
    liveUrl: 'https://www.youtube.com/',
  },
  {
    slug: 'permanence-canton-nord',
    start: '2026-12-19T09:00:00Z',
    end: '2026-12-19T12:00:00Z',
    place: 'Marché de Canton-Nord',
    title: 'Permanence de terrain',
    description: 'Venez poser vos questions directement à l’équipe de campagne.',
  },
  {
    slug: 'debat-ecologie-quotidien',
    start: '2027-01-10T18:30:00Z',
    end: '2027-01-10T20:30:00Z',
    place: 'Médiathèque, Centre',
    title: 'Débat : l’écologie du quotidien',
    description: 'Avec des associations locales et des élus du territoire.',
  },
];

export const articles: ArticleItem[] = [
  {
    slug: 'programme-participatif-lance',
    date: '2026-12-05T10:00:00Z',
    title: 'Le programme participatif est lancé',
    excerpt: 'Trois ateliers ouverts pour enrichir les propositions avant janvier.',
    body: 'Les ateliers sont ouverts à toutes et tous, sans inscription préalable. Ils se tiennent dans trois communes du territoire et porteront sur le pouvoir d’achat, la santé et l’écologie.\n\nVos contributions seront synthétisées et publiées avant la mi-janvier.',
  },
  {
    slug: 'engagement-transparence',
    date: '2026-12-01T08:00:00Z',
    title: 'Un engagement de transparence',
    excerpt: 'Comptes de campagne et engagements suivis seront publiés ici.',
    body: 'Nous nous engageons à publier les comptes de campagne et le suivi des engagements pris. Un tableau de bord public sera mis à jour chaque mois.\n\nCet engagement est une condition de confiance.',
  },
  {
    slug: 'permanences-de-terrain',
    date: '2026-11-24T09:30:00Z',
    title: 'Les permanences de terrain commencent',
    excerpt: 'Chaque semaine, l’équipe vous rencontre sur les marchés et dans les mairies.',
    body: 'Retrouvez les dates dans l’agenda. Les permanences sont ouvertes à toutes et tous, sans rendez-vous.',
  },
];

export const faq: Localized<FaqItem[]> = {
  fr: [
    { q: 'Comment m’inscrire à la newsletter ?', a: 'Remplissez le formulaire avec votre e-mail et cochez le consentement. Vous recevrez un e-mail de confirmation : l’inscription n’est active qu’après votre clic.' },
    { q: 'Comment exercer mes droits sur mes données ?', a: 'Écrivez à contact@moncandidat.fr. Vous pouvez demander l’accès, la rectification, la limitation ou l’opposition, conformément à la loi 2024/017.' },
    { q: 'Le site est-il accessible ?', a: 'Nous visons l’accessibilité : contraste, navigation clavier, textes alternatifs et respect des préférences de mouvement.' },
    { q: 'Comment signaler une fausse information ?', a: 'Utilisez le formulaire de signalement en indiquant la source et le passage concerné. L’équipe étudie chaque signalement.' },
    { q: 'Comment rejoindre l’équipe ?', a: 'Utilisez le formulaire de contact en choisissant le sujet « adhésion ». Nous vous recontactons rapidement.' },
  ],
  en: [
    { q: 'How do I subscribe to the newsletter?', a: 'Fill in the form with your email and tick consent. You will receive a confirmation email: your subscription is active only after you click.' },
    { q: 'How do I exercise my data rights?', a: 'Email contact@moncandidat.fr. You may request access, rectification, restriction or objection under law 2024/017.' },
    { q: 'Is the site accessible?', a: 'We aim for accessibility: contrast, keyboard navigation, alternative text and respect for motion preferences.' },
    { q: 'How do I report false information?', a: 'Use the report form and include the source and the passage concerned. The team reviews every report.' },
    { q: 'How do I join the team?', a: 'Use the contact form with the subject "join". We will get back to you quickly.' },
  ],
};

export const candidate: Localized<{ title: string; paragraphs: string[] }> = {
  fr: {
    title: 'La candidature',
    paragraphs: [
      'Camille Martin est engagée depuis quinze ans dans la vie associative du territoire. Élue locale, elle a porté des projets de santé de proximité et de rénovation des écoles.',
      'Cette candidature est celle d’un collectif : habitants, associations, élus locaux et acteurs économiques. Le programme est construit avec eux, atelier après atelier.',
      'Notre méthode : écouter, proposer, rendre des comptes. Chaque engagement pris sera suivi publiquement.',
    ],
  },
  en: {
    title: 'The campaign',
    paragraphs: [
      'Camille Martin has been involved for fifteen years in the district’s community life. A local councillor, she has led projects on local health and school renovation.',
      'This is a collective campaign: residents, associations, local councillors and businesses. The programme is built with them, workshop after workshop.',
      'Our method: listen, propose, be accountable. Every commitment will be publicly tracked.',
    ],
  },
};

export const district: Localized<{ title: string; paragraphs: string[] }> = {
  fr: {
    title: 'La circonscription',
    paragraphs: [
      'La circonscription 3 réunit 42 communes, des bourgs ruraux aux quartiers périurbains. Elle compte près de 98 000 habitants.',
      'Les priorités du territoire : accès aux soins, transports du quotidien, emploi local et rénovation des logements.',
      'Les permanences se tiennent chaque semaine dans les mairies partenaires. Retrouvez les dates dans l’agenda.',
    ],
  },
  en: {
    title: 'The district',
    paragraphs: [
      'District 3 brings together 42 municipalities, from rural towns to suburban neighbourhoods. It has nearly 98,000 inhabitants.',
      'Local priorities: access to healthcare, everyday transport, local jobs and housing renovation.',
      'Weekly office hours are held in partner town halls. Find dates in the calendar.',
    ],
  },
};

export const medias: Localized<{ title: string; intro: string; items: { title: string; kind: string; url: string }[] }> = {
  fr: {
    title: 'Médias',
    intro: 'Photos libres de droits pour la presse, avec crédits.',
    items: [
      { title: 'Portrait officiel', kind: 'Photo', url: '/media/portrait.jpg' },
      { title: 'Réunion publique — extrait', kind: 'Vidéo', url: 'https://www.youtube.com/' },
      { title: 'Dossier de presse', kind: 'PDF', url: '/dossier-presse.pdf' },
    ],
  },
  en: {
    title: 'Media',
    intro: 'Royalty-free press photos with credits.',
    items: [
      { title: 'Official portrait', kind: 'Photo', url: '/media/portrait.jpg' },
      { title: 'Public meeting — excerpt', kind: 'Video', url: 'https://www.youtube.com/' },
      { title: 'Press kit', kind: 'PDF', url: '/press-kit.pdf' },
    ],
  },
};

export const debates: Localized<{ title: string; intro: string; items: { title: string; date: string; url: string }[] }> = {
  fr: {
    title: 'Débats',
    intro: 'Retrouvez les débats et entretiens de la campagne.',
    items: [
      { title: 'Débat sur la santé de proximité', date: '2026-12-10T20:00:00Z', url: 'https://www.youtube.com/' },
      { title: 'Entretien : jeunesse et emploi', date: '2026-12-18T18:00:00Z', url: 'https://www.youtube.com/' },
    ],
  },
  en: {
    title: 'Debates',
    intro: 'Watch the campaign debates and interviews.',
    items: [
      { title: 'Debate on local healthcare', date: '2026-12-10T20:00:00Z', url: 'https://www.youtube.com/' },
      { title: 'Interview: youth and jobs', date: '2026-12-18T18:00:00Z', url: 'https://www.youtube.com/' },
    ],
  },
};

export const legal: Localized<{ title: string; sections: { heading: string; body: string }[] }> = {
  fr: {
    title: 'Mentions légales et données personnelles',
    sections: [
      { heading: 'Éditeur', body: 'Site édité par le collectif de campagne Camille Martin. Directeur de la publication : Camille Martin (candidat fictif de démonstration).' },
      { heading: 'Hébergement', body: 'Site auto-hébergé sur un serveur de l’Union européenne. Les coordonnées de l’hébergeur sont disponibles sur demande.' },
      { heading: 'Données personnelles', body: 'Les données collectées (e-mail, prénom, circonscription, message) servent uniquement à la relation de campagne. Base légale : consentement. Conservation : 12 mois après la fin de la campagne. Droits : accès, rectification, effacement, opposition à contact@moncandidat.fr.' },
      { heading: 'Cookies', body: 'Aucun cookie publicitaire. La mesure d’audience est configurée sans cookie tiers par défaut ; un bandeau permet de refuser.' },
      { heading: 'Accessibilité', body: 'Ce site vise le niveau AA du RGAA : contrastes, navigation clavier, textes alternatifs. Signalez-nous tout obstacle via le formulaire de contact.' },
    ],
  },
  en: {
    title: 'Legal notice and personal data',
    sections: [
      { heading: 'Publisher', body: 'Site published by the Camille Martin campaign collective. Publication director: Camille Martin (fictional demonstration candidate).' },
      { heading: 'Hosting', body: 'Self-hosted on a server in the European Union. Host details available on request.' },
      { heading: 'Personal data', body: 'Collected data (email, first name, district, message) is used only for campaign communications. Legal basis: consent. Retention: 12 months after the campaign ends. Rights: access, rectification, erasure, objection at contact@moncandidat.fr.' },
      { heading: 'Cookies', body: 'No advertising cookies. Analytics is configured without third-party cookies by default; a banner lets you refuse.' },
      { heading: 'Accessibility', body: 'This site aims for WCAG AA: contrast, keyboard navigation, alternative text. Report any obstacle via the contact form.' },
    ],
  },
};

export const transparency: Localized<{ title: string; intro: string; rows: { label: string; value: string }[] }> = {
  fr: {
    title: 'Transparence',
    intro: 'Comptes et engagements, mis à jour publiquement.',
    rows: [
      { label: 'Financement déclaré', value: 'À publier après dépôt en préfecture' },
      { label: 'Dépenses de campagne', value: 'Suivi mensuel publié' },
      { label: 'Engagements suivis', value: 'Tableau de bord public' },
      { label: 'Conflits d’intérêts', value: 'Déclarations disponibles' },
    ],
  },
  en: {
    title: 'Transparency',
    intro: 'Accounts and commitments, publicly updated.',
    rows: [
      { label: 'Declared funding', value: 'To be published after prefecture filing' },
      { label: 'Campaign spending', value: 'Monthly tracking published' },
      { label: 'Tracked commitments', value: 'Public dashboard' },
      { label: 'Conflicts of interest', value: 'Declarations available' },
    ],
  },
};

export function getContent<T>(collection: Localized<T>, lang: Lang): T {
  return collection[lang] ?? collection.fr;
}
