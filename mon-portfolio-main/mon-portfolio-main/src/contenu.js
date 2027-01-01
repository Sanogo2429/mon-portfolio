// Tout le contenu du site est ici : pour changer un texte, une image ou un lien, c'est le seul fichier à toucher.

export const CV = '/cv_Mohamed_Ismael_Sanogo.pdf';
export const EMAIL = 'sanogomohamedismael47@gmail.com';
export const LINKEDIN = 'https://linkedin.com/in/mohamed-ismael-sanogo';
export const GITHUB = 'https://github.com/Sanogo2429';
export const FORMULAIRE = 'https://formspree.io/f/mbdrlpdn';

export const PROJETS = [
  {
    id: 'projet-factures',
    titre: 'Assistant factures',
    texte: 'Une appli web qui lit les factures d’une petite entreprise, les compare aux bons de commande et signale les erreurs : doublon, total faux, mauvais montant. C’est toujours un humain qui valide.',
    outils: '.NET, PostgreSQL, React, TypeScript, Docker',
    note: 'Les factures de la démo sont fictives. Elle met environ une minute à démarrer.',
    vues: [
      { src: '/factures-liste.webp', titre: 'Les factures à vérifier' },
      { src: '/factures-detail.webp', titre: "L'erreur est expliquée sous le champ concerné" },
      { src: '/factures-telephone.webp', titre: 'La même chose sur téléphone' },
    ],
    liens: [
      { nom: 'Essayer la démo', url: 'https://assistant-factures.vercel.app' },
      { nom: 'Voir le code', url: `${GITHUB}/assistant-factures` },
    ],
  },
  {
    id: 'projet-dscovoit',
    titre: 'DS Covoit',
    texte: 'Une appli mobile de covoiturage pour la Côte d’Ivoire, que je développe à deux. On réserve un trajet, on suit la voiture sur la carte, et les prix sont en FCFA. Elle est encore en développement.',
    outils: 'React Native, Expo, ASP.NET Core, PostgreSQL',
    note: 'Photos dans l’appli : Citizen59 (CC BY 3.0) et jbdodane (CC BY 2.0), Wikimedia Commons.',
    vues: [
      { src: '/dscovoit-ecrans.webp', titre: 'Accueil, recherche et résultats' },
      { src: '/dscovoit-2.webp', titre: 'Rechercher un trajet' },
      { src: '/dscovoit-3.webp', titre: 'Les trajets trouvés' },
    ],
    liens: [],
  },
  {
    id: 'projet-ismoc',
    titre: 'IsMoc Studio',
    texte: 'Le site de la petite agence que j’ai créée avec Moctar. Les clients y décrivent leur projet, suivent l’avancement et nous écrivent.',
    outils: 'React, TypeScript, PostgreSQL, Supabase',
    vues: [{ src: '/ismoc-accueil.webp', titre: "La page d'accueil" }],
    liens: [
      { nom: 'Visiter le site', url: 'https://ismoc-studio-front.vercel.app/' },
      { nom: 'Voir le code', url: `${GITHUB}/ismoc-studio-front` },
    ],
  },
];

export const PROJETS_ECOLE = [
  {
    id: 'projet-serre',
    titre: 'Serre Connect',
    texte: 'Une serre qui arrose toute seule, faite en équipe pendant un workshop à l’EPSI. On a fini 3e.',
    outils: 'ESP32, Raspberry Pi, MongoDB',
    note: 'Photo d’illustration : NASA.',
    vues: [{ src: '/voyage/serre-m.webp', titre: "Photo d'illustration : plantes cultivées dans la Station spatiale (NASA)" }],
    liens: [{ nom: 'Voir le code', url: `${GITHUB}/Workshop2026-B3-code` }],
  },
  {
    id: 'projet-safeschool',
    titre: 'SafeSchool',
    texte: 'Une plateforme pour se former contre le harcèlement scolaire. J’étais chef de projet.',
    outils: 'ASP.NET Core, React, Scrum',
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
    titre: 'Cookify',
    texte: 'On coche ce qu’on a dans le placard, le site propose des recettes. Présenté aux TechDays de l’ESIEA.',
    outils: 'PHP, MySQL, JavaScript',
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
    titre: 'Gaïa',
    texte: 'Ma première serre automatique, avec une appli de bureau pour lire les capteurs.',
    outils: 'Arduino, C++, C#, MySQL',
    vues: [
      { type: 'video', src: '/gaiaprojet1.mp4', titre: "L'équipe présente le projet" },
      { type: 'video', src: '/gaiaprojet.mp4', titre: 'Démo du système et des capteurs' },
      { src: '/imagegaia.webp', cadrage: '50% 75%', titre: 'Sur notre stand à l’ESIEA' },
    ],
    liens: [{ nom: 'Voir le code', url: `${GITHUB}/Gaia` }],
  },
  {
    id: 'projet-biblio',
    titre: 'Gestion de bibliothèque',
    texte: 'Livres, adhérents et emprunts. Un projet que j’ai fait seul pour m’entraîner.',
    outils: 'ASP.NET Core, React',
    vues: [
      { src: '/imageprojetbiblio.webp', titre: 'Tableau de bord' },
      { src: '/imagebiblio1.webp', titre: "Formulaire d'ajout" },
    ],
    liens: [{ nom: 'Voir le code', url: `${GITHUB}/gestion-de-biblioth-que` }],
  },
];

export const SAVOIRS = [
  ['Web et mobile', 'React, TypeScript, JavaScript, React Native, HTML, CSS'],
  ['Serveur', 'C#, ASP.NET Core, Java, PHP'],
  ['Données', 'PostgreSQL, MySQL, MongoDB'],
  ['Objets connectés', 'ESP32, Arduino, Raspberry Pi, C++'],
  ['Au quotidien', 'Git, Docker, Jira, Figma'],
  ['J’apprends', 'Python, machine learning'],
];

export const PARCOURS = [
  ['2026 – 2027', 'Bachelor Informatique, 3e année', 'EPSI, Courbevoie'],
  ['2025 – 2026', 'Agent de sûreté, les week-ends', 'Aéroport Paris-Charles-de-Gaulle'],
  ['2024 – 2026', 'Bachelor Informatique, 1re et 2e années', 'ESIEA'],
  ['Depuis 2024', 'Bénévole, distribution de repas', 'Association Marie Charity'],
  ['Avant 2024', 'Maths, physique, chimie et technologie', 'Université Félix Houphouët-Boigny, Abidjan'],
  ['2022', 'Bac scientifique', 'Abidjan'],
];

export const PASSIONS = [
  ['Musculation', '/univers-sport.webp'],
  ['Football', '/univers-football.webp'],
  ['Musique', '/univers-musique.webp'],
  ['Lecture', '/univers-lecture.webp'],
  ['Voyages', '/univers-voyages.webp'],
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
