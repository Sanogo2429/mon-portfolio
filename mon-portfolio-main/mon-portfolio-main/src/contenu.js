// Tout le contenu du site est ici : pour changer un texte, une image ou un lien, c'est le seul fichier à toucher.

export const CV = '/cv_Mohamed_Ismael_Sanogo.pdf';
export const EMAIL = 'sanogomohamedismael47@gmail.com';
export const LINKEDIN = 'https://linkedin.com/in/mohamed-ismael-sanogo';
export const GITHUB = 'https://github.com/Sanogo2429';
export const FORMULAIRE = 'https://formspree.io/f/mbdrlpdn';

export const INFOS = [
  ['Je cherche', 'Un stage, ou une alternance de 12 mois en apprentissage'],
  ['Rythme', '2 semaines à l’école, 2 semaines en entreprise'],
  ['Formation', 'Bachelor Informatique 3e année, EPSI Paris – Courbevoie'],
  ['Où', 'Argenteuil, mobile partout en France'],
];

// fond : couleur de la scène derrière les captures, reprise de l'identité de chaque projet
export const PROJETS = [
  {
    id: 'projet-factures',
    info: 'En ligne',
    fond: '#FFD21F',
    titre: 'Assistant factures',
    accroche: 'Repérer les erreurs avant de payer.',
    texte: "Dans une petite entreprise, quelqu'un recopie chaque facture à la main. Des erreurs passent : facture payée deux fois, total faux, mauvais montant. L'application lit la facture, la compare au bon de commande et explique ce qui cloche. Un humain vérifie, décide, puis exporte vers Excel.",
    role: "J'ai défini le besoin, les règles d'alerte et l'architecture, puis piloté le développement jusqu'à la mise en ligne.",
    outils: '.NET 9, ASP.NET Core, EF Core, PostgreSQL, React, TypeScript, Docker',
    vues: [
      { src: '/factures-liste.webp', titre: 'Les factures à vérifier' },
      { src: '/factures-detail.webp', titre: "L'erreur est expliquée sous le champ concerné" },
      { src: '/factures-telephone.webp', titre: 'La même chose sur téléphone' },
    ],
    liens: [
      { nom: 'Essayer la démo', url: 'https://assistant-factures.vercel.app', fort: true },
      { nom: 'Voir le code', url: `${GITHUB}/assistant-factures` },
    ],
    note: 'Factures fictives. Le premier chargement peut prendre une minute.',
  },
  {
    id: 'projet-dscovoit',
    info: 'En développement',
    fond: '#0F2942',
    titre: 'DS Covoit',
    accroche: "Le covoiturage pensé pour la Côte d'Ivoire.",
    texte: "Une application mobile pour voyager entre villes ivoiriennes au juste prix. On cherche un trajet, on réserve, on suit la voiture en direct sur la carte et on note le conducteur. Les prix sont en FCFA et l'application parle français et anglais.",
    role: "Projet mené à deux, de l'idée à l'application : parcours passager et conducteur, identité visuelle, API et application mobile.",
    outils: 'React Native, Expo, TypeScript, ASP.NET Core 8, PostgreSQL',
    vues: [
      { src: '/dscovoit-ecrans.webp', titre: 'Accueil, recherche et résultats' },
      { src: '/dscovoit-2.webp', titre: 'Rechercher un trajet' },
      { src: '/dscovoit-3.webp', titre: 'Les trajets trouvés' },
    ],
    note: "En développement. Trajets et conducteurs d'exemple. Photos d'Abidjan et de Yamoussoukro : Citizen59 (CC BY 3.0) et jbdodane (CC BY 2.0), Wikimedia Commons.",
  },
  {
    id: 'projet-ismoc',
    info: 'En ligne',
    fond: '#C9D2DA',
    titre: 'IsMoc Studio',
    accroche: "La plateforme de l'agence que j'ai cofondée.",
    texte: "Le client décrit son projet, suit son avancement, échange par messagerie et retrouve ses factures au même endroit. Un module « Studio IA » l'aide à donner forme à son idée avant le premier rendez-vous.",
    role: 'Stratégie et conception, puis réalisation : front sur Vercel, API REST sur Render, base PostgreSQL migrée vers Supabase.',
    outils: 'React, TypeScript, API REST, PostgreSQL, Supabase',
    vues: [{ src: '/ismoc-accueil.webp', titre: "La page d'accueil" }],
    liens: [
      { nom: 'Visiter le site', url: 'https://ismoc-studio-front.vercel.app/', fort: true },
      { nom: 'Voir le code', url: `${GITHUB}/ismoc-studio-front` },
    ],
  },
];

export const PROJETS_ECOLE = [
  {
    id: 'projet-serre',
    info: '3e place',
    fond: '#12261F',
    titre: 'Serre Connect',
    accroche: 'Une serre qui arrose seule, pour une mission spatiale.',
    texte: "Des capteurs mesurent l'humidité du sol et la température. Une pompe et un ventilateur réagissent, plante par plante. Les mesures sont enregistrées et affichées en graphiques dans une interface de supervision. Troisième place au workshop « Horizon 2080 » de l'EPSI.",
    role: "Travail en équipe sur toute la chaîne : ESP32 et relais, Raspberry Pi pour les données, interface de supervision.",
    outils: 'ESP32, Raspberry Pi, MongoDB, C++',
    vues: [{ src: '/voyage/serre-m.webp', titre: "Photo d'illustration : plantes cultivées dans la Station spatiale (NASA)" }],
    liens: [{ nom: 'Voir le code', url: `${GITHUB}/Workshop2026-B3-code` }],
    note: "La photo vient de la NASA. Ce n'est pas notre maquette.",
  },
  {
    id: 'projet-safeschool',
    info: 'Chef de projet',
    fond: '#C9D2DA',
    titre: 'SafeSchool',
    accroche: 'Se former contre le harcèlement scolaire.',
    texte: "Une plateforme de formation sur le harcèlement et le cyberharcèlement : supports à lire, vidéo de résumé, puis quiz pour valider ce qu'on a appris.",
    role: "Chef de projet : objectifs, user stories, points d'équipe quotidiens, choix techniques et médiation.",
    outils: 'E-learning, Scrum, web',
    vues: [
      { src: '/s.webp', titre: 'Le choix des formations' },
      { src: '/S3.webp', titre: 'Mes parcours et certificats' },
      { src: '/s4.webp', titre: "Le détail d'un cours" },
    ],
    liens: [
      { nom: 'Code du front', url: `${GITHUB}/safeschool-front` },
      { nom: 'Code du back', url: `${GITHUB}/safeschool` },
    ],
  },
  {
    id: 'projet-cookify',
    info: 'TechDays ESIEA',
    fond: '#E7ECE4',
    titre: 'Cookify',
    accroche: 'Cuisiner avec ce qu’on a dans le placard.',
    texte: 'On coche ses ingrédients, le site propose des recettes. On peut aussi explorer les plats par pays et jouer à un quiz culinaire. Projet présenté aux TechDays de l’ESIEA.',
    role: "Modèle MVC, routage, sécurité des formulaires, requêtes SQL et scripts du quiz.",
    outils: 'PHP natif, MVC, MySQL, JavaScript',
    vues: [
      { src: '/cookifyphoto.webp', titre: 'Présentation du projet' },
      { src: '/pageacceuilcookify.webp', titre: 'Accueil' },
      { src: '/pageinscriptioncookify.webp', titre: 'Inscription' },
      { src: '/pageprofilcookify.webp', titre: 'Profil' },
      { src: '/recettepayscookify.webp', titre: 'Cuisines du monde' },
      { src: '/selectionmenucookify.webp', titre: 'Choix des menus' },
      { src: '/menudescriptioncookify.webp', titre: 'Fiche recette' },
      { src: '/cuisinothequecookify.webp', titre: 'Cuisinothèque' },
      { src: '/jeuxcookify.webp', titre: 'Quiz' },
      { type: 'video', src: '/videocookify.mp4', titre: 'Démo en vidéo' },
    ],
    liens: [{ nom: 'Voir le code', url: `${GITHUB}/cookify` }],
  },
  {
    id: 'projet-gaia',
    info: 'TechDays ESIEA',
    fond: '#12261F',
    titre: 'Gaïa',
    accroche: 'La première serre, version ESIEA.',
    texte: "Température, humidité, lumière : la serre mesure, décide et arrose. Une application de bureau affiche tout en temps réel. Projet présenté aux TechDays.",
    role: 'Programmation des cartes Arduino, étalonnage des capteurs et liaison avec l’application.',
    outils: 'Arduino, C++, C#, WPF, MySQL',
    vues: [
      { type: 'video', src: '/gaiaprojet1.mp4', titre: "L'équipe présente le projet" },
      { type: 'video', src: '/gaiaprojet.mp4', titre: 'Démo du système et des capteurs' },
      { src: '/imagegaia.webp', titre: 'Sur notre stand à l’ESIEA' },
    ],
    liens: [{ nom: 'Voir le code', url: `${GITHUB}/Gaia` }],
  },
  {
    id: 'projet-biblio',
    info: 'Projet solo',
    fond: '#C9D2DA',
    titre: 'Gestion de bibliothèque',
    court: 'Bibliothèque',
    accroche: 'Livres, adhérents et emprunts, au propre.',
    texte: 'Une API REST sécurisée et un client React, bien séparés. Projet personnel, conçu et développé seul.',
    role: 'Clean Architecture, endpoints des livres et des adhérents, jetons JWT et client React.',
    outils: 'ASP.NET Core, Entity Framework, React, JWT',
    vues: [
      { src: '/imageprojetbiblio.webp', titre: 'Tableau de bord' },
      { src: '/imagebiblio1.webp', titre: "Formulaire d'ajout" },
    ],
    liens: [{ nom: 'Voir le code', url: `${GITHUB}/gestion-de-biblioth-que` }],
  },
];

export const METHODE = [
  ['Cadrer', 'Je pars du problème réel. On fixe des objectifs mesurables et on écrit ce que l’outil doit faire, et ce qu’il ne fera pas.'],
  ['Découper', 'Le besoin devient des user stories, rangées par priorité dans Jira et livrées par sprints courts.'],
  ['Construire', "J'avance par petites étapes relues en équipe, avec un code séparé en couches claires."],
  ['Vérifier', 'Tests unitaires et d’intégration, puis mise en ligne. Chaque sprint finit par ce qu’on améliore au suivant.'],
];

export const SAVOIRS = [
  ['Interfaces', 'React, TypeScript, JavaScript, React Native, Tailwind, HTML et CSS'],
  ['API et serveurs', 'C#, ASP.NET Core, Java, PHP, API REST, MVC et MVVM'],
  ['Données', 'PostgreSQL, MySQL, MongoDB, Supabase, Entity Framework'],
  ['Objets connectés', 'ESP32, Arduino, Raspberry Pi, C++, capteurs et relais'],
  ['Mise en ligne', 'Docker, Vercel, Render, Git, GitHub et GitLab'],
  ['En apprentissage', 'Python et machine learning'],
];

const logo = (nom, fichier) => ({ nom, icone: `/logos/${fichier}.svg` });
export const LOGOS_CODE = [
  logo('C#', 'csharp'), logo('.NET Core', 'dotnetcore'), logo('React', 'react'), logo('TypeScript', 'typescript'), logo('JavaScript', 'javascript'),
  logo('Java', 'java'), logo('PHP', 'php'), logo('Python', 'python'), logo('Docker', 'docker'), logo('MySQL', 'mysql'), logo('PostgreSQL', 'postgresql'),
  logo('MongoDB', 'mongodb'), logo('Arduino', 'arduino'), logo('Tailwind', 'tailwindcss'),
];
export const LOGOS_EQUIPE = [
  logo('Jira', 'jira'), logo('GitHub', 'github'), logo('GitLab', 'gitlab'), logo('Figma', 'figma'), logo('Trello', 'trello'), logo('Slack', 'slack'), logo('Notion', 'notion'),
];

export const PARCOURS = [
  ['2026 – 2027', 'Bachelor Informatique, 3e année', 'EPSI, Paris – Courbevoie', 'Développement full stack, tests, Docker, bases de données, machine learning et projets en équipe.'],
  ['2025 – 2026', 'Agent de sûreté aéroportuaire', 'Aéroport Paris-CDG, les week-ends', 'Contrôle de sécurité et flux de passagers. Rigueur, vigilance et sang-froid, de mai 2025 à septembre 2026.'],
  ['2024 – 2026', 'Bachelor Informatique, 1re et 2e années', 'ESIEA', 'Programmation orientée objet, développement web, bases de données et objets connectés. Chef de projet sur SafeSchool.'],
  ['Depuis 2024', 'Bénévole', 'Association Marie Charity', 'Distribution de repas, gestion des stocks et coordination des équipes sur le terrain.'],
  ['Avant 2024', 'Mathématiques, physique, chimie et technologie', 'Université Félix Houphouët-Boigny, Cocody, Abidjan', 'Mes premières années d’université, avant de venir en France. Une base scientifique qui me sert encore pour coder.'],
  ['2022', 'Baccalauréat scientifique', 'Abidjan, Côte d’Ivoire', ''],
];

// Les portes de l'aéroport : elles servent au menu et aux titres
export const PORTES = [
  ['A', 'Profil', '#profil'],
  ['B', 'Projets', '#projets'],
  ['C', 'Savoir-faire', '#savoirs'],
  ['D', 'Parcours', '#parcours'],
  ['E', 'Mon univers', '#univers'],
  ['F', 'Contact', '#contact'],
];

// Le panneau d'orientation, sous le profil
export const CHEMINS = [
  ['B', 'Vous voulez du concret ?', 'Mes projets, en images', '#projets'],
  ['C', 'Vous êtes de la technique ?', 'Mes outils et ma méthode', '#savoirs'],
  ['D', 'Vous recrutez ?', 'Mon parcours et mon CV', '#parcours'],
  ['E', 'Vous voulez me connaître ?', 'Ma vie hors du code', '#univers'],
];

// Ce qui me fait avancer en dehors du code : une photo par hublot
export const PASSIONS = [
  ['Musculation', 'Ma première source d’inspiration', '/univers-sport.webp', 'Des haltères dans une salle de sport'],
  ['Football', 'Ici, le stade d’Ebimpé pendant la CAN, près d’Abidjan', '/univers-football.webp', 'Cérémonie de la CAN au stade Alassane Ouattara d’Ebimpé'],
  ['Musique', 'Et vous, vous écoutez quoi ?', '/univers-musique.webp', 'Un casque audio'],
  ['Lecture', 'Surtout du développement personnel', '/univers-lecture.webp', 'Un livre ouvert et une tasse de café'],
  ['Voyages', 'D’Abidjan à Paris, pour commencer', '/univers-voyages.webp', 'L’aile d’un avion au-dessus des nuages'],
];

// Auteurs des photos (licences libres, attribution obligatoire)
const CC = 'https://creativecommons.org/licenses/';
const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
export const CREDITS = [
  { sujet: 'Pont Alassane Ouattara', auteur: 'Edison McCullen', licence: 'CC BY 4.0', licenceUrl: `${CC}by/4.0/`, url: `${COMMONS}Pont_Alassane_Dramane_Ouattara_%E2%80%93_Abidjan.jpg` },
  { sujet: 'Le Plateau depuis le pont', auteur: 'Edison McCullen', licence: 'CC BY 4.0', licenceUrl: `${CC}by/4.0/`, url: `${COMMONS}Pont_ADO_%E2%80%93_Abidjan.jpg` },
  { sujet: 'Haltères', auteur: 'Shixart1985', licence: 'CC BY 2.0', licenceUrl: `${CC}by/2.0/`, url: `${COMMONS}A_close-up_view_of_a_set_of_heavy_dumbbells.jpg` },
  { sujet: 'Stade d’Ebimpé', auteur: 'AZIMIE', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', url: `${COMMONS}Stade_Alassane_Ouattara_d%27Ebimp%C3%A9_2.jpg` },
  { sujet: 'Casque', auteur: 'Marcus-richardson', licence: 'CC BY 4.0', licenceUrl: `${CC}by/4.0/`, url: `${COMMONS}Black_brown_headphones_wired.jpg` },
  { sujet: 'Livre', auteur: 'freestocks.org', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', url: `${COMMONS}Open_book_(26421751605).jpg` },
  { sujet: 'Aile d’avion', auteur: 'Salwa Farwaneh Dameh', licence: 'CC0', licenceUrl: 'https://creativecommons.org/publicdomain/zero/1.0/', url: `${COMMONS}Sunset_view_from_an_airplane_window_above_the_clouds.jpg` },
  { sujet: 'Paris', auteur: 'Getfunky Paris', licence: 'CC BY 2.0', licenceUrl: `${CC}by/2.0/`, url: `${COMMONS}Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg` },
  { sujet: 'Roissy', auteur: 'Matti Blume', licence: 'CC BY-SA 4.0', licenceUrl: `${CC}by-sa/4.0/`, url: `${COMMONS}Jet_bridge,_Paris-Charles_de_Gaulle_Airport,_Roissy_(SIAE2156).jpg` },
  { sujet: 'La Défense', auteur: 'Dimitri Destugues', licence: 'CC BY-SA 3.0', licenceUrl: `${CC}by-sa/3.0/`, url: `${COMMONS}Panorama_La_D%C3%A9fense.jpg` },
];
