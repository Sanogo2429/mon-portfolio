import { Receipt, Car, Briefcase, Sprout } from 'lucide-react';

// Projets ajoutés en 2026 : pour en ajouter un, il suffit de copier un bloc
export const newProjects = [
  {
    icon: Receipt,
    tag: 'Web Fullstack & Factures',
    title: 'Assistant Factures – Contrôle des factures fournisseurs',
    text: "Application web qui lit les factures d'une PME, les compare aux bons de commande et signale les erreurs : doublon, total faux, mauvais montant. Chaque alerte est expliquée, et un humain vérifie et valide avant l'export vers Excel.",
    role: "Définition du besoin, des règles d'alerte et de l'architecture, puis pilotage du développement jusqu'à la mise en ligne.",
    stack: ['.NET 9', 'ASP.NET Core', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    slides: [
      { src: '/factures-liste.webp', title: '1. Les factures à vérifier' },
      { src: '/factures-detail.webp', title: "2. L'erreur expliquée" },
      { src: '/factures-telephone.webp', title: '3. Sur téléphone' },
    ],
    links: [
      { label: 'Démo en ligne', url: 'https://assistant-factures.vercel.app' },
      { label: 'Code source', url: 'https://github.com/Sanogo2429/assistant-factures', github: true },
    ],
    note: 'Factures fictives. La démo peut mettre une minute à démarrer.',
  },
  {
    icon: Car,
    tag: 'Application Mobile',
    title: "DS Covoit – Covoiturage en Côte d'Ivoire",
    text: "Application mobile de covoiturage entre villes ivoiriennes, en cours de développement. Recherche et réservation de trajets, suivi de la voiture en direct sur la carte, notation du conducteur. Les prix sont en FCFA et l'application est en français et en anglais.",
    role: "Projet mené à deux, de l'idée à l'application : parcours passager et conducteur, identité visuelle, API et application mobile.",
    stack: ['React Native', 'Expo', 'TypeScript', 'ASP.NET Core', 'PostgreSQL'],
    slides: [
      { src: '/dscovoit-ecrans.webp', title: '1. Accueil, recherche et résultats' },
      { src: '/dscovoit-2.webp', title: '2. Rechercher un trajet' },
      { src: '/dscovoit-3.webp', title: '3. Les trajets trouvés' },
    ],
    links: [],
    note: 'En développement. Photos dans l’appli : Citizen59 (CC BY 3.0) et jbdodane (CC BY 2.0), Wikimedia Commons.',
  },
  {
    icon: Briefcase,
    tag: 'Entrepreneuriat',
    title: 'IsMoc Studio – Plateforme de mon agence tech',
    text: "Site et espace client de l'agence que j'ai cofondée avec Moctar. Le client décrit son projet, suit son avancement, échange par messagerie et retrouve ses factures. Un module « Studio IA » l'aide à donner forme à son idée.",
    role: 'Stratégie et conception de la plateforme, mise en ligne et migration de la base PostgreSQL vers Supabase.',
    stack: ['React', 'TypeScript', 'API REST', 'PostgreSQL', 'Supabase'],
    slides: [{ src: '/ismoc-accueil.webp', title: "La page d'accueil" }],
    links: [
      { label: 'Voir le site', url: 'https://ismoc-studio-front.vercel.app/' },
      { label: 'Code source', url: 'https://github.com/Sanogo2429/ismoc-studio-front', github: true },
    ],
  },
  {
    icon: Sprout,
    tag: 'IoT & Embarqué',
    title: 'Serre Connect – Serre pour mission spatiale',
    text: "Serre automatisée qui arrose chaque plante selon ses besoins, réalisée pendant le workshop « Horizon 2080 » de l'EPSI. Des capteurs mesurent l'humidité et la température, une pompe et un ventilateur réagissent, et les mesures s'affichent en graphiques. Projet classé 3e.",
    role: "Travail en équipe sur toute la chaîne : ESP32 et relais, Raspberry Pi pour les données, interface de supervision.",
    stack: ['ESP32', 'Raspberry Pi', 'MongoDB', 'C++', 'IoT'],
    slides: [{ src: '/serre-nasa.webp', title: "Photo d'illustration (NASA)" }],
    links: [{ label: 'Code source', url: 'https://github.com/Sanogo2429/Workshop2026-B3-code', github: true }],
  },
];
