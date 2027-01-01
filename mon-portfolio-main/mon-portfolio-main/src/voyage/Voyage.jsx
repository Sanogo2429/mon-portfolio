import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowUp } from 'lucide-react';
import { Signal } from '../Signal.jsx';

const ETAPES = [
  { nom: 'Akwaba', photo: 'pont-ado', lieu: "Akwaba ! Pont Alassane Ouattara, Abidjan" },
  { nom: 'Abidjan', droite: true, photo: 'pont-plateau', lieu: "Abidjan, Côte d'Ivoire, à partir de 2022", titre: 'Tout commence ici.', texte: 'Un bac scientifique, puis maths, physique, chimie et technologie à l’université Félix Houphouët-Boigny de Cocody. La logique est là, le code peut arriver.' },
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
          surProjet: (id) => {
            window.dispatchEvent(new CustomEvent('ouvrir-projet', { detail: id }));
            // On attend que la ligne soit dépliée avant d'y aller
            setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: calme ? 'auto' : 'smooth', block: 'start' }), 80);
          },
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
        {/* Le panneau de l'étape */}
        <div className="absolute inset-x-0 bottom-[4.5rem] lg:bottom-[6.25rem] sm:px-6 lg:px-8 pointer-events-none">
          {ETAPES.map((e, i) => {
            const ici = i === etape;
            return (
              <div key={e.nom} aria-hidden={!ici} className={`absolute inset-x-0 sm:left-6 lg:left-8 sm:right-6 lg:right-8 bottom-0 flex ${e.droite ? 'sm:justify-end' : ''} transition-all duration-300 ${ici ? 'opacity-100' : `opacity-0 invisible ${i < etape ? '-translate-y-6' : 'translate-y-6'}`}`}>
                <div className={`w-full sm:w-[31rem] flex bg-encre/[.985] text-white ${ici ? 'pointer-events-auto' : ''}`}>
                  <span aria-hidden="true" className="w-12 sm:w-16 shrink-0 bg-jaune text-encre grid place-items-start justify-center pt-4 sm:pt-5 text-3xl sm:text-4xl font-bold">{i + 1}</span>
                  <div className="p-4 sm:p-6 min-w-0">
                    <p className="text-jaune font-bold text-sm sm:text-base">{e.lieu}</p>
                    {i === 0 ? (
                      <>
                        <h1 className="mt-1.5 text-[1.65rem] sm:text-4xl tracking-[-0.035em] leading-[1.08]">Mohamed Ismael Sanogo</h1>
                        <p className="mt-2.5 text-[15px] sm:text-lg leading-relaxed">Développeur full stack passionné d'IA. Mon histoire va d'Abidjan à Paris, et un peu plus haut.</p>
                      </>
                    ) : (
                      <>
                        <h2 className="mt-1.5 text-[1.65rem] sm:text-4xl tracking-[-0.035em] leading-[1.08]">{e.titre}</h2>
                        <p className="mt-2.5 text-[15px] sm:text-lg leading-relaxed">{e.texte}</p>
                        {i === DERNIERE && (
                          <p className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-4">
                            <Signal href="#contact" jaune>Me contacter</Signal>
                            <a href={cv} download className="lien">Mon CV</a>
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* La ligne : où l'on est, ce qui vient après, et comment passer */}
        <nav aria-label="Étapes du voyage" className="absolute inset-x-0 bottom-0 bg-encre/[.985] text-white h-[4.5rem] lg:h-20 flex items-stretch">
          <ol className="hidden lg:grid flex-1 relative content-center" style={{ gridTemplateColumns: `repeat(${ETAPES.length}, minmax(0, 1fr))` }}>
            <li aria-hidden="true" className="absolute top-[1.45rem] h-1.5 bg-volet" style={{ left: `${50 / ETAPES.length}%`, right: `${50 / ETAPES.length}%` }}>
              <div ref={barre} className="h-full bg-jaune origin-left" style={{ transform: 'scaleX(0)' }} />
            </li>
            {ETAPES.map((e, i) => (
              <li key={e.nom} className="relative">
                <button onClick={() => allerEtape(i)} aria-current={i === etape ? 'step' : undefined} className="group w-full flex flex-col items-center gap-1.5">
                  <span className={`block w-5 h-5 rounded-full border-4 transition-colors ${i === etape ? 'bg-white border-jaune' : i < etape ? 'bg-jaune border-jaune' : 'bg-encre border-white/70 group-hover:bg-white'}`} />
                  <span className={`text-[13px] xl:text-sm whitespace-nowrap ${i === etape ? 'text-jaune font-bold' : 'text-white/90 group-hover:text-white'}`}>{e.nom}</span>
                </button>
              </li>
            ))}
          </ol>
          <p className="lg:hidden flex-1 self-center pl-4 text-sm leading-relaxed" aria-live="polite">
            <b>Étape {etape + 1} sur {ETAPES.length}</b><br /><a href="#profil" className="underline underline-offset-4">Passer le voyage</a>
          </p>
          <a href="#profil" className="hidden lg:flex items-center px-5 hover:bg-volet">Passer</a>
          <button onClick={() => allerEtape(etape - 1)} disabled={etape === 0} aria-label="Étape précédente" className="w-14 grid place-items-center border-l-2 border-volet hover:bg-volet disabled:opacity-35 disabled:hover:bg-transparent"><ArrowUp size={22} strokeWidth={2.6} /></button>
          {etape < DERNIERE
            ? <button onClick={() => allerEtape(etape + 1)} className="bg-jaune text-encre font-bold px-5 lg:px-8 flex items-center gap-3 hover:bg-white transition-colors">Suivant <ArrowDown size={22} strokeWidth={2.6} /></button>
            : <a href="#profil" className="bg-jaune text-encre font-bold px-5 lg:px-8 flex items-center gap-3 hover:bg-white transition-colors">Entrer <ArrowDown size={22} strokeWidth={2.6} /></a>}
        </nav>
      </div>
    </section>
  );
};

export default Voyage;
