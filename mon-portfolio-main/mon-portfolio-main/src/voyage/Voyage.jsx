import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';

const ETAPES = [
  { nom: 'Akwaba', photo: 'pont-ado', lieu: "Akwaba ! Pont Alassane Ouattara, Abidjan" },
  { nom: 'Abidjan', droite: true, photo: 'pont-plateau', lieu: "Abidjan, Côte d'Ivoire, 2022", titre: 'Tout commence ici.', texte: 'Je décroche mon bac scientifique à Abidjan. La logique, les maths : le terrain est prêt pour le code.' },
  { nom: 'Le vol', lieu: 'Quelque part au-dessus de la mer', titre: 'Cap sur la France.', texte: 'Près de 5 000 kilomètres, une valise, et une idée fixe : apprendre à construire des applications.' },
  { nom: 'Paris', droite: true, photo: 'paris', lieu: 'ESIEA, de 2024 à 2026', titre: "J'apprends en construisant.", texte: 'Cookify en PHP, la serre Gaïa en Arduino et C#, puis SafeSchool, où je suis chef de projet.' },
  { nom: 'Roissy', photo: 'roissy', lieu: 'Aéroport Paris-CDG, de 2025 à 2026', titre: 'La semaine le code, le week-end la sûreté.', texte: "Seize mois agent de sûreté à Roissy, les samedis et dimanches. J'y ai appris la rigueur, la vigilance et le sang-froid." },
  { nom: 'La Défense', photo: 'defense', lieu: 'EPSI Paris – Courbevoie, depuis 2026', titre: 'Je passe à la vitesse supérieure.', texte: '3e année de Bachelor Informatique : applications complètes, tests, Docker, et mes débuts en machine learning.' },
  { nom: 'Serre', photo: 'serre', lieu: 'Workshop « Horizon 2080 », 3e place', titre: 'Faire pousser des plantes dans l’espace.', texte: 'En équipe, nous avons fabriqué une serre pour mission spatiale. ESP32, capteurs, pompe : elle arrose chaque plante selon ses besoins.' },
  { nom: 'Projets', lieu: 'En orbite en ce moment', titre: 'Ce que je construis.', texte: 'Assistant factures, DS Covoit, IsMoc Studio, SafeSchool. Touchez un écran pour ouvrir le projet.' },
  { nom: 'Et après ?', lieu: 'Prochaine destination', titre: 'Votre équipe.', texte: 'Je cherche un stage ou une alternance en développement full stack et en IA. Un nouveau jour se lève, il ne manque que vous.' },
];
const DERNIERE = ETAPES.length - 1;

const Voyage = ({ cv }) => {
  const section = useRef(null);
  const canvas = useRef(null);
  const barre = useRef(null);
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
      if (barre.current) barre.current.style.transform = `scaleX(${t})`;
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
          surProjet: (id) => document.getElementById(id)?.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'center' }),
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
    <section id="accueil" ref={section} aria-label="Mon parcours, d'Abidjan à Paris" className={`sombre relative ${sans3d ? 'h-[500vh]' : 'h-[850vh] md:h-[1000vh]'}`}>
      <div className="sticky top-0 h-screen overflow-hidden bg-black" style={{ height: '100svh' }}>
        {/* Photo fixe : visible tout de suite, et à la place de la 3D si l'appareil ne la gère pas */}
        {ETAPES.map((e, i) => e.photo && (i === 0 || sans3d) && (
          <img key={e.photo} src={`/voyage/${e.photo}-m.webp`} alt="" className={`absolute inset-0 w-full h-full object-cover ${i === 0 ? 'object-[72%_14%]' : ''} transition-opacity duration-700 ${!sans3d || i === etape ? 'opacity-100' : 'opacity-0'}`} />
        ))}
        <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${pret && !sans3d ? 'opacity-100' : 'opacity-0'}`} />
        {/* Voile pour garder le texte lisible */}
        <div className="absolute inset-0 pointer-events-none md:hidden bg-gradient-to-t from-black/95 via-black/60 via-40% to-transparent to-70%" />
        <div className={`absolute inset-0 pointer-events-none hidden md:block transition-opacity duration-700 bg-gradient-to-r from-black/80 via-black/40 via-35% to-transparent to-65% ${ETAPES[etape].droite ? 'opacity-0' : ''}`} />
        <div className={`absolute inset-0 pointer-events-none hidden md:block transition-opacity duration-700 bg-gradient-to-l from-black/85 via-black/45 via-40% to-transparent to-70% ${ETAPES[etape].droite ? '' : 'opacity-0'}`} />
        <div className="absolute inset-x-0 bottom-0 h-40 pointer-events-none bg-gradient-to-t from-black to-transparent" />

        <div className="absolute inset-0 pointer-events-none">
          <div className="relative h-full max-w-7xl mx-auto px-5 sm:px-6">
            {ETAPES.map((e, i) => {
              const ici = i === etape;
              return (
                <div
                  key={e.nom}
                  aria-hidden={!ici}
                  className={`absolute left-5 right-5 sm:left-6 bottom-24 md:bottom-auto md:top-1/2 md:w-[27rem] lg:w-[31rem] ${e.droite ? 'md:left-auto md:right-6' : 'md:right-auto'} transition-all duration-500 ${ici ? 'opacity-100 translate-y-0 md:-translate-y-1/2' : `opacity-0 invisible ${i < etape ? '-translate-y-8 md:-translate-y-[65%]' : 'translate-y-8 md:-translate-y-[35%]'}`}`}
                >
                  <p className="text-white font-semibold mb-2 sm:text-lg [text-shadow:0_1px_6px_rgba(0,0,0,.6)] sm:mb-3">{e.lieu}</p>
                  {i === 0 ? (
                    <>
                      <h1 className="text-[2.5rem] sm:text-6xl lg:text-7xl font-titre font-semibold tracking-[-0.035em] text-white leading-[0.98]">Mohamed Ismael Sanogo</h1>
                      <p className="mt-4 text-base sm:text-xl text-white/90 leading-relaxed">Développeur full stack passionné d'IA. Mon histoire va d'Abidjan à Paris, et un peu plus haut.</p>
                      <div className="mt-6 flex flex-wrap gap-3 pointer-events-auto">
                        <button onClick={() => allerEtape(1)} className="bouton-clair">
                          Commencer le voyage <ArrowDown size={16} className="motion-safe:animate-bounce" />
                        </button>
                        <a href="#profil" className="inline-flex items-center gap-2 rounded-md border border-white/50 bg-black/30 px-5 py-3 font-semibold text-white transition-colors hover:border-white hover:bg-black/50">Aller droit au but</a>
                      </div>
                      <p className="mt-4 text-sm sm:text-base text-white/85">Faites défiler la page : chaque étape raconte un moment de mon parcours.</p>
                    </>
                  ) : (
                    <>
                      <h2 className="text-3xl sm:text-5xl font-titre font-semibold tracking-[-0.03em] text-white leading-[1.02]">{e.titre}</h2>
                      <p className="mt-3 sm:mt-4 text-[15px] sm:text-lg text-white/90 leading-relaxed">{e.texte}</p>
                      {i === DERNIERE && (
                        <div className={`mt-6 flex flex-wrap gap-3 ${ici ? 'pointer-events-auto' : ''}`}>
                          <a href="#contact" className="bouton-clair">Me contacter</a>
                          <a href={cv} download className="inline-flex items-center gap-2 rounded-md border border-white/50 bg-black/30 px-5 py-3 font-semibold text-white transition-colors hover:border-white hover:bg-black/50">Télécharger mon CV</a>
                        </div>
                      )}
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Guide : où l'on est, ce qui vient après, et comment passer */}
        <nav aria-label="Étapes du voyage" className="absolute inset-x-0 bottom-0 pb-5 lg:pb-6">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 flex items-end justify-between gap-4 lg:gap-10">
            <ol className="hidden lg:grid flex-1 relative" style={{ gridTemplateColumns: `repeat(${ETAPES.length}, minmax(0, 1fr))` }}>
              <li aria-hidden="true" className="absolute top-[5px] h-0.5 bg-white/30" style={{ left: `${50 / ETAPES.length}%`, right: `${50 / ETAPES.length}%` }}>
                <div ref={barre} className="h-full bg-phare origin-left" style={{ transform: 'scaleX(0)' }} />
              </li>
              {ETAPES.map((e, i) => (
                <li key={e.nom} className="relative">
                  <button onClick={() => allerEtape(i)} aria-current={i === etape ? 'step' : undefined} className="group w-full flex flex-col items-center gap-2.5">
                    <span className={`block w-3 h-3 rounded-full border-2 transition-all ${i === etape ? 'bg-phare border-phare scale-125' : i < etape ? 'bg-phare border-phare' : 'bg-nuit border-white/80 group-hover:bg-white'}`} />
                    <span className={`text-xs xl:text-sm font-semibold whitespace-nowrap [text-shadow:0_1px_4px_rgba(0,0,0,.9)] ${i === etape ? 'text-phare' : 'text-white/85 group-hover:text-white'}`}>{e.nom}</span>
                  </button>
                </li>
              ))}
            </ol>
            <p className="lg:hidden text-white text-sm leading-snug" aria-live="polite">
              <span className="font-semibold">Étape {etape + 1} sur {ETAPES.length}</span><br />
              <a href="#profil" className="underline underline-offset-4 text-white/90">Passer le voyage</a>
            </p>
            <div className="flex items-center gap-2">
              <a href="#profil" className="hidden lg:inline text-sm font-semibold text-white/90 hover:text-white underline underline-offset-4 mr-3">Passer</a>
              <button onClick={() => allerEtape(etape - 1)} disabled={etape === 0} aria-label="Étape précédente" className="w-11 h-11 grid place-items-center rounded-md border border-white/50 bg-black/40 text-white transition-colors hover:border-white disabled:opacity-35"><ArrowUp size={18} /></button>
              {etape < DERNIERE
                ? <button onClick={() => allerEtape(etape + 1)} className="bouton-clair h-11 !py-0">Suivant <ArrowDown size={16} /></button>
                : <a href="#profil" className="bouton-clair h-11 !py-0">Voir le site <ArrowDown size={16} /></a>}
            </div>
          </div>
        </nav>
      </div>
    </section>
  );
};

export default Voyage;
