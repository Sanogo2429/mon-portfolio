// Importation de React et des hooks nécessaires
import React, { useState, useEffect } from 'react';
// Importation des icônes depuis lucide-react
import { 
  Menu, X, Download, ArrowRight, Code, Database, Github, Cpu, Globe, 
  Mail, Send, Linkedin, Sparkles, CheckCircle2, ChevronLeft, 
  ChevronRight as ChevronRightIcon, ShieldAlert, BookOpen, BrainCircuit, 
  PenTool, Layers, Terminal, Target, Users, CheckSquare, BarChart3, 
  Clock, ShieldCheck, Video, Layout, ReceiptText, Car, Sprout
} from 'lucide-react';
import Voyage from './voyage/Voyage.jsx';
import CarteProjet from './CarteProjet.jsx';

const CV = '/cv_Mohamed_Ismael_Sanogo.pdf';
const EMAIL = 'sanogomohamedismael47@gmail.com';
const FORMULAIRE = 'https://formspree.io/f/mbdrlpdn';

// Auteurs des photos utilisées dans le voyage (licences libres, attribution obligatoire)
const CC = 'https://creativecommons.org/licenses/';
const COMMONS = 'https://commons.wikimedia.org/wiki/File:';
const CREDITS = [
  { sujet: 'Le Plateau de nuit', auteur: 'Edison McCullen', licence: 'CC BY 4.0', licenceUrl: `${CC}by/4.0/`, url: `${COMMONS}Le_Plateau_depuis_le_Pont_ADO_%E2%80%93_Abidjan.jpg` },
  { sujet: 'Pont de Gaulle', auteur: 'abdallahh', licence: 'CC BY 2.0', licenceUrl: `${CC}by/2.0/`, url: `${COMMONS}Pont_de_Gaulle_(23957348477).jpg` },
  { sujet: 'Paris', auteur: 'Getfunky Paris', licence: 'CC BY 2.0', licenceUrl: `${CC}by/2.0/`, url: `${COMMONS}Eiffel_Tower_and_Pont_Alexandre_III_at_night.jpg` },
  { sujet: 'Roissy', auteur: 'Matti Blume', licence: 'CC BY-SA 4.0', licenceUrl: `${CC}by-sa/4.0/`, url: `${COMMONS}Jet_bridge,_Paris-Charles_de_Gaulle_Airport,_Roissy_(SIAE2156).jpg` },
  { sujet: 'La Défense', auteur: 'Dimitri Destugues', licence: 'CC BY-SA 3.0', licenceUrl: `${CC}by-sa/3.0/`, url: `${COMMONS}Panorama_La_D%C3%A9fense.jpg` },
];

// Projets récents
const PROJETS_RECENTS = [
  {
    id: 'projet-factures', icone: ReceiptText, type: 'Full stack · en ligne', bandeau: 'Démo à essayer',
    titre: 'Assistant factures – Fini la double saisie',
    texte: "Une PME recopie ses factures à la main et des erreurs passent : facture payée deux fois, total faux, mauvais montant. L'application lit chaque facture fournisseur, la compare au bon de commande et explique ce qui ne va pas. Un humain vérifie, valide, puis exporte vers Excel.",
    contribution: "J'ai défini le besoin, les règles d'alerte et l'architecture, puis piloté le développement jusqu'à la mise en ligne.",
    tags: ['.NET 9', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'React', 'TypeScript', 'Docker'],
    images: [
      { src: '/factures-liste.webp', titre: '1. Les factures à vérifier' },
      { src: '/factures-detail.webp', titre: "2. L'erreur expliquée sous le champ" },
      { src: '/factures-telephone.webp', titre: '3. Sur téléphone' },
    ],
    liens: [
      { nom: 'Essayer la démo', url: 'https://assistant-factures.vercel.app', demo: true },
      { nom: 'Code source', url: 'https://github.com/Sanogo2429/assistant-factures' },
    ],
    note: 'Factures fictives. Le premier chargement peut prendre une minute.',
  },
  {
    id: 'projet-dscovoit', icone: Car, type: "Mobile · en développement",
    titre: "DS Covoit – Le covoiturage en Côte d'Ivoire",
    texte: "Application mobile pour voyager entre villes ivoiriennes au juste prix : recherche et réservation, publication de trajets, suivi en direct sur la carte, notation, vérification des conducteurs et espace d'administration. En français et en anglais, prix en FCFA.",
    contribution: "Projet mené à deux, de l'idée à l'application : parcours passager et conducteur, identité visuelle, API et application mobile.",
    tags: ['React Native', 'Expo', 'TypeScript', 'ASP.NET Core 8', 'PostgreSQL', 'JWT'],
    images: [
      { src: '/dscovoit-ecrans.webp', titre: '1. Accueil, recherche et résultats' },
      { src: '/dscovoit-2.webp', titre: '2. Rechercher un trajet' },
      { src: '/dscovoit-3.webp', titre: '3. Les trajets trouvés' },
    ],
    note: "Trajets et conducteurs d'exemple. Photos d'Abidjan et de Yamoussoukro : Citizen59 (CC BY 3.0) et jbdodane (CC BY 2.0), Wikimedia Commons.",
  },
  {
    id: 'projet-ismoc', icone: Layout, type: 'Entrepreneuriat · en ligne',
    titre: 'IsMoc Studio – La plateforme de mon agence',
    texte: "Le site et l'espace client de l'agence web que j'ai cofondée. Le client décrit son projet, suit son avancement, échange par messagerie et retrouve ses factures. Un module « Studio IA » l'aide à donner forme à son idée.",
    contribution: "Stratégie et conception, puis réalisation de la plateforme : front sur Vercel, API REST sur Render, base PostgreSQL migrée vers Supabase.",
    tags: ['React', 'TypeScript', 'API REST', 'PostgreSQL', 'Supabase', 'IA'],
    images: [{ src: '/ismoc-accueil.webp', titre: "Page d'accueil" }],
    liens: [
      { nom: 'Voir le site', url: 'https://ismoc-studio-front.vercel.app/', demo: true },
      { nom: 'Code source', url: 'https://github.com/Sanogo2429/ismoc-studio-front' },
    ],
  },
  {
    id: 'projet-serre', icone: Sprout, type: 'IoT · 3e place', bandeau: 'Workshop EPSI 2026',
    titre: 'Serre Connect – Une serre pour mission spatiale',
    texte: "Projet d'équipe du workshop « Horizon 2080 ». La serre arrose chaque plante selon ses besoins grâce à des capteurs d'humidité et de température, une pompe et un ventilateur. Les mesures sont stockées et affichées en graphiques dans une interface de supervision.",
    contribution: "Travail en équipe sur la chaîne complète : ESP32 et relais, Raspberry Pi pour les données, interface de supervision.",
    tags: ['ESP32', 'Raspberry Pi', 'MongoDB', 'Capteurs', 'C++'],
    images: [{ src: '/voyage/serre-m.webp', titre: 'Illustration : plantes dans l’ISS (NASA)' }],
    note: "Photo d'illustration de la NASA : des plantes cultivées dans la Station spatiale internationale. Ce n'est pas notre maquette.",
    liens: [{ nom: 'Code source', url: 'https://github.com/Sanogo2429/Workshop2026-B3-code' }],
  },
];


const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formEtat, setFormEtat] = useState('repos'); // repos | envoi | erreur
  
  // État pour la bulle de bienvenue en bas qui disparaît toute seule
  const [showToast, setShowToast] = useState(true);

  // État pour le zoom d'image ou de vidéo (Modal Lightbox)
  const [zoomedMedia, setZoomedMedia] = useState(null);

  // Diaporamas pour les projets
  const [biblioSlide, setBiblioSlide] = useState(0);
  const [isBiblioPaused, setIsBiblioPaused] = useState(false);

  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const [cookifySlide, setCookifySlide] = useState(0);
  const [isCookifyPaused, setIsCookifyPaused] = useState(false);

  const [safeSchoolSlide, setSafeSchoolSlide] = useState(0);
  const [isSafeSchoolPaused, setIsSafeSchoolPaused] = useState(false);

  // Images du projet Bibliothèque
  const biblioSlides = [
    { src: '/imageprojetbiblio.webp', title: '1. Tableau de bord & Gestion des ouvrages' },
    { src: '/imagebiblio1.webp', title: '2. Formulaire d’ajout & validation' }
  ];

  // Médias du projet Gaïa
  const gaiaSlides = [
    { type: 'video', src: '/gaiaprojet1.mp4', title: '1. Présentation de l’équipe' },
    { type: 'video', src: '/gaiaprojet.mp4', title: '2. Démo du système & capteurs' },
    { type: 'image', src: '/imagegaia.webp', title: '3. Équipe sur le stand ESIEA' }
  ];

 // Médias du projet Cookify (Chemins nettoyés et sécurisés pour Vercel)
  const cookifySlides = [
    { type: 'image', src: '/cookifyphoto.webp', title: '1. Présentation de Cookify' },
    { type: 'image', src: '/pageacceuilcookify.webp', title: '2. Accueil & Découverte' },
    { type: 'image', src: '/pageinscriptioncookify.webp', title: '3. Authentification sécurisée' },
    { type: 'image', src: '/pageprofilcookify.webp', title: '4. Espace Profil Utilisateur' },
    { type: 'image', src: '/recettepayscookify.webp', title: '5. Explorateur de cuisines du monde' },
    { type: 'image', src: '/selectionmenucookify.webp', title: '6. Sélection des menus' },
    { type: 'image', src: '/menudescriptioncookify.webp', title: '7. Fiche détaillée des recettes' },
    { type: 'image', src: '/cuisinothequecookify.webp', title: '8. Cuisinothèque & Ingrédients' }, // Accent retiré (è -> e)
    { type: 'image', src: '/jeuxcookify.webp', title: '9. Quizz & Espace ludique' },
    { type: 'video', src: '/videocookify.mp4', title: '10. Démo dynamique de Cookify' } // Extension convertie/normalisée en .mp4 si besoin
  ];

  // Images du projet SafeSchool (Chemins corrigés)
  const safeSchoolSlides = [
    { src: '/s.webp', title: '1. Accueil & Choix des Formations' },
    { src: '/S3.webp', title: '2. Mes Parcours & Certificats' },
    { src: '/s4.webp', title: '3. Détail du Cours & Modules' }
  ];

  // Effet pour faire disparaître le toast tout seul après 4 secondes
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowToast(false);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  // Défilements automatiques
  useEffect(() => {
    if (isBiblioPaused || zoomedMedia) return;
    const interval = setInterval(() => setBiblioSlide((prev) => (prev + 1) % biblioSlides.length), 5000);
    return () => clearInterval(interval);
  }, [biblioSlides.length, isBiblioPaused, zoomedMedia]);

  useEffect(() => {
    if (isPaused || zoomedMedia) return;
    const interval = setInterval(() => setSlideIndex((prev) => (prev + 1) % gaiaSlides.length), 6000);
    return () => clearInterval(interval);
  }, [gaiaSlides.length, isPaused, zoomedMedia]);

  useEffect(() => {
    if (isCookifyPaused || zoomedMedia) return;
    const interval = setInterval(() => setCookifySlide((prev) => (prev + 1) % cookifySlides.length), 5500);
    return () => clearInterval(interval);
  }, [cookifySlides.length, isCookifyPaused, zoomedMedia]);

  useEffect(() => {
    if (isSafeSchoolPaused || zoomedMedia) return;
    const interval = setInterval(() => setSafeSchoolSlide((prev) => (prev + 1) % safeSchoolSlides.length), 5000);
    return () => clearInterval(interval);
  }, [safeSchoolSlides.length, isSafeSchoolPaused, zoomedMedia]);

  // Envoi réel du message : le succès n'est affiché que si le service l'a bien reçu
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formulaire = e.currentTarget;
    setFormEtat('envoi');
    try {
      const reponse = await fetch(FORMULAIRE, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(formulaire),
      });
      if (!reponse.ok) throw new Error('refus');
      setFormEtat('repos');
      setFormSubmitted(true);
      setTimeout(() => setFormSubmitted(false), 8000);
    } catch {
      setFormEtat('erreur');
    }
  };

  const hardSkillsList = [
    { name: "C#", icon: "/logos/csharp.svg" },
    { name: ".NET Core", icon: "/logos/dotnetcore.svg" },
    { name: "React", icon: "/logos/react.svg" },
    { name: "TypeScript", icon: "/logos/typescript.svg" },
    { name: "JavaScript", icon: "/logos/javascript.svg" },
    { name: "Java", icon: "/logos/java.svg" },
    { name: "PHP", icon: "/logos/php.svg" },
    { name: "Python", icon: "/logos/python.svg" },
    { name: "Docker", icon: "/logos/docker.svg" },
    { name: "MySQL", icon: "/logos/mysql.svg" },
    { name: "PostgreSQL", icon: "/logos/postgresql.svg" },
    { name: "MongoDB", icon: "/logos/mongodb.svg" },
    { name: "Arduino", icon: "/logos/arduino.svg" },
    { name: "Tailwind", icon: "/logos/tailwindcss.svg" }
  ];

  const collaborativeToolsList = [
    { name: "Jira", icon: "/logos/jira.svg" },
    { name: "GitHub", icon: "/logos/github.svg" },
    { name: "GitLab", icon: "/logos/gitlab.svg" },
    { name: "Figma", icon: "/logos/figma.svg" },
    { name: "Trello", icon: "/logos/trello.svg" },
    { name: "Slack", icon: "/logos/slack.svg" },
    { name: "Notion", icon: "/logos/notion.svg" }
  ];

  return (
    <div className="min-h-screen bg-[#1c1412] text-[#f4ebd0] font-sans selection:bg-orange-500 selection:text-white overflow-x-clip">
      
      <style>{`
        @keyframes scrollLeft { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes scrollRight { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
        @keyframes slideUp { 
          0% { opacity: 0; transform: translateY(30px); } 
          100% { opacity: 1; transform: translateY(0); } 
        }
        @keyframes slideDown { 
          0% { opacity: 1; transform: translateY(0); } 
          100% { opacity: 0; transform: translateY(30px); } 
        }
        .animate-ticker-left { display: flex; width: max-content; animation: scrollLeft 25s linear infinite; }
        .animate-ticker-right { display: flex; width: max-content; animation: scrollRight 25s linear infinite; }
        .animate-ticker-left:hover, .animate-ticker-right:hover { animation-play-state: paused; }
        .animate-toast-in { animation: slideUp 0.5s ease-out forwards; }
        .animate-toast-out { animation: slideDown 0.5s ease-in forwards; }
        .pdf-container { -webkit-overflow-scrolling: touch; overflow-y: scroll; }
      `}</style>

      {/* ── PETIT MESSAGE DE BIENVENUE FLOTTANT EN BAS ── */}
      {showToast && (
        <div className="fixed bottom-4 right-4 z-[120] bg-[#261c1a]/95 border border-orange-500/50 rounded-2xl px-4 py-3 shadow-[0_10px_25px_rgba(0,0,0,0.6)] backdrop-blur-md flex items-center gap-3 animate-toast-in max-w-[90vw]">
          <div className="w-8 h-8 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 shrink-0">
            <Sparkles size={16} />
          </div>
          <div>
            <p className="text-xs font-bold text-white">Bienvenue sur mon portfolio ! 👋</p>
            <p className="text-[11px] text-[#f4ebd0]/70">Bonne visite et découverte de mes projets.</p>
          </div>
        </div>
      )}

      {/* ── MODAL LIGHTBOX (ZOOM MEDIAS) ── */}
      {zoomedMedia && (
        <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex items-center justify-center p-2 sm:p-4 cursor-pointer" onClick={() => setZoomedMedia(null)}>
          <div className="relative max-w-6xl w-full flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setZoomedMedia(null)} className="absolute -top-12 right-0 text-white bg-orange-600 hover:bg-orange-500 p-2.5 rounded-full transition-all shadow-lg z-50">
              <X size={24} />
            </button>
            {zoomedMedia.type === 'video' ? (
              <video src={zoomedMedia.src} controls autoPlay className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl bg-black border border-[#f4ebd0]/20" />
            ) : (
              <img src={zoomedMedia.src} alt="Zoom Media" className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl bg-black border border-[#f4ebd0]/20" />
            )}
          </div>
        </div>
      )}

      {/* ── NAVBAR ── */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-[#1c1412]/90 backdrop-blur-md border-b border-[#f4ebd0]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
          <div className="font-extrabold text-lg sm:text-xl tracking-tight text-white flex items-center gap-2">
            <span>M. Sanogo</span>
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></span>
          </div>

          <div className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#f4ebd0]/70">
            <a href="#accueil" className="hover:text-white transition-colors">Accueil</a>
            <a href="#profil" className="hover:text-white transition-colors">Profil</a>
            <a href="#methodologie" className="hover:text-white transition-colors">Méthodologie</a>
            <a href="#projets" className="hover:text-white transition-colors">Projets</a>
            <a href="#competences" className="hover:text-white transition-colors">Savoirs</a>
            <a href="#cv" className="hover:text-white transition-colors">CV</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          <div className="hidden md:block">
            <a href="#contact" className="bg-orange-600 hover:bg-orange-500 text-white px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-orange-600/25">
              Travaillons ensemble 🚀
            </a>
          </div>

          <button className="md:hidden text-white p-2" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-[#1c1412] border-b border-[#f4ebd0]/10 flex flex-col items-center py-6 gap-6 shadow-2xl">
            <a href="#accueil" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Accueil</a>
            <a href="#profil" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Profil</a>
            <a href="#methodologie" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Méthodologie</a>
            <a href="#projets" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Projets</a>
            <a href="#competences" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Savoirs</a>
            <a href="#cv" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">CV</a>
            <a href="#contact" onClick={() => setIsMenuOpen(false)} className="text-lg text-orange-400 font-bold bg-orange-500/10 px-6 py-2 rounded-full">Contact</a>
          </div>
        )}
      </nav>

      {/* ── LE VOYAGE 3D : D'ABIDJAN À PARIS ── */}
      <Voyage cv={CV} />

      {/* ── MAIN CONTENT ── */}
      <main className="pt-28 sm:pt-32 pb-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-24 sm:space-y-32">
        
        {/* ── HERO SECTION ── */}
        <section id="profil" className="scroll-mt-28 space-y-8 sm:space-y-12">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-orange-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              <Sparkles size={14} /> Disponible dès maintenant · stage ou alternance
            </div>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15]">
              Développeur Full Stack, passionné d'IA
            </h2>
            <p className="text-base sm:text-2xl font-serif italic text-[#e2a088]">
              Web, mobile, API et objets connectés
            </p>
          </div>

          <div className="bg-[#261c1a] border border-[#f4ebd0]/10 rounded-[2rem] sm:rounded-[2.5rem] p-6 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center shadow-2xl">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-block bg-orange-500/10 text-orange-400 text-[10px] sm:text-xs font-bold px-3.5 py-1.5 rounded-full border border-orange-500/25">
                Bachelor 3 à l'EPSI · 2 sem. école / 2 sem. entreprise
              </div>
              
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
                Mohamed Ismael Sanogo
              </h3>
              
              <p className="text-[#f4ebd0]/80 text-sm sm:text-base md:text-lg leading-relaxed">
                Je conçois et je mets en ligne des applications web et mobiles complètes : l'interface, l'API et la base de données. J'aime aussi l'IoT, l'analyse de données et tout ce que l'IA permet d'automatiser. Rigoureux et autonome, je cherche une équipe où apporter une vraie contribution dès le premier jour.
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <a href="#projets" className="text-center bg-orange-600 hover:bg-orange-500 text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all shadow-lg shadow-orange-600/30 flex items-center justify-center gap-2">
                  Découvrir mes projets <ArrowRight size={16} />
                </a>
                <a href={CV} download className="text-center bg-transparent border border-[#f4ebd0]/20 hover:border-[#f4ebd0]/50 text-white px-8 py-4 rounded-full font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2">
                  <Download size={16} /> Télécharger mon CV
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center order-first lg:order-last mb-4 lg:mb-0">
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 rounded-full sm:rounded-3xl overflow-hidden border-2 border-[#f4ebd0]/15 shadow-2xl group cursor-pointer" onClick={() => setZoomedMedia({ type: 'image', src: '/maphoto.png' })}>
                <img src="/maphoto.png" alt="Mohamed Sanogo" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1c1412] via-transparent opacity-60"></div>
                <span className="absolute bottom-4 left-1/2 -translate-x-1/2 sm:translate-x-0 sm:left-4 text-[10px] sm:text-xs font-mono tracking-widest text-orange-400 bg-[#1c1412]/80 px-3 py-1 rounded-lg backdrop-blur-md whitespace-nowrap">
                  PARIS / ARGENTEUIL
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION MÉTHODOLOGIE & DÉMARCHE PRO ── */}
        <section id="methodologie" className="scroll-mt-28 space-y-8 sm:space-y-12">
          <div className="border-b border-[#f4ebd0]/10 pb-6">
            <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">/ Rigueur & Gestion de Projet</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mt-1">Ma Démarche de Travail</h2>
            <p className="text-[#f4ebd0]/70 text-sm sm:text-base mt-2 max-w-2xl">
              Chaque projet est conduit selon des normes strictes de gestion, combinant cadrage méthodique, suivi agile et intégration continue pour garantir la sécurité et la haute qualité du code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            
            <div className="bg-[#261c1a] border border-[#f4ebd0]/10 p-6 rounded-3xl space-y-4 hover:border-orange-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-orange-600/10 rounded-2xl flex items-center justify-center text-orange-400 border border-orange-500/20 mb-4">
                  <Target size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">1. Objectifs SMART & Cadrage</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed">
                  Définition claire des objectifs (Spécifiques, Mesurables, Atteignables, Réalistes, Temporels). Rédaction fine des cahiers des charges, spécifications techniques et cartographie du besoin métier.
                </p>
              </div>
            </div>

            <div className="bg-[#261c1a] border border-[#f4ebd0]/10 p-6 rounded-3xl space-y-4 hover:border-orange-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-orange-600/10 rounded-2xl flex items-center justify-center text-orange-400 border border-orange-500/20 mb-4">
                  <Clock size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">2. Sprints & Itérations Agile</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed">
                  Découpage fonctionnel en Epics & User Stories. Déploiement en méthodologie SCRUM avec planification de Sprints et réunions de suivi quotidiennes pour adapter le rythme.
                </p>
              </div>
            </div>

            <div className="bg-[#261c1a] border border-[#f4ebd0]/10 p-6 rounded-3xl space-y-4 hover:border-orange-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-orange-600/10 rounded-2xl flex items-center justify-center text-orange-400 border border-orange-500/20 mb-4">
                  <CheckSquare size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">3. Suivi Collaboratif</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed">
                  Utilisation de plateformes comme Jira pour la répartition claire des tâches, le suivi temps réel des responsabilités, la transparence et le reporting d'avancement.
                </p>
              </div>
            </div>

            <div className="bg-[#261c1a] border border-[#f4ebd0]/10 p-6 rounded-3xl space-y-4 hover:border-orange-500/40 transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-orange-600/10 rounded-2xl flex items-center justify-center text-orange-400 border border-orange-500/20 mb-4">
                  <ShieldCheck size={24} />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">4. Livraison & QA Continu</h3>
                <p className="text-xs text-[#f4ebd0]/70 leading-relaxed">
                  Minimisation rigoureuse des erreurs via des tests automatisés, unitaires et d'intégration. Respect strict des livrables et montée en compétences renforcée à chaque fin de sprint.
                </p>
              </div>
            </div>

          </div>

          {/* Engagements Qualité */}
          <div className="bg-[#261c1a] border border-orange-500/30 rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6 shadow-xl">
            <div className="flex items-start gap-4">
              <CheckCircle2 className="text-orange-400 shrink-0 mt-1" size={20} />
              <div>
                <h4 className="text-sm font-bold text-white">Des livrables tenus</h4>
                <p className="text-xs text-[#f4ebd0]/70 mt-1">Respect rigoureux du cahier des charges, des attentes métiers et des échéances fixées.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle2 className="text-orange-400 shrink-0 mt-1" size={20} />
              <div>
                <h4 className="text-sm font-bold text-white">Des erreurs attrapées tôt</h4>
                <p className="text-xs text-[#f4ebd0]/70 mt-1">Des tests et des relectures en équipe pour sécuriser le code avant la livraison.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <CheckCircle2 className="text-orange-400 shrink-0 mt-1" size={20} />
              <div>
                <h4 className="text-sm font-bold text-white">Amélioration Continue</h4>
                <p className="text-xs text-[#f4ebd0]/70 mt-1">Optimisation systématique des processus et montée en rigueur technique à chaque rétrospective.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ── SECTION COMPÉTENCES : SAVOIR-ÊTRE & SAVOIR-FAIRE ── */}
        <section id="competences" className="scroll-mt-28 space-y-8 sm:space-y-12">
          <div className="border-b border-[#f4ebd0]/10 pb-6">
            <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">/ Mes Compétences</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mt-1">Savoir-Être & Savoir-Faire</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            
            {/* SAVOIR-ÊTRE (Soft Skills) */}
            <div className="bg-[#261c1a] p-6 sm:p-8 rounded-[2rem] border border-[#f4ebd0]/10 shadow-xl space-y-6 flex flex-col justify-between">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3 mb-2">
                  <BrainCircuit className="text-orange-400" size={24} /> Savoir-Être
                </h3>
                <p className="text-xs text-[#f4ebd0]/70 mb-4">Les qualités humaines qui encadrent ma façon de travailler :</p>
                <ul className="space-y-3 sm:space-y-4">
                  {[
                    "Rigueur & Précision technique", 
                    "Travail en équipe & Collaboration", 
                    "Leadership & Médiation des conflits",
                    "Autonomie & Prise d'initiative", 
                    "Gestion du stress (Exp. Aéroportuaire)", 
                    "Communication & Éloquence"
                  ].map((softSkill, idx) => (
                    <li key={idx} className="flex items-center gap-3 text-xs sm:text-sm text-[#f4ebd0]/80 bg-[#1c1412] p-3 sm:p-4 rounded-xl sm:rounded-2xl border border-[#f4ebd0]/5">
                      <Sparkles size={14} className="text-orange-500 shrink-0" /> {softSkill}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* SAVOIR-FAIRE TECHNIQUE ET COLLABORATIF */}
            <div className="lg:col-span-2 space-y-6 flex flex-col justify-between">
              
              {/* Outils Collaboratifs & Management */}
              <div className="bg-[#261c1a] p-6 sm:p-8 rounded-[2rem] border border-[#f4ebd0]/10 shadow-xl space-y-4 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 border-b border-[#f4ebd0]/10 pb-4">
                    <Users className="text-orange-400" size={24} />
                    <h3 className="text-xl font-bold text-white">Savoir-Faire : Outils Collaboratifs & Management</h3>
                  </div>
                  <p className="text-xs text-[#f4ebd0]/70 my-3">Plateformes de travail en équipe, suivi agile et écosystèmes projet :</p>
                  <ul className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-[#f4ebd0]/80 font-mono">
                    {["Jira Software", "GitHub / GitLab", "Méthode Agile SCRUM", "Rédaction User Stories", "Reporting & Powerpoint"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 bg-[#1c1412] p-2.5 rounded-xl border border-[#f4ebd0]/5">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0"></span>
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-4 border-t border-[#f4ebd0]/10 pt-4 relative w-full overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#261c1a] to-transparent z-10 pointer-events-none"></div>
                  <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#261c1a] to-transparent z-10 pointer-events-none"></div>
                  <div className="animate-ticker-right flex gap-6 items-center">
                    {[...collaborativeToolsList, ...collaborativeToolsList].map((tool, index) => (
                      <div key={`t1-${index}`} className="flex flex-col items-center justify-center shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                        <img src={tool.icon} alt={tool.name} className="w-8 h-8 mb-1 object-contain bg-white/10 p-1 rounded-lg" />
                        <span className="text-[9px] font-mono text-[#f4ebd0]/60">{tool.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Savoir-Faire : Développement & IT */}
              <div className="bg-[#261c1a] p-6 sm:p-8 rounded-[2rem] border border-[#f4ebd0]/10 shadow-xl flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 border-b border-[#f4ebd0]/10 pb-4 mb-3">
                    <Code className="text-orange-400" size={24} />
                    <h3 className="text-xl font-bold text-white">Savoir-Faire : Développement, Data & IoT</h3>
                  </div>
                  <ul className="grid grid-cols-2 gap-2 text-xs text-[#f4ebd0]/80 font-mono">
                    {["C#, ASP.NET Core, Java", "React, TypeScript, PHP", "MVC, MVVM & API REST", "MySQL, PostgreSQL, MongoDB", "Docker, Vercel, Supabase", "Arduino, ESP32, C++", "Tests unitaires", "Python (en cours)"].map((item, i) => (
                      <li key={i} className="flex items-center gap-2 bg-[#1c1412] p-2.5 rounded-xl border border-[#f4ebd0]/5">
                        <span className="w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0"></span>
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mt-4 border-t border-[#f4ebd0]/10 pt-4 relative w-full overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#261c1a] to-transparent z-10 pointer-events-none"></div>
                  <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#261c1a] to-transparent z-10 pointer-events-none"></div>
                  <div className="animate-ticker-left flex gap-6 items-center">
                    {[...hardSkillsList, ...hardSkillsList].map((skill, index) => (
                      <div key={`l1-${index}`} className="flex flex-col items-center justify-center shrink-0 opacity-80 hover:opacity-100 transition-opacity">
                        <img src={skill.icon} alt={skill.name} className="w-8 h-8 mb-1 object-contain" />
                        <span className="text-[9px] font-mono text-[#f4ebd0]/60">{skill.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ── SECTION PROJETS ── */}
        <section id="projets" className="scroll-mt-28 space-y-8 sm:space-y-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#f4ebd0]/10 pb-6">
            <div>
              <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">/ Mes Projets Phares</span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mt-1">Réalisations & Management</h2>
            </div>
            <p className="text-[#f4ebd0]/60 text-sm max-w-sm">
              Des projets réels conduits avec rigueur, de la phase de cadrage jusqu'au déploiement et à la recette.
            </p>
          </div>

          <div className="space-y-8">

            {/* PROJETS RÉCENTS */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              {PROJETS_RECENTS.map((p) => (
                <CarteProjet key={p.id} {...p} enPause={!!zoomedMedia} onZoom={setZoomedMedia} />
              ))}
            </div>
            
            {/* LIGNE 1 : SAFESCHOOL & COOKIFY */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              
              {/* PROJET 1 : SAFESCHOOL */}
              <div id="projet-safeschool" className="scroll-mt-28 bg-[#261c1a] border border-orange-500/40 rounded-[2rem] p-5 sm:p-6 flex flex-col justify-between hover:border-orange-500 transition-all duration-300 shadow-2xl relative overflow-hidden h-full">
                <div className="absolute top-0 right-0 bg-orange-600 text-white text-[10px] font-mono font-bold px-4 py-1 rounded-bl-2xl uppercase tracking-wider z-30">
                  Leadership & Projets Humains
                </div>

                <div className="space-y-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between pt-2">
                    <div className="p-2 sm:p-3 bg-[#1c1412] rounded-xl sm:rounded-2xl border border-[#f4ebd0]/10">
                      <ShieldAlert className="text-orange-400" size={22} />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full border border-orange-500/20">
                      Chef de Projet & E-Learning
                    </span>
                  </div>

                  <div 
                    className="relative w-full h-56 sm:h-64 bg-black rounded-2xl overflow-hidden border border-[#f4ebd0]/10 group/safe cursor-pointer shadow-inner shrink-0"
                    onMouseEnter={() => setIsSafeSchoolPaused(true)}
                    onMouseLeave={() => setIsSafeSchoolPaused(false)}
                    onClick={() => setZoomedMedia({ type: 'image', src: safeSchoolSlides[safeSchoolSlide].src })}
                  >
                    <img src={safeSchoolSlides[safeSchoolSlide].src} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-xl pointer-events-none" alt="" />
                    <img src={safeSchoolSlides[safeSchoolSlide].src} alt="SafeSchool" className="relative z-10 w-full h-full object-contain transition-transform duration-700 group-hover/safe:scale-105" />

                    <button onClick={(e) => { e.stopPropagation(); setSafeSchoolSlide((prev) => (prev - 1 + safeSchoolSlides.length) % safeSchoolSlides.length); }} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-orange-600 text-white p-2 rounded-full transition-all z-20">
                      <ChevronLeft size={16} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); setSafeSchoolSlide((prev) => (prev + 1) % safeSchoolSlides.length); }} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-orange-600 text-white p-2 rounded-full transition-all z-20">
                      <ChevronRightIcon size={16} />
                    </button>

                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center px-4 py-1.5 bg-black/80 backdrop-blur-md rounded-lg text-[10px] sm:text-xs font-mono text-white z-20 pointer-events-none">
                      <span className="truncate pr-2">{safeSchoolSlides[safeSchoolSlide].title}</span>
                      <span className="text-orange-400 font-bold shrink-0">{safeSchoolSlide + 1} / {safeSchoolSlides.length}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors h-[56px] sm:h-[60px] flex items-center">
                    Plateforme SafeSchool – Prévention du Cyberharcèlement
                  </h3>

                  <p className="text-[#f4ebd0]/80 text-xs sm:text-sm leading-relaxed flex-1">
                    Application de sensibilisation et de lutte contre le harcèlement scolaire et le cyberharcèlement. Cette plateforme propose des modules pédagogiques complets permettant d'informer et d'agir : chaque module est constitué de supports PDF détaillés pour comprendre les notions de harcèlement, apprendre à le reconnaître, identifier les risques, en mesurer les conséquences et disposer d'éléments d'urgence externes. Pour faciliter l'apprentissage, une vidéo explicative résume les grandes lignes du support, complétée par un système de quiz interactif pour valider les acquis. SafeSchool permet ainsi de prévenir les risques, d'éduquer la communauté et d'offrir un espace d'aide sécurisé.
                  </p>

                  <div className="bg-[#1c1412] p-3 rounded-xl border border-[#f4ebd0]/10 text-xs space-y-1">
                    <p className="font-bold text-orange-400 flex items-center gap-1.5">
                      <Users size={14} /> Ma contribution en tant que Chef de Projet :
                    </p>
                    <p className="text-[#f4ebd0]/70 text-[11px] leading-relaxed">
                      Pilotage complet du cycle de vie du projet, définition des objectifs SMART, structuration des US (User Stories), animation des points d'équipe quotidiens, arbitrage des choix techniques et médiation active pour garantir la cohésion et le respect des livrables.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-6 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {["Chef de Projet", "Agile", "E-Learning", "User Stories", "Management"].map((t, i) => (
                      <span key={i} className="text-[10px] sm:text-[11px] font-mono bg-[#1c1412] px-2 py-1 rounded-md border border-[#f4ebd0]/5">{t}</span>
                    ))}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <a href="https://github.com/Sanogo2429/safeschool-front.git" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#1c1412] hover:bg-orange-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors border border-[#f4ebd0]/10">
                      <Github size={15} /> Repo Frontend
                    </a>
                    <a href="https://github.com/Sanogo2429/safeschool.git" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 py-3 rounded-xl bg-[#1c1412] hover:bg-orange-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors border border-[#f4ebd0]/10">
                      <Github size={15} /> Repo Backend
                    </a>
                  </div>
                </div>
              </div>

              {/* PROJET 2 : COOKIFY */}
              <div className="bg-[#261c1a] border border-[#f4ebd0]/10 rounded-[2rem] p-5 sm:p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all duration-300 shadow-xl h-full">
                <div className="space-y-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between">
                    <div className="p-2 sm:p-3 bg-[#1c1412] rounded-xl sm:rounded-2xl border border-[#f4ebd0]/10">
                      <Globe className="text-orange-400" size={22} />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full border border-orange-500/20">
                      Web Fullstack MVC
                    </span>
                  </div>

                  <div 
                    className="relative w-full h-56 sm:h-64 bg-black rounded-2xl overflow-hidden border border-[#f4ebd0]/10 group/cookify cursor-pointer shadow-inner shrink-0"
                    onMouseEnter={() => setIsCookifyPaused(true)}
                    onMouseLeave={() => setIsCookifyPaused(false)}
                    onClick={() => setZoomedMedia({ type: cookifySlides[cookifySlide].type, src: cookifySlides[cookifySlide].src })}
                  >
                    {cookifySlides[cookifySlide].type === 'video' ? (
                      <video src={cookifySlides[cookifySlide].src} autoPlay muted loop playsInline className="w-full h-full object-contain pointer-events-none" />
                    ) : (
                      <>
                        <img src={cookifySlides[cookifySlide].src} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-xl pointer-events-none" alt="" />
                        <img src={cookifySlides[cookifySlide].src} alt="Cookify" className="relative z-10 w-full h-full object-contain transition-transform duration-700 group-hover/cookify:scale-105" />
                      </>
                    )}

                    <button onClick={(e) => { e.stopPropagation(); setCookifySlide((prev) => (prev - 1 + cookifySlides.length) % cookifySlides.length); }} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-orange-600 text-white p-2 rounded-full transition-all z-20">
                      <ChevronLeft size={16} />
                    </button>
                    <button onClick={(e) => { e.stopPropagation(); setCookifySlide((prev) => (prev + 1) % cookifySlides.length); }} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-orange-600 text-white p-2 rounded-full transition-all z-20">
                      <ChevronRightIcon size={16} />
                    </button>

                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center px-4 py-1.5 bg-black/80 backdrop-blur-md rounded-lg text-[10px] sm:text-xs font-mono text-white z-20 pointer-events-none">
                      <span className="truncate pr-2">{cookifySlides[cookifySlide].title}</span>
                      <span className="text-orange-400 font-bold shrink-0">{cookifySlide + 1} / {cookifySlides.length}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors h-[56px] sm:h-[60px] flex items-center">
                    Cookify – Recettes & Cultures Culinaires
                  </h3>

                  <p className="text-[#f4ebd0]/80 text-xs sm:text-sm leading-relaxed flex-1">
                    Application web interactive de recettes de cuisine personnalisées conçue selon une architecture MVC rigoureuse en PHP natif. La plateforme intègre un puissant moteur de recherche multicritères permettant de composer des repas à partir des ingrédients déjà disponibles dans son placard ou de découvrir des plats emblématiques classés par pays et spécialités régionales. La persistance et la modélisation des données relationnelles sont administrées sous MySQL et phpMyAdmin. Un module de quiz culinaire interactif est également intégré pour tester et perfectionner ses connaissances gastronomiques.
                  </p>

                  <div className="bg-[#1c1412] p-3 rounded-xl border border-[#f4ebd0]/10 text-xs space-y-1">
                    <p className="font-bold text-orange-400 flex items-center gap-1.5">
                      <Code size={14} /> Ma contribution technique & architecture :
                    </p>
                    <p className="text-[#f4ebd0]/70 text-[11px] leading-relaxed">
                      Conception complète du modèle MVC, routage personnalisé, sécurisation des formulaires d'authentification, requêtage SQL optimisé pour la cuisinothèque et développement des scripts JS pour l'interactivité des quiz.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-6 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {["PHP Natif", "MySQL", "Architecture MVC", "JavaScript", "phpMyAdmin"].map((t, i) => (
                      <span key={i} className="text-[10px] sm:text-[11px] font-mono bg-[#1c1412] px-2 py-1 rounded-md border border-[#f4ebd0]/5">{t}</span>
                    ))}
                  </div>
                  <a href="https://github.com/Sanogo2429/cookify.git" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#1c1412] hover:bg-orange-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors border border-[#f4ebd0]/10">
                    <Github size={15} /> Code Source GitHub
                  </a>
                </div>
              </div>

            </div>

            {/* LIGNE 2 : GAÏA & BIBLIOTHÈQUE */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
              
              {/* PROJET 3 : GAÏA */}
              <div className="bg-[#261c1a] border border-[#f4ebd0]/10 rounded-[2rem] p-5 sm:p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all duration-300 shadow-xl h-full">
                <div className="space-y-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between">
                    <div className="p-2 sm:p-3 bg-[#1c1412] rounded-xl sm:rounded-2xl border border-[#f4ebd0]/10">
                      <Cpu className="text-orange-400" size={22} />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full border border-orange-500/20">
                      IoT & Embarqué
                    </span>
                  </div>

                  <div className="relative w-full h-56 sm:h-64 bg-black rounded-2xl overflow-hidden border border-[#f4ebd0]/10 group/carousel cursor-pointer shrink-0" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)} onClick={() => setZoomedMedia({ type: gaiaSlides[slideIndex].type, src: gaiaSlides[slideIndex].src })}>
                    {gaiaSlides[slideIndex].type === 'video' ? (
                      <video src={gaiaSlides[slideIndex].src} autoPlay muted loop playsInline className="w-full h-full object-contain pointer-events-none" />
                    ) : (
                      <>
                        <img src={gaiaSlides[slideIndex].src} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-xl pointer-events-none" alt="" />
                        <img src={gaiaSlides[slideIndex].src} alt="Gaïa" className="relative z-10 w-full h-full object-contain transition-transform duration-700 group-hover/carousel:scale-105" />
                      </>
                    )}
                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center px-4 py-1.5 bg-black/80 backdrop-blur-md rounded-lg text-[10px] sm:text-xs font-mono text-white z-20 pointer-events-none">
                      <span className="truncate pr-2">▶ {gaiaSlides[slideIndex].title}</span>
                      <span className="text-orange-400 font-bold shrink-0">{slideIndex + 1} / {gaiaSlides.length}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors h-[56px] sm:h-[60px] flex items-center">
                    Gaïa – Serre Intelligente Automatisée
                  </h3>

                  <p className="text-[#f4ebd0]/80 text-xs sm:text-sm leading-relaxed flex-1">
                    Système connecté d'optimisation écologique. Intégration de capteurs physiques (température, humidité, luminosité), microcontrôleurs Arduino/C++ et interface de supervision WPF reliée à une base de données MySQL.
                  </p>

                  <div className="bg-[#1c1412] p-3 rounded-xl border border-[#f4ebd0]/10 text-xs space-y-1">
                    <p className="font-bold text-orange-400 flex items-center gap-1.5">
                      <Cpu size={14} /> Ma contribution système & embarqué :
                    </p>
                    <p className="text-[#f4ebd0]/70 text-[11px] leading-relaxed">
                      Programmation des cartes Arduino en C++, étalonnage et lecture des capteurs environnementaux, transmission de données en temps réel et liaison avec l'application de bureau WPF.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-6 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {["C#", "C++", "Arduino", "MySQL", "WPF", "IoT"].map((t, i) => (
                      <span key={i} className="text-[10px] sm:text-[11px] font-mono bg-[#1c1412] px-2 py-1 rounded-md border border-[#f4ebd0]/5">{t}</span>
                    ))}
                  </div>
                  <a href="https://github.com/Sanogo2429/Gaia.git" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#1c1412] hover:bg-orange-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors border border-[#f4ebd0]/10">
                    <Github size={15} /> Code Source GitHub
                  </a>
                </div>
              </div>

              {/* PROJET 4 : BIBLIOTHÈQUE */}
              <div className="bg-[#261c1a] border border-[#f4ebd0]/10 rounded-[2rem] p-5 sm:p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all duration-300 shadow-xl h-full">
                <div className="space-y-4 flex-1 flex flex-col">
                  <div className="flex items-center justify-between">
                    <div className="p-2 sm:p-3 bg-[#1c1412] rounded-xl sm:rounded-2xl border border-[#f4ebd0]/10">
                      <Database className="text-orange-400" size={22} />
                    </div>
                    <span className="text-[10px] sm:text-[11px] font-mono uppercase px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full border border-orange-500/20">
                      Fullstack API REST
                    </span>
                  </div>

                  <div className="relative w-full h-56 sm:h-64 bg-black rounded-2xl overflow-hidden border border-[#f4ebd0]/10 group/biblio cursor-pointer shrink-0" onMouseEnter={() => setIsBiblioPaused(true)} onMouseLeave={() => setIsBiblioPaused(false)} onClick={() => setZoomedMedia({ type: 'image', src: biblioSlides[biblioSlide].src })}>
                    <img src={biblioSlides[biblioSlide].src} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-xl pointer-events-none" alt="" />
                    <img src={biblioSlides[biblioSlide].src} alt="Biblio" className="relative z-10 w-full h-full object-contain transition-transform duration-700 group-hover/biblio:scale-105" />
                    <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center px-4 py-1.5 bg-black/80 backdrop-blur-md rounded-lg text-[10px] sm:text-xs font-mono text-white z-20 pointer-events-none">
                      <span className="truncate pr-2">{biblioSlides[biblioSlide].title}</span>
                      <span className="text-orange-400 font-bold shrink-0">{biblioSlide + 1} / {biblioSlides.length}</span>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-white group-hover:text-orange-400 transition-colors h-[56px] sm:h-[60px] flex items-center">
                    Application de Gestion de Bibliothèque Moderne
                  </h3>

                  <p className="text-[#f4ebd0]/80 text-xs sm:text-sm leading-relaxed flex-1">
                    Numérisation de processus d'emprunt via une architecture logicielle découplée. Développement d'une API RESTful sécurisée en ASP.NET Core / Entity Framework, couplée à un frontend React moderne sécurisé par JWT.
                  </p>

                  <div className="bg-[#1c1412] p-3 rounded-xl border border-[#f4ebd0]/10 text-xs space-y-1">
                    <p className="font-bold text-orange-400 flex items-center gap-1.5">
                      <Database size={14} /> Ma contribution backend & API :
                    </p>
                    <p className="text-[#f4ebd0]/70 text-[11px] leading-relaxed">
                      Mise en place de l'architecture Clean Architecture, développement des endpoints REST pour les livres et les adhérents, gestion des tokens JWT et intégration du client React.
                    </p>
                  </div>
                </div>

                <div className="space-y-4 pt-6 mt-auto">
                  <div className="flex flex-wrap gap-1.5">
                    {["ASP.NET Core", "React", "Entity Framework", "JWT", "Clean Architecture"].map((t, i) => (
                      <span key={i} className="text-[10px] sm:text-[11px] font-mono bg-[#1c1412] px-2 py-1 rounded-md border border-[#f4ebd0]/5">{t}</span>
                    ))}
                  </div>
                  <a href="https://github.com/Sanogo2429/gestion-de-biblioth-que" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 w-full py-3.5 rounded-xl bg-[#1c1412] hover:bg-orange-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors border border-[#f4ebd0]/10">
                    <Github size={15} /> Code Source GitHub
                  </a>
                </div>
              </div>

            </div>

          </div>
        </section>

        {/* ── SECTION CV & PARCOURS ── */}
        <section id="cv" className="scroll-mt-28 space-y-8 sm:space-y-12">
          <div className="border-b border-[#f4ebd0]/10 pb-6">
            <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">/ Parcours Pro & Académique</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mt-1">CV & Expériences</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
            
            {/* Visualiseur de CV PDF */}
            <div className="bg-[#261c1a] p-4 sm:p-6 rounded-[2rem] border border-[#f4ebd0]/10 shadow-xl flex flex-col h-[500px] lg:h-[650px]">
              <div className="flex justify-between items-center mb-4 shrink-0 px-2 sm:px-0">
                <span className="font-bold text-xs sm:text-sm text-white">Document CV Officiel</span>
                <a href={CV} download className="bg-orange-600 hover:bg-orange-500 text-white px-3 sm:px-4 py-2 rounded-xl text-[10px] sm:text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors">
                  <Download size={14} /> <span>Télécharger PDF</span>
                </a>
              </div>
              <div className="w-full flex-1 bg-white rounded-2xl overflow-hidden border border-[#f4ebd0]/10 pdf-container relative">
                <iframe src={CV} className="absolute top-0 left-0 w-full h-full border-none" title="CV Mohamed Sanogo" />
              </div>
            </div>

            {/* Cartes Expériences */}
            <div className="grid gap-4 h-auto lg:min-h-[650px]">
              {[
                { date: "Chef de Projet & Web", title: "Chef de Projet – Formation Cyberharcèlement", desc: "Création de la plateforme SafeSchool. Définition des objectifs SMART, découpage en Sprints, gestion d'équipe, animation des réunions et médiation." },
                { date: "2026 – 2027 · EPSI Paris – Courbevoie", title: "Bachelor Informatique, 3e année", desc: "Développement full stack, tests, Docker, bases de données, machine learning et projets en équipe Agile." },
                { date: "2024 – 2026 · ESIEA", title: "Bachelor Informatique, 1re et 2e années", desc: "Programmation orientée objet, développement web, bases de données et intégration IoT." },
                { date: "Mai 2025 – Septembre 2026 · week-ends", title: "Agent de Sûreté Aéroportuaire – CDG", desc: "Contrôle de sécurité exigeant et gestion des flux passagers. Rigueur absolue, gestion du stress et respect strict des règles de sécurité." },
                { date: "2024 – Présent", title: "Bénévole – Association Marie Charity", desc: "Distribution de repas, logistique des stocks et coordination d'équipes terrain dans un esprit d'entraide." }
              ].map((exp, i) => (
                <div key={i} className="bg-[#261c1a] p-5 sm:p-6 rounded-3xl border border-[#f4ebd0]/10 shadow-xl flex flex-col justify-center transition-all hover:border-orange-500/30">
                  <span className="text-[10px] font-mono text-orange-400 uppercase tracking-widest mb-1 sm:mb-2">{exp.date}</span>
                  <h3 className="text-lg sm:text-xl font-bold text-white leading-tight">{exp.title}</h3>
                  <p className="text-[#f4ebd0]/70 text-xs sm:text-sm leading-relaxed mt-1 sm:mt-2">{exp.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── SECTION CONTACT ── */}
        <section id="contact" className="pt-4 sm:pt-12">
          <div className="bg-gradient-to-br from-[#261c1a] to-[#140e0d] border border-[#f4ebd0]/15 rounded-[2rem] sm:rounded-[3rem] p-6 sm:p-14 shadow-2xl relative overflow-hidden max-w-3xl mx-auto">
            <div className="absolute top-0 right-0 w-64 h-64 sm:w-96 sm:h-96 bg-orange-600/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <div className="text-center space-y-3 sm:space-y-4 mb-8 sm:mb-10">
              <span className="text-orange-500 text-[10px] sm:text-xs font-bold uppercase tracking-widest">/ Contact</span>
              <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">Prêt à intégrer votre équipe</h2>
              <p className="text-[#f4ebd0]/70 text-xs sm:text-sm">
                Stage ou alternance de 12 mois en apprentissage · 2 semaines école / 2 semaines entreprise · partout en France.
              </p>
            </div>

            {formSubmitted ? (
              <div className="bg-orange-500/10 border border-orange-500/20 text-orange-300 p-6 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="mx-auto text-orange-400" size={32} />
                <h3 className="font-bold text-lg text-white">Message envoyé avec succès !</h3>
                <p className="text-xs text-[#f4ebd0]/70">Je vous répondrai dans les plus brefs délais.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-left">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#f4ebd0]/60 mb-2">Votre Nom</label>
                    <input type="text" name="name" autoComplete="name" aria-label="Votre nom" required className="w-full bg-[#1c1412] border border-[#f4ebd0]/15 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500" placeholder="Jean Dupont" />
                  </div>
                  <div>
                    <label className="block text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#f4ebd0]/60 mb-2">Votre Email</label>
                    <input type="email" name="email" autoComplete="email" aria-label="Votre email" required className="w-full bg-[#1c1412] border border-[#f4ebd0]/15 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-orange-500" placeholder="jean@exemple.com" />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] sm:text-xs font-mono uppercase tracking-wider text-[#f4ebd0]/60 mb-2">Message</label>
                  <textarea name="message" aria-label="Message" rows={4} required className="w-full bg-[#1c1412] border border-[#f4ebd0]/15 rounded-xl px-4 py-3 text-white text-sm resize-none focus:outline-none focus:border-orange-500" placeholder="Bonjour Mohamed, nous souhaitons échanger avec vous pour un stage ou une alternance..." />
                </div>
                <button type="submit" disabled={formEtat === 'envoi'} className="disabled:opacity-60 w-full py-3.5 sm:py-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-[10px] sm:text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-orange-600/30 transition-all">
                  <Send size={15} /> {formEtat === 'envoi' ? 'Envoi en cours…' : 'Envoyer le message'}
                </button>
                {formEtat === 'erreur' && (
                  <p role="alert" className="text-sm text-orange-200 text-center">
                    Le message n'est pas parti. Écrivez-moi directement à <a href={`mailto:${EMAIL}`} className="underline font-bold">{EMAIL}</a>.
                  </p>
                )}
              </form>
            )}

            <div className="mt-8 pt-6 border-t border-[#f4ebd0]/10 flex flex-wrap items-center justify-center gap-6 text-xs font-mono text-[#f4ebd0]/60">
              <a href={`mailto:${EMAIL}`} className="hover:text-white transition-colors flex items-center gap-2">
                <Mail size={14} className="text-orange-400" /> {EMAIL}
              </a>
              <a href="https://linkedin.com/in/mohamed-ismael-sanogo" target="_blank" rel="noreferrer" className="hover:text-white transition-colors flex items-center gap-2">
                <Linkedin size={14} className="text-orange-400" /> LinkedIn
              </a>
            </div>
          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#f4ebd0]/10 py-8 sm:py-12 px-6 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] sm:text-xs font-mono text-[#f4ebd0]/50 text-center sm:text-left">
        <p>© 2026 Mohamed Ismael Sanogo · Disponible en stage ou en alternance.</p>
        <details className="max-w-md text-left">
          <summary className="cursor-pointer hover:text-white">Crédits photos du voyage</summary>
          <p className="mt-2 leading-relaxed">
            Photos recadrées et retouchées, via Wikimedia Commons :{' '}
            {CREDITS.map((c, i) => <React.Fragment key={c.url}>{i > 0 && ', '}<a className="underline hover:text-white" href={c.url} target="_blank" rel="noopener noreferrer">{c.sujet}</a> {c.auteur} (<a className="underline hover:text-white" href={c.licenceUrl} target="_blank" rel="noopener noreferrer">{c.licence}</a>)</React.Fragment>)}.
            Serre spatiale et images de la Terre : NASA.
          </p>
        </details>
      </footer>
    </div>
  );
};

export default App;