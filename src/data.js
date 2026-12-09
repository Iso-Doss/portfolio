// Source unique du contenu. Modifiez les textes ici : les 4 designs se mettent à jour.
// Chaque champ texte existe en français (fr) et en anglais (en).

export const LINKS = {
  github: 'https://github.com/Iso-Doss',
  linkedin: 'https://www.linkedin.com/in/isodoss/',
  email: 'dossou.israel48@gmail.com',
}

export const UI = {
  fr: {
    nav: { career: 'Parcours', education: 'Formation', certs: 'Certifications', projects: 'Réalisations', tools: 'Outils', contact: 'Contact' },
    sections: {
      career: 'Parcours professionnel',
      education: 'Parcours académique et universitaire',
      certs: 'Certifications',
      projects: 'Réalisations',
      tools: 'Outils',
      contact: 'Contact',
    },
    cta: 'Voir mes réalisations',
    allRepos: 'Tous mes dépôts sur GitHub',
    present: "aujourd'hui",
    contactLead: "Un projet d'application web ou mobile, une API, un déploiement à fiabiliser ou un accompagnement technique ? Écrivez-moi.",
    contactTitle: 'Travaillons ensemble',
    footer: 'Israël Morel DOSSOU, alias Iso-Doss',
    langLabel: 'EN',
    langTitle: 'Switch to English',
  },
  en: {
    nav: { career: 'Career', education: 'Education', certs: 'Certifications', projects: 'Projects', tools: 'Tools', contact: 'Contact' },
    sections: {
      career: 'Professional experience',
      education: 'Academic and university background',
      certs: 'Certifications',
      projects: 'Projects',
      tools: 'Tools',
      contact: 'Contact',
    },
    cta: 'See my projects',
    allRepos: 'All my repositories on GitHub',
    present: 'present',
    contactLead: 'A web or mobile app project, an API, a deployment to make reliable, or technical coaching? Get in touch.',
    contactTitle: "Let's work together",
    footer: 'Israël Morel DOSSOU, a.k.a. Iso-Doss',
    langLabel: 'FR',
    langTitle: 'Passer en français',
  },
}

export const PROFILE = {
  nick: 'Iso-Doss',
  fullName: 'Israël Morel DOSSOU',
  fr: {
    role: 'Développeur Full-Stack',
    place: 'Cotonou, Bénin',
    lead: "Je conçois des applications web et mobiles robustes, de l'API REST à l'interface, avec Laravel, React et une bonne dose de DevOps. Head of Technical, j'encadre une équipe de 8 personnes.",
  },
  en: {
    role: 'Full-Stack Developer',
    place: 'Cotonou, Benin',
    lead: 'I build robust web and mobile applications, from REST API to interface, with Laravel, React and a good dose of DevOps. As Head of Technical, I lead a team of 8.',
  },
  stats: [
    { value: 2016, fr: "premier poste dans l'IT", en: 'first IT job' },
    { value: 6, fr: 'entreprises et organisations', en: 'companies and organisations' },
    { value: 80, suffix: '+', fr: 'dépôts sur GitHub', en: 'repositories on GitHub' },
    { value: 8, fr: 'personnes encadrées', en: 'people led' },
  ],
}

export const EXPERIENCE = [
  {
    when: { fr: "Janvier 2026 – aujourd'hui", en: 'January 2026 – present' },
    title: { fr: 'Head of Technical', en: 'Head of Technical' },
    org: 'PayDunya · Cotonou',
    text: {
      fr: "Promu à la tête de la fonction technique de l'entreprise, après deux ans comme Tech Lead dans la même société. J'encadre une équipe de 8 personnes.",
      en: "Promoted to lead the company's technical function, after two years as Tech Lead in the same company. I manage a team of 8 people.",
    },
    tags: ['Leadership', 'Team of 8', 'Technical strategy'],
  },
  {
    when: { fr: 'Novembre 2023 – décembre 2025', en: 'November 2023 – December 2025' },
    title: { fr: 'Tech Lead', en: 'Tech Lead' },
    org: 'PayDunya · Cotonou',
    text: {
      fr: "Exécution des plans d'action du département, validation et suivi de leur mise en œuvre avec mon équipe, et supervision de l'ensemble des activités opérationnelles de mon service.",
      en: "Running the department's action plans, validating and following up their implementation with my team, and overseeing the day-to-day operational activities of my service.",
    },
    tags: ['Leadership', 'Operations'],
  },
  {
    when: { fr: 'Août – novembre 2023', en: 'August – November 2023' },
    title: { fr: "Ingénieur Système d'Information Commercial", en: 'Commercial Information Systems Engineer' },
    org: 'Moov Africa Bénin · Cotonou',
    text: {
      fr: "Au sein de la Direction du Système d'Information : gestion des projets SI commercial, analyse des besoins des utilisateurs internes et analyse de l'existant.",
      en: "Within the Information Systems Department: managing commercial IS projects, analysing internal users' needs and assessing the existing systems.",
    },
    tags: ['Project management', 'Requirements analysis'],
  },
  {
    when: { fr: 'Mars 2021 – avril 2023', en: 'March 2021 – April 2023' },
    title: { fr: 'Mentor Développement Web & Application PHP / Symfony', en: 'Web Development & PHP / Symfony Mentor' },
    org: 'OpenClassrooms · Paris (remote)',
    text: {
      fr: "Sessions de mentorat hebdomadaires en visioconférence. Suivi de l'avancement des étudiants sur leurs cours et projets, déblocage des points difficiles et partage d'expérience pour les mener jusqu'au diplôme.",
      en: "Weekly mentoring sessions by video call. Tracking students' progress through their courses and projects, unblocking difficult points and sharing experience to guide them to their diploma.",
    },
    tags: ['PHP / Symfony', 'JavaScript', 'Node.js', 'Vue.js', 'UML', 'SEO'],
  },
  {
    when: { fr: 'Août 2021 – avril 2023', en: 'August 2021 – April 2023' },
    title: { fr: 'Chef de projet Web', en: 'Web Project Manager' },
    org: 'Bloom Insurance · Cotonou',
    text: {
      fr: "Pilotage d'une équipe de six personnes sur des applications de sondage et de courtage en assurance : planification, revues de code, stratégie technique et méthodologie agile.",
      en: 'Led a team of six on survey and insurance brokerage applications: planning, code reviews, technical strategy and an agile methodology.',
    },
    tags: ['Management', 'Agile / Scrum', 'PHP'],
  },
  {
    when: { fr: 'Février 2018 – octobre 2022', en: 'February 2018 – October 2022' },
    title: { fr: 'Développeur Back-end PHP / WordPress', en: 'PHP / WordPress Back-end Developer' },
    org: 'Orion Origin · Cotonou',
    text: {
      fr: "Plugins et thèmes WordPress en équipe agile : module WooCommerce de personnalisation de t-shirts, gestion de licences, module de facturation pour un produit de gestion de colis. Support technique et spécifications.",
      en: 'WordPress plugins and themes in an agile team: WooCommerce t-shirt customisation module, licence management, and an invoicing module for a parcel-management product. Technical support and specifications.',
    },
    tags: ['PHP', 'WordPress', 'WooCommerce', 'jQuery'],
  },
  {
    when: { fr: 'Mai 2016 – novembre 2018', en: 'May 2016 – November 2018' },
    title: { fr: 'Administrateur système / Développeur Web', en: 'System Administrator / Web Developer' },
    org: { fr: "Agence Nationale pour la Promotion de l'Emploi · Cotonou", en: 'National Agency for Employment Promotion · Cotonou' },
    text: {
      fr: "Parc informatique, serveurs Linux et serveur web, authentification unique (SSO), plateforme de statistiques sur PostgreSQL, déploiement et maintenance des applications métiers.",
      en: "IT equipment, Linux servers and web server, single sign-on (SSO), a statistics platform on PostgreSQL, and deployment and maintenance of business applications.",
    },
    tags: ['Linux', 'SSO', 'PostgreSQL'],
  },
]

export const EDUCATION = [
  { when: '2023 – 2025', title: { fr: 'Master en Système Informatique et Logiciel', en: "Master's in Computer Systems and Software" }, org: 'ESTAG SC' },
  { when: { fr: 'Octobre 2016 – janvier 2018', en: 'October 2016 – January 2018' }, title: { fr: 'Licence en Système, Réseaux et Sécurité', en: "Bachelor's in Systems, Networks and Security" }, org: "Université du Littoral Côte d'Opale (ULCO) · France" },
  { when: '2014 – 2017', title: { fr: 'Licence en Système Informatique et Logiciel', en: "Bachelor's in Computer Systems and Software" }, org: { fr: "ESGIS · Cotonou, diplôme délivré par l'État béninois", en: 'ESGIS · Cotonou, state-recognised diploma' } },
  { when: '2014 – 2015', title: { fr: 'BTS en Informatique de Gestion', en: 'Higher Technician Diploma (BTS) in Business Computing' }, org: 'ESGIS · Cotonou' },
  { when: { fr: 'Octobre 2011 – juin 2014', en: 'October 2011 – June 2014' }, title: { fr: 'Baccalauréat en Électronique (F2)', en: 'Baccalaureate in Electronics (F2)' }, org: 'Lycée Technique et Professionnel de Kpondéhou · Cotonou' },
]

export const CERTS = [
  {
    kind: 'Anthropic',
    title: { fr: 'Claude Academy', en: 'Claude Academy' },
    text: { fr: "Certification sur l'utilisation de Claude et des assistants IA, obtenue via la Claude Academy d'Anthropic.", en: "Certification in working with Claude and AI assistants, earned through Anthropic's Claude Academy." },
  },
  {
    kind: { fr: 'Cybersécurité', en: 'Cybersecurity' },
    title: { fr: 'Kaspersky ASAP', en: 'Kaspersky ASAP' },
    text: { fr: 'Certification de la plateforme Kaspersky Automated Security Awareness Platform (ASAP) : bonnes pratiques de sécurité et sensibilisation aux cyber-risques.', en: 'Certification from the Kaspersky Automated Security Awareness Platform (ASAP): good security practices and cyber-risk awareness.' },
  },
  {
    kind: { fr: 'Formation', en: 'Education' },
    title: { fr: 'Certification OpenClassrooms', en: 'OpenClassrooms certification' },
    text: { fr: "Certification obtenue sur OpenClassrooms, plateforme où j'ai aussi été mentor Développement Web et PHP / Symfony de 2021 à 2023.", en: 'Certification earned on OpenClassrooms, where I was also a Web Development and PHP / Symfony mentor from 2021 to 2023.' },
  },
]

export const PROJECTS = [
  {
    name: 'Mes Épreuves',
    kind: { fr: 'Plateforme · Laravel + React', en: 'Platform · Laravel + React' },
    text: { fr: "Banque d'épreuves en ligne accessible hors connexion pour apprenants, parents, professeurs et établissements. API REST Laravel 13, dashboard Inertia + React + shadcn/ui, application mobile React Native / Expo.", en: 'Online exam bank that works offline, for learners, parents, teachers and schools. Laravel 13 REST API, Inertia + React + shadcn/ui dashboard, React Native / Expo mobile app.' },
    links: [['Backend', 'https://github.com/Iso-Doss/mes-epreuves'], ['Mobile', 'https://github.com/Iso-Doss/mes-epreuves-mobile']],
    stack: ['Laravel', 'React', 'Expo'],
  },
  {
    name: 'VieFacile',
    kind: { fr: 'Plateforme · Laravel + React', en: 'Platform · Laravel + React' },
    text: { fr: 'Services du quotidien : réabonnements, factures, transferts, réservations, assurances et immobilier, avec comptes virtuels, commissions et parrainage. Refonte Symfony + Phalcon vers Laravel 13, Inertia, React 19 et TypeScript.', en: 'Everyday services: renewals, bills, transfers, bookings, insurance and real estate, with virtual accounts, commissions and referrals. Rebuilt from Symfony + Phalcon into Laravel 13, Inertia, React 19 and TypeScript.' },
    links: [['Code', 'https://github.com/Iso-Doss/viefacile']],
    stack: ['Laravel', 'React 19', 'TypeScript'],
  },
  {
    name: 'SIGES — CFP Le Savoir-Faire',
    kind: { fr: 'Gestion scolaire · Laravel', en: 'School management · Laravel' },
    text: { fr: "Système d'information et de gestion d'établissement scolaire : inscriptions, filières, paiements, professeurs, brochures et grilles d'information générées.", en: 'School information and management system: enrolment, programmes, payments, teachers, and generated information brochures and grids.' },
    links: [['SIGES', 'https://github.com/Iso-Doss/siges'], ['CFP', 'https://github.com/Iso-Doss/siges-cfp-le-savoir-faire']],
    stack: ['Laravel', 'PHP'],
  },
  {
    name: 'Laravel Meridian',
    kind: { fr: 'Open source · Package Laravel', en: 'Open source · Laravel package' },
    text: { fr: "Équivalent de Horizon pour les files d'attente en base de données : tableau de bord, métriques et supervisors à mise à l'échelle automatique, sans Redis. UI React ou Blade, mode sombre, anglais et français.", en: 'A Horizon equivalent for database queues: dashboard, metrics and auto-scaling supervisors, no Redis needed. React or Blade UI, dark mode, English and French.' },
    links: [['GitHub', 'https://github.com/Iso-Doss/laravel-meridian']],
    stack: ['Laravel', 'React', 'Open source'],
  },
  {
    name: 'DAVEM',
    kind: { fr: 'Identité & site vitrine · React', en: 'Brand identity & showcase site · React' },
    text: { fr: 'Identité visuelle (logos SVG, charte graphique) et site vitrine pour une entreprise de communication, interprétation, événementiel, logistique et hébergement.', en: 'Visual identity (SVG logos, brand guidelines) and showcase website for a communication, interpreting, events, logistics and accommodation company.' },
    links: [['Site', 'https://davem-cotonou.netlify.app'], ['Charte', 'https://iso-doss.github.io/davem/charte/'], ['Code', 'https://github.com/Iso-Doss/davem']],
    stack: ['React', 'Vite', 'SVG'],
  },
  {
    name: 'Turning Point Church International',
    kind: { fr: 'Site vitrine · React + Vite', en: 'Showcase site · React + Vite' },
    text: { fr: 'Site vitrine bilingue (français / anglais) pour une église présente à Cotonou et Lomé, avec modes clair et sombre, galerie, documents à télécharger et section messages.', en: 'Bilingual (French / English) showcase website for a church with sites in Cotonou and Lomé, with light and dark modes, a gallery, downloadable documents and a messages section.' },
    links: [['Site', 'https://iso-doss.github.io/turning-point-church-international/'], ['Code', 'https://github.com/Iso-Doss/turning-point-church-international']],
    stack: ['React', 'Vite'],
  },
  {
    name: 'Bloom Insurance',
    kind: { fr: 'Assurance · PHP', en: 'Insurance · PHP' },
    text: { fr: "Applications de sondage et de courtage en assurance, développées avec une équipe de six personnes que j'ai dirigée.", en: 'Survey and insurance brokerage applications, built with a team of six that I led.' },
    links: [['Code', 'https://github.com/Iso-Doss/bloom-insurance']],
    stack: ['PHP'],
  },
  {
    name: { fr: 'Allada — créateur de t-shirts', en: 'Allada — t-shirt designer' },
    kind: 'WordPress · WooCommerce',
    text: { fr: 'Module WooCommerce de personnalisation de t-shirts en ligne, réalisé chez Orion Origin, avec gestion de licences et module de facturation pour un produit de gestion de colis.', en: 'WooCommerce module for online t-shirt customisation, built at Orion Origin, along with licence management and an invoicing module for a parcel-management product.' },
    links: [[{ fr: 'Voir le produit', en: 'See the product' }, 'https://designersuiteforwp.com/allada-woocommerce-custom-t-shirt-designer/features/']],
    stack: ['WordPress', 'WooCommerce'],
  },
  {
    name: 'Africa Express Cargo',
    kind: { fr: 'Logistique · Laravel', en: 'Logistics · Laravel' },
    text: { fr: 'Application web de gestion pour une activité de fret et de cargo, construite avec Laravel et Blade.', en: 'Web management application for a freight and cargo business, built with Laravel and Blade.' },
    links: [['Code', 'https://github.com/Iso-Doss/africa-express-cargo']],
    stack: ['Laravel', 'Blade'],
  },
]

export const TOOLS = [
  { group: 'Back-end', items: ['PHP 8', 'Laravel', 'Symfony', 'Phalcon', 'Node.js', 'Express', 'Java / Spring Boot', 'API REST', 'Swagger'] },
  { group: { fr: 'Front-end & mobile', en: 'Front-end & mobile' }, items: ['React', 'TypeScript', 'Inertia', 'Vue.js', 'Tailwind CSS', 'shadcn/ui', 'Bootstrap', 'React Native / Expo'] },
  { group: 'CMS', items: ['WordPress', 'WooCommerce', 'Elementor', 'WPBakery'] },
  { group: { fr: 'Données', en: 'Data' }, items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Supabase'] },
  { group: 'DevOps', items: ['Linux', 'Docker', 'Shell', 'Git / GitHub', 'Netlify', 'GitHub Pages', 'Laravel Herd'] },
  { group: { fr: 'Qualité & méthode', en: 'Quality & method' }, items: ['Pest', 'PHPUnit', 'JUnit', 'Larastan', 'Cypress', 'Scrum', 'Jira', 'UML', 'MVC'] },
  { group: { fr: 'Assistants & design', en: 'Assistants & design' }, items: ['Claude Code', 'Figma', 'Canva'] },
]
