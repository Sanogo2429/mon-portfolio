import React, { useEffect, useRef, useState } from 'react';

const ETAPES = [
  { nom: 'Le pont', photo: 'pont-ado', lieu: 'Abidjan, le pont Alassane Ouattara', texte: 'Je viens d’ici. Faites défiler pour suivre le chemin.' },
  { nom: 'Abidjan', photo: 'pont-plateau', lieu: 'Abidjan, à partir de 2022', texte: 'Un bac scientifique, puis maths, physique, chimie et technologie à l’université de Cocody.' },
  { nom: 'Le vol', lieu: 'Entre Abidjan et Paris', texte: 'Près de 5 000 kilomètres, pour venir étudier l’informatique.' },
  { nom: 'Paris', photo: 'paris', lieu: 'ESIEA, 2024 à 2026', texte: 'Mes deux premières années d’informatique, et mes premiers projets en équipe.' },
  { nom: 'Roissy', photo: 'roissy', lieu: 'Aéroport Charles-de-Gaulle, 2025 à 2026', texte: 'La semaine en cours, le week-end agent de sûreté.' },
  { nom: 'La Défense', photo: 'defense', lieu: 'EPSI, Courbevoie, depuis 2026', texte: 'Troisième année de Bachelor, à côté de La Défense.' },
  { nom: 'La serre', photo: 'serre', lieu: 'Workshop « Horizon 2080 »', texte: 'Une serre pour mission spatiale, en équipe. On a fini 3e. (Photo : NASA)' },
  { nom: 'Projets', lieu: 'Mes projets', texte: 'Touchez un écran pour voir le projet.' },
  { nom: 'La suite', lieu: 'La suite', texte: 'Je cherche un stage ou une alternance. Peut-être chez vous ?' },
];
const DERNIERE = ETAPES.length - 1;

const Voyage = () => {
  const section = useRef(null);
  const canvas = useRef(null);
  const [etape, setEtape] = useState(0);
  const [pret, setPret] = useState(false);
  const [sans3d, setSans3d] = useState(false);

  useEffect(() => {
    let voyage = null;
    let fini = false;
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const lire = () => {
      const el = section.current;
      if (!el) return 0;
      return Math.min(1, Math.max(0, -el.getBoundingClientRect().top / (el.offsetHeight - window.innerHeight)));
    };
    const defiler = () => {
      const t = lire();
      voyage?.allerA(t);
      setEtape(Math.round(t * DERNIERE));
    };
    const veille = new IntersectionObserver(([e]) => voyage?.activer(e.isIntersecting && !document.hidden));
    const visibilite = () => voyage?.activer(!document.hidden && section.current.getBoundingClientRect().bottom > 0);

    // La 3D est chargée à part : le reste du site s'affiche sans l'attendre
    import('./monde.js')
      .then(({ creerVoyage }) => {
        if (fini) return;
        voyage = creerVoyage(canvas.current, {
          calme,
          leger: window.innerWidth < 768 || (navigator.hardwareConcurrency || 8) <= 4,
          surProjet: (id) => { window.location.hash = id; },
          surPret: () => !fini && setPret(true),
          surPerte: () => !fini && setSans3d(true),
        });
        voyage.demarrer(lire());
        veille.observe(section.current);
      })
      .catch(() => !fini && setSans3d(true));

    window.addEventListener('scroll', defiler, { passive: true });
    window.addEventListener('resize', defiler);
    document.addEventListener('visibilitychange', visibilite);
    defiler();
    return () => {
      fini = true;
      window.removeEventListener('scroll', defiler);
      window.removeEventListener('resize', defiler);
      document.removeEventListener('visibilitychange', visibilite);
      veille.disconnect();
      voyage?.detruire();
    };
  }, []);

  const allerEtape = (i) => {
    const el = section.current;
    window.scrollTo({ top: el.offsetTop + (i / DERNIERE) * (el.offsetHeight - window.innerHeight) + 1, behavior: 'smooth' });
  };

  return (
    <section ref={section} aria-label="Mon parcours, d'Abidjan à Paris" className={`sombre relative ${sans3d ? 'h-[500vh]' : 'h-[850vh] md:h-[1000vh]'}`}>
      <div className="sticky top-0 h-screen overflow-hidden bg-black" style={{ height: '100svh' }}>
        {/* Photo fixe : visible tout de suite, et à la place de la 3D si l'appareil ne la gère pas */}
        {ETAPES.map((e, i) => e.photo && (i === 0 || sans3d) && (
          <img key={e.photo} src={`/voyage/${e.photo}-m.webp`} alt="" className={`absolute inset-0 w-full h-full object-cover ${i === 0 ? 'object-[72%_14%]' : ''} transition-opacity duration-700 ${!sans3d || i === etape ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${pret && !sans3d ? 'opacity-100' : 'opacity-0'}`} />
        <div className="absolute inset-x-0 bottom-0 h-1/2 pointer-events-none bg-gradient-to-t from-black/85 to-transparent" />
        <a href="#accueil" className="absolute top-4 left-5 sm:left-8 text-white lien decoration-white/60 hover:decoration-white [text-shadow:0_1px_4px_#000]">Retour au site</a>

        <div className="absolute inset-x-0 bottom-0 px-5 sm:px-8 pb-5 sm:pb-7 text-white flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-10">
          <div className="grid items-end">
            {ETAPES.map((e, i) => (
              <div key={e.nom} aria-hidden={i !== etape} className={`[grid-area:1/1] max-w-md transition-opacity duration-300 ${i === etape ? '' : 'opacity-0 invisible'}`}>
                <p className="font-semibold">{e.lieu}</p>
                <p>{e.texte}</p>
              </div>
            ))}
          </div>
          <nav aria-label="Étapes du voyage" className="flex items-center gap-5 shrink-0">
            <span className="tabular-nums text-white/80">{etape + 1} / {ETAPES.length}</span>
            <button onClick={() => allerEtape(etape - 1)} disabled={etape === 0} className="lien decoration-white/60 hover:decoration-white disabled:opacity-40">Précédent</button>
            {etape < DERNIERE
              ? <button onClick={() => allerEtape(etape + 1)} className="lien decoration-white/60 hover:decoration-white">Suivant</button>
              : <a href="#accueil" className="lien decoration-white/60 hover:decoration-white">Terminer</a>}
          </nav>
        </div>
      </div>
    </section>
  );
};

export default Voyage;
