import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, Menu, X } from 'lucide-react';
import Voyage from './voyage/Voyage.jsx';
import Projet from './Projet.jsx';
import {
  CHEMINS, CREDITS, CV, EMAIL, FORMULAIRE, GITHUB, INFOS, LINKEDIN, LOGOS_CODE, LOGOS_EQUIPE, METHODE, PARCOURS, PASSIONS, PROJETS, PROJETS_ECOLE, SAVOIRS,
} from './contenu.js';

const MENU = [['Profil', '#profil'], ['Projets', '#projets'], ['Méthode', '#methode'], ['Savoir-faire', '#savoirs'], ['Parcours', '#parcours'], ['Mon univers', '#univers']];

const Entete = () => {
  const [ouvert, setOuvert] = useState(false);
  const [jour, setJour] = useState(false);
  const [ici, setIci] = useState('');

  // Sombre pendant le voyage, clair une fois le jour levé
  useEffect(() => {
    const lire = () => {
      setJour((document.getElementById('profil')?.getBoundingClientRect().top ?? 1) < 90);
      // La rubrique en cours est soulignée dans le menu
      const vues = [...MENU.map(([, lien]) => lien), '#contact'].filter((lien) => (document.querySelector(lien)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.4);
      setIci(vues.at(-1) ?? '');
    };
    lire();
    window.addEventListener('scroll', lire, { passive: true });
    return () => window.removeEventListener('scroll', lire);
  }, []);

  const clair = jour || ouvert;
  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${clair ? 'bg-white text-nuit border-b border-nuit/10' : 'sombre text-white bg-gradient-to-b from-black/60 to-transparent'}`}>
      <div className="max-w-7xl mx-auto px-5 sm:px-6 h-[4.5rem] flex items-center justify-between">
        <a href="#accueil" className="font-titre font-semibold text-xl tracking-[-0.02em]">Mohamed Sanogo</a>
        <nav aria-label="Menu principal" className="hidden lg:flex items-center gap-7 font-medium">
          {MENU.map(([nom, lien]) => <a key={lien} href={lien} aria-current={ici === lien ? 'true' : undefined} className={`underline-offset-8 decoration-2 hover:underline ${ici === lien ? 'underline text-lagune' : ''}`}>{nom}</a>)}
          <a href="#contact" className={clair ? 'bouton-bleu !py-2.5' : 'bouton-clair !py-2.5'}>Me contacter</a>
        </nav>
        <button type="button" className="lg:hidden p-2 -mr-2" aria-expanded={ouvert} aria-label={ouvert ? 'Fermer le menu' : 'Ouvrir le menu'} onClick={() => setOuvert(!ouvert)}>
          {ouvert ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>
      {ouvert && (
        <nav aria-label="Menu principal" className="lg:hidden px-5 pb-6 bg-white">
          {[...MENU, ['Me contacter', '#contact']].map(([nom, lien]) => (
            <a key={lien} href={lien} onClick={() => setOuvert(false)} className="block py-3.5 border-t border-nuit/10 font-titre text-2xl font-semibold">{nom}</a>
          ))}
        </nav>
      )}
    </header>
  );
};

const Loupe = ({ media, fermer }) => {
  const bouton = useRef(null);
  useEffect(() => {
    const avant = document.activeElement;
    bouton.current?.focus();
    const touche = (e) => e.key === 'Escape' && fermer();
    window.addEventListener('keydown', touche);
    return () => { window.removeEventListener('keydown', touche); avant?.focus?.({ preventScroll: true }); };
  }, [fermer]);
  return (
    <div role="dialog" aria-modal="true" aria-label={media.titre} className="sombre fixed inset-0 z-50 bg-nuit/95 grid place-items-center p-4" onClick={fermer}>
      <button ref={bouton} type="button" onClick={fermer} aria-label="Fermer" className="absolute top-4 right-4 w-11 h-11 grid place-items-center rounded-full bg-white text-nuit"><X size={22} /></button>
      <div onClick={(e) => e.stopPropagation()}>
        {media.type === 'video'
          ? <video src={media.src} controls autoPlay className="max-w-full max-h-[84vh] rounded-md" />
          : <img src={media.src} alt={media.titre} className="max-w-full max-h-[84vh] rounded-md" />}
        <p className="mt-3 text-center text-white">{media.titre}</p>
      </div>
    </div>
  );
};

const Bandeau = ({ logos, inverse }) => (
  <div className="overflow-hidden">
    <ul className={`defile ${inverse ? 'defile-inverse' : ''}`}>
      {[0, 1].flatMap((tour) => logos.map((l) => (
        <li key={`${tour}-${l.nom}`} aria-hidden={tour === 1} className="flex items-center gap-3 pr-12 py-3 shrink-0 text-lg font-medium">
          <img src={l.icone} alt="" className="w-8 h-8 object-contain" />{l.nom}
        </li>
      )))}
    </ul>
  </div>
);

const Contact = () => {
  const [etat, setEtat] = useState('repos'); // repos, envoi, envoye, erreur

  // Le message n'est annoncé comme envoyé que si le service l'a bien reçu
  const envoyer = async (e) => {
    e.preventDefault();
    setEtat('envoi');
    try {
      const reponse = await fetch(FORMULAIRE, { method: 'POST', headers: { Accept: 'application/json' }, body: new FormData(e.currentTarget) });
      setEtat(reponse.ok ? 'envoye' : 'erreur');
    } catch {
      setEtat('erreur');
    }
  };
  const champ = 'mt-2 w-full rounded-md border border-white/30 bg-nuit/60 px-4 py-3 text-white placeholder:text-white/55 focus:border-phare focus:outline-none focus:ring-2 focus:ring-phare/60';

  return (
    <section id="contact" className="sombre relative bg-nuit text-white overflow-hidden">
      <img src="/voyage/pont-ado-m.webp" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[50%_38%]" />
      <div className="absolute inset-0 bg-gradient-to-b from-nuit/70 via-nuit/75 to-nuit" />
      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 py-24 sm:py-32 grid lg:grid-cols-2 gap-14 lg:gap-20">
        <div>
          <h2 className="titre-section">Parlons de votre équipe.</h2>
          <p className="mt-6 text-lg text-white/90 leading-relaxed max-w-[46ch]">Un stage, une alternance ou une simple question : écrivez-moi, je réponds vite.</p>
          <ul className="mt-9 space-y-3 text-lg font-medium">
            <li><a href={`mailto:${EMAIL}`} className="underline decoration-white/40 decoration-2 underline-offset-[6px] hover:decoration-phare break-all">{EMAIL}</a></li>
            <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="underline decoration-white/40 decoration-2 underline-offset-[6px] hover:decoration-phare">LinkedIn</a></li>
            <li><a href={GITHUB} target="_blank" rel="noopener noreferrer" className="underline decoration-white/40 decoration-2 underline-offset-[6px] hover:decoration-phare">GitHub</a></li>
          </ul>
        </div>
        {etat === 'envoye' ? (
          <div role="status" className="self-start border-l-4 border-phare pl-6">
            <p className="font-titre text-3xl font-semibold">Message envoyé.</p>
            <p className="mt-2 text-lg text-white/90">Merci. Je vous réponds par e-mail.</p>
          </div>
        ) : (
          <form onSubmit={envoyer} className="space-y-5 font-medium">
            <div className="grid sm:grid-cols-2 gap-5">
              <label className="block">Votre nom<input type="text" name="name" autoComplete="name" required className={champ} /></label>
              <label className="block">Votre e-mail<input type="email" name="email" autoComplete="email" required className={champ} /></label>
            </div>
            <label className="block">Votre message<textarea name="message" rows={5} required className={`${champ} resize-y`} /></label>
            <button type="submit" disabled={etat === 'envoi'} className="bouton-clair disabled:opacity-60">{etat === 'envoi' ? 'Envoi en cours…' : 'Envoyer le message'}</button>
            {etat === 'erreur' && (
              <p role="alert" className="text-phare">Le message n'est pas parti. Écrivez directement à <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>.</p>
            )}
          </form>
        )}
      </div>
      <footer className="relative max-w-7xl mx-auto px-5 sm:px-6 py-8 border-t border-white/20 flex flex-col md:flex-row justify-between gap-5 text-sm text-white/80">
        <p>Mohamed Ismael Sanogo, 2026</p>
        <details className="max-w-lg">
          <summary className="cursor-pointer hover:text-white">Crédits photos du voyage</summary>
          <p className="mt-3 leading-relaxed">
            Photos recadrées et retouchées, via Wikimedia Commons :{' '}
            {CREDITS.map((c, i) => (
              <React.Fragment key={c.url}>
                {i > 0 && ', '}<a className="underline hover:text-white" href={c.url} target="_blank" rel="noopener noreferrer">{c.sujet}</a> {c.auteur} (<a className="underline hover:text-white" href={c.licenceUrl} target="_blank" rel="noopener noreferrer">{c.licence}</a>)
              </React.Fragment>
            ))}. Serre spatiale et images de la Terre : NASA.
          </p>
        </details>
      </footer>
    </section>
  );
};

const App = () => {
  const [media, setMedia] = useState(null);
  const [accueil, setAccueil] = useState(true);
  const fermer = useCallback(() => setMedia(null), []);

  useEffect(() => {
    const t = setTimeout(() => setAccueil(false), 4000);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="overflow-x-clip">
      <Entete />
      {media && <Loupe media={media} fermer={fermer} />}
      {accueil && (
        <p className="monte hidden sm:block fixed top-24 right-6 z-30 rounded-md bg-white text-nuit px-5 py-3 font-medium shadow-lg">Bienvenue sur mon portfolio, bonne visite !</p>
      )}

      <Voyage cv={CV} />
      {/* Le jour se lève : du noir de l'espace au blanc de la page */}
      <div aria-hidden="true" className="h-[38vh] bg-[linear-gradient(#000,#0A1A33_22%,#2C5AA8_52%,#A9C4EA_78%,#fff)]" />

      <main>
        <section id="profil" className="scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-6 pt-10 pb-24 sm:pb-36 grid lg:grid-cols-12 gap-x-12 gap-y-12 items-end">
          <div className="lg:col-span-8">
            <h2 className="font-titre font-semibold text-[2.6rem] leading-[1] sm:text-7xl lg:text-[5.2rem] tracking-[-0.035em]">Je construis des applications complètes, de l’écran à la base de données.</h2>
            <p className="mt-8 text-lg sm:text-xl text-ardoise leading-relaxed max-w-[58ch]">Je m’appelle Mohamed Ismael Sanogo, développeur full stack passionné d’IA. J’aime partir d’un vrai problème, une facture payée deux fois ou un trajet introuvable, et livrer l’outil qui le règle.</p>
            <p className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href="#projets" className="bouton-bleu">Voir mes projets</a>
              <a href={CV} download className="lien font-semibold">Télécharger mon CV</a>
            </p>
          </div>
          <div className="lg:col-span-4">
            <div className="rounded-md overflow-hidden bg-[linear-gradient(#2F63B4,#A9C4EA_75%,#DCE7F6)] max-w-sm lg:max-w-none">
              <img src="/maphoto.png" alt="Mohamed Ismael Sanogo" width="433" height="577" className="w-full aspect-[4/5] object-cover object-bottom scale-110 origin-bottom" />
            </div>
          </div>
          <dl className="lg:col-span-12 border-t-2 border-nuit grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10">
            {INFOS.map(([cle, valeur]) => (
              <div key={cle} className="py-5 border-b border-nuit/15 lg:border-b-0"><dt className="font-semibold">{cle}</dt><dd className="mt-1 text-ardoise leading-relaxed">{valeur}</dd></div>
            ))}
          </dl>
          <nav aria-label="Par où commencer" className="lg:col-span-12 grid lg:grid-cols-12 gap-x-12 gap-y-6">
            <h2 className="lg:col-span-4 font-titre text-3xl sm:text-4xl font-semibold tracking-[-0.025em]">Par où commencer ?</h2>
            <ul className="lg:col-span-8 border-t-2 border-nuit">
              {CHEMINS.map(([question, reponse, lien]) => (
                <li key={lien} className="border-b border-nuit/15">
                  <a href={lien} className="group grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_1fr_auto] items-center gap-x-6 py-4 transition-colors hover:text-lagune">
                    <span className="font-titre text-xl font-semibold tracking-[-0.01em]">{question}</span>
                    <span className="text-ardoise group-hover:text-lagune row-start-2 sm:row-start-auto">{reponse}</span>
                    <ArrowDown size={20} aria-hidden="true" className="row-span-2 sm:row-span-1 text-lagune transition-transform group-hover:translate-y-1" />
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </section>

        <section id="projets" className="scroll-mt-24 max-w-7xl mx-auto px-5 sm:px-6 pb-24 sm:pb-36">
          <h2 className="titre-section max-w-[14ch]">Des outils qui servent à quelqu’un.</h2>
          <div className="mt-14 sm:mt-20 space-y-20 sm:space-y-28">
            {PROJETS.map((p) => <Projet key={p.id} {...p} enPause={!!media} onZoom={setMedia} />)}
          </div>
          <h2 className="titre-section !text-3xl sm:!text-5xl mt-28 sm:mt-40 pt-10 border-t-2 border-nuit">Là où j’ai appris</h2>
          <div className="mt-12 grid md:grid-cols-2 gap-x-12 gap-y-20">
            {PROJETS_ECOLE.map((p) => <Projet key={p.id} {...p} compact enPause={!!media} onZoom={setMedia} />)}
          </div>
        </section>

        <section id="methode" className="scroll-mt-16 bg-brume">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 py-24 sm:py-32">
            <h2 className="titre-section">Comment je travaille</h2>
            <ol className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-12">
              {METHODE.map(([nom, texte], i) => (
                <li key={nom} className="border-t-2 border-nuit pt-5">
                  <h3 className="font-titre text-2xl font-semibold tracking-[-0.02em]"><span className="text-lagune">{i + 1}.</span> {nom}</h3>
                  <p className="mt-3 text-ardoise leading-relaxed">{texte}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="savoirs" className="scroll-mt-16 py-24 sm:py-36">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 grid lg:grid-cols-12 gap-x-12 gap-y-10">
            <div className="lg:col-span-4">
              <h2 className="titre-section">Savoir-faire</h2>
              <p className="mt-6 text-ardoise leading-relaxed max-w-[40ch]">Je n’affiche que ce que j’ai vraiment utilisé dans un projet, à l’école ou pour moi.</p>
            </div>
            <dl className="lg:col-span-8 border-t-2 border-nuit">
              {SAVOIRS.map(([domaine, liste]) => (
                <div key={domaine} className="py-5 border-b border-nuit/15 sm:grid sm:grid-cols-[13rem_1fr] sm:items-baseline">
                  <dt className="font-titre text-xl font-semibold tracking-[-0.01em]">{domaine}</dt><dd className="mt-1 sm:mt-0 text-lg text-ardoise">{liste}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="mt-16 space-y-2">
            <Bandeau logos={LOGOS_CODE} />
            <Bandeau logos={[...LOGOS_EQUIPE, ...LOGOS_EQUIPE]} inverse />
          </div>
        </section>

        <section id="parcours" className="scroll-mt-16 bg-brume">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 py-24 sm:py-32 grid lg:grid-cols-12 gap-x-12 gap-y-14">
            <div className="lg:col-span-8">
              <h2 className="titre-section">Parcours</h2>
              <ol className="mt-12 border-t-2 border-nuit">
                {PARCOURS.map(([date, titre, lieu, texte]) => (
                  <li key={date} className="py-6 border-b border-nuit/15 sm:grid sm:grid-cols-[9rem_1fr]">
                    <p className="font-semibold text-lagune tabular-nums">{date}</p>
                    <div>
                      <h3 className="font-titre text-xl sm:text-2xl font-semibold tracking-[-0.015em]">{titre}</h3>
                      <p className="font-medium">{lieu}</p>
                      {texte && <p className="mt-2 text-ardoise leading-relaxed max-w-[62ch]">{texte}</p>}
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-4 lg:pt-28">
              <a href={CV} target="_blank" rel="noopener noreferrer" className="block shadow-[0_18px_50px_rgba(10,26,51,.18)]" aria-label="Ouvrir mon CV en PDF">
                <img src="/cv-apercu.webp" alt="Aperçu de mon CV" loading="lazy" className="w-full" />
              </a>
              <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
                <a href={CV} download className="bouton-bleu">Télécharger mon CV</a>
                <a href={CV} target="_blank" rel="noopener noreferrer" className="lien">L’ouvrir</a>
              </p>
            </div>
          </div>
        </section>

        <section id="univers" className="scroll-mt-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-6 py-24 sm:py-36 grid lg:grid-cols-12 gap-x-12 gap-y-12 items-center">
            <div className="lg:col-span-7 overflow-hidden rounded-md">
              <img src="/univers-sport.webp" alt="Des haltères rangés sur leur support, dans une salle de sport" loading="lazy" className="w-full aspect-[4/3] object-cover" />
            </div>
            <div className="lg:col-span-5">
              <h2 className="titre-section">Mon univers</h2>
              <p className="mt-6 text-xl leading-relaxed">Ma passion, c’est la salle de sport. C’est là que je trouve l’inspiration.</p>
              <ul className="mt-9 border-t-2 border-nuit">
                {PASSIONS.map(([nom, detail]) => (
                  <li key={nom} className="py-3.5 border-b border-nuit/15 flex flex-wrap items-baseline justify-between gap-x-5">
                    <span className="font-titre text-2xl font-semibold tracking-[-0.02em]">{nom}</span>
                    {detail && <span className="text-ardoise">{detail}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <Contact />
      </main>
    </div>
  );
};

export default App;
