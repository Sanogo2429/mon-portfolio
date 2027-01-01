import React, { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { CREDITS, CV, EMAIL, FORMULAIRE, GITHUB, LINKEDIN, PARCOURS, PASSIONS, PROJETS, PROJETS_ECOLE, SAVOIRS } from './contenu.js';

// Le voyage en 3D n'est chargé que si on le demande
const Voyage = lazy(() => import('./voyage/Voyage.jsx'));

const Loupe = ({ projet, fermer }) => {
  const [n, setN] = useState(0);
  const boite = useRef(null);
  const total = projet.vues.length;
  const { type, src, titre } = projet.vues[n];

  useEffect(() => {
    const avant = document.activeElement;
    boite.current.showModal();
    return () => avant?.focus?.({ preventScroll: true });
  }, []);

  const touche = (e) => {
    if (e.key === 'ArrowRight') setN((n + 1) % total);
    if (e.key === 'ArrowLeft') setN((n - 1 + total) % total);
  };
  return (
    <dialog ref={boite} onClose={fermer} onKeyDown={touche} onClick={(e) => e.target === boite.current && boite.current.close()} aria-label={projet.titre} className="p-0 bg-white max-w-[min(94vw,1100px)] max-h-[94vh] backdrop:bg-black/75">
      <div className="p-3 sm:p-4">
        {type === 'video'
          ? <video key={src} src={src} controls autoPlay className="max-w-full max-h-[76vh] mx-auto" />
          : <img key={src} src={src} alt={titre} className="max-w-full max-h-[76vh] mx-auto" />}
        <div className="mt-3 flex flex-wrap justify-between gap-x-8 gap-y-2">
          <span>{titre}{total > 1 && <span className="text-gris"> ({n + 1} / {total})</span>}</span>
          <span className="flex gap-5">
            {total > 1 && <button type="button" className="lien" onClick={() => setN((n - 1 + total) % total)}>Précédente</button>}
            {total > 1 && <button type="button" className="lien" onClick={() => setN((n + 1) % total)}>Suivante</button>}
            <button type="button" className="lien" onClick={() => boite.current.close()}>Fermer</button>
          </span>
        </div>
      </div>
    </dialog>
  );
};

const Projet = ({ projet, petit, ouvrir }) => {
  const { id, titre, texte, outils, note, vues, liens } = projet;
  const image = vues.find((v) => v.type !== 'video');
  return (
    <li id={id} className={`scroll-mt-6 ${petit ? '' : 'grid sm:grid-cols-[1.15fr_1fr] gap-x-8 gap-y-4 items-start'}`}>
      <button type="button" onClick={() => ouvrir(projet)} aria-label={`${titre} : voir les images`} className="block w-full border border-trait hover:border-gris">
        <img src={image.src} alt="" loading="lazy" style={{ objectPosition: image.cadrage }} className={`w-full object-cover object-top ${petit ? 'aspect-[16/10]' : 'aspect-[3/2]'}`} />
      </button>
      <div className={petit ? 'mt-3' : ''}>
        <h3 className={petit ? '' : 'text-lg'}>{titre}</h3>
        <p className="mt-1">{texte}</p>
        <p className="mt-2 text-sm text-gris">{outils}</p>
        <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1">
          {liens.map((l) => <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="lien">{l.nom}</a>)}
          {vues.length > 1 && <button type="button" onClick={() => ouvrir(projet)} className="lien">Voir les {vues.length} images</button>}
        </p>
        {note && <p className="mt-2 text-sm text-gris">{note}</p>}
      </div>
    </li>
  );
};

const Formulaire = () => {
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
  if (etat === 'envoye') return <p role="status" className="font-semibold">C’est envoyé, merci. Je vous réponds par e-mail.</p>;
  return (
    <form onSubmit={envoyer} className="space-y-4">
      <label className="block">Nom<input type="text" name="name" autoComplete="name" required className="champ" /></label>
      <label className="block">E-mail<input type="email" name="email" autoComplete="email" required className="champ" /></label>
      <label className="block">Message<textarea name="message" rows={4} required className="champ resize-y" /></label>
      <button type="submit" disabled={etat === 'envoi'} className="border border-encre rounded-sm px-4 py-2 hover:bg-encre hover:text-white disabled:opacity-50">{etat === 'envoi' ? 'Envoi…' : 'Envoyer'}</button>
      {etat === 'erreur' && <p role="alert">Le message n’est pas parti. Écrivez-moi à <a className="lien" href={`mailto:${EMAIL}`}>{EMAIL}</a>.</p>}
    </form>
  );
};

const Accueil = () => {
  const [projet, setProjet] = useState(null);
  const fermer = useCallback(() => setProjet(null), []);
  const partie = 'mt-20 scroll-mt-6';

  return (
    <div id="accueil" className="max-w-[56rem] mx-auto px-5 sm:px-8 pb-16">
      <header className="py-6 flex flex-wrap justify-between gap-x-8 gap-y-2">
        <span className="font-semibold">Mohamed Ismael Sanogo</span>
        <nav aria-label="Menu" className="flex flex-wrap gap-x-5 gap-y-1">
          <a className="lien" href="#projets">Projets</a>
          <a className="lien" href="#parcours">Parcours</a>
          <a className="lien" href="#contact">Contact</a>
          <a className="lien" href={CV} target="_blank" rel="noopener noreferrer">CV</a>
        </nav>
      </header>

      <main>
        <section className="mt-8 sm:mt-12 flex flex-col-reverse sm:flex-row sm:items-start justify-between gap-x-12 gap-y-6">
          <div className="max-w-[34rem]">
            <h1 className="text-2xl font-semibold leading-snug">Bonjour, moi c’est Mohamed Ismael.</h1>
            <p className="mt-4">Je suis en 3e année d’informatique à l’EPSI, à Courbevoie. Je développe des applis web et mobiles, et je m’intéresse de près à l’IA.</p>
            <p className="mt-3">Je cherche un stage ou une alternance, au rythme de deux semaines en entreprise et deux semaines à l’école. J’habite à Argenteuil et je peux bouger partout en France.</p>
            <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
              <a className="lien" href={`mailto:${EMAIL}`}>M’écrire</a>
              <a className="lien" href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a className="lien" href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a>
            </p>
          </div>
          <span className="block w-32 sm:w-44 shrink-0 aspect-[4/5] overflow-hidden bg-[#DDE3E8]">
            <img src="/maphoto.png" alt="Mohamed Ismael Sanogo" width="433" height="577" className="w-full h-full object-cover object-bottom" />
          </span>
        </section>

        <section id="projets" className={partie}>
          <h2>Projets</h2>
          <ul className="mt-6 space-y-14">
            {PROJETS.map((p) => <Projet key={p.id} projet={p} ouvrir={setProjet} />)}
          </ul>
          <h2 className="mt-20">Faits à l’école ou pour apprendre</h2>
          <ul className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-12">
            {PROJETS_ECOLE.map((p) => <Projet key={p.id} projet={p} petit ouvrir={setProjet} />)}
          </ul>
        </section>

        <section id="parcours" className={partie}>
          <h2>Parcours</h2>
          <ol className="mt-5">
            {PARCOURS.map(([date, titre, lieu]) => (
              <li key={titre} className="py-2.5 border-t border-trait sm:grid sm:grid-cols-[8.5rem_1fr] gap-x-6">
                <span className="text-gris tabular-nums">{date}</span>
                <span className="block">{titre}<span className="text-gris">, {lieu}</span></span>
              </li>
            ))}
          </ol>
          <figure className="mt-10">
            <a href="#voyage" className="block"><img src="/voyage/pont-plateau-m.webp" alt="Le Plateau à Abidjan, la nuit, vu depuis le pont Alassane Ouattara" loading="lazy" className="w-full aspect-[16/8] object-cover object-[50%_70%]" /></a>
            <figcaption className="mt-2 flex flex-wrap justify-between gap-x-8 gap-y-1"><span className="text-gris">Abidjan, vue du pont Alassane Ouattara.</span><a className="lien" href="#voyage">Voir mon parcours en images, d’Abidjan à Paris</a></figcaption>
          </figure>
        </section>

        <section className={partie}>
          <h2>Ce que j’utilise</h2>
          <dl className="mt-5">
            {SAVOIRS.map(([nom, liste]) => (
              <div key={nom} className="py-2.5 border-t border-trait sm:grid sm:grid-cols-[8.5rem_1fr] gap-x-6"><dt className="text-gris">{nom}</dt><dd>{liste}</dd></div>
            ))}
          </dl>
        </section>

        <section id="univers" className={partie}>
          <h2>En dehors du code</h2>
          <p className="mt-3 max-w-[34rem]">Ma passion, c’est la salle de sport. C’est là que je trouve l’inspiration.</p>
          <ul className="mt-5 grid grid-cols-3 sm:grid-cols-5 gap-3">
            {PASSIONS.map(([nom, photo]) => <li key={nom}><img src={photo} alt="" loading="lazy" className="w-full aspect-[4/5] object-cover" /><span className="block mt-1.5 text-sm">{nom}</span></li>)}
          </ul>
        </section>

        <section id="contact" className={`${partie} grid sm:grid-cols-2 gap-x-12 gap-y-6`}>
          <div>
            <h2>Contact</h2>
            <p className="mt-3">Pour un stage, une alternance ou une question, écrivez-moi ici ou par e-mail :<br /><a className="lien" href={`mailto:${EMAIL}`}>{EMAIL}</a></p>
          </div>
          <Formulaire />
        </section>
      </main>

      <footer className="mt-20 pt-5 border-t border-trait text-sm text-gris">
        <details>
          <summary className="cursor-pointer">Crédits photos</summary>
          <p className="mt-2">
            Photos recadrées et retouchées, via Wikimedia Commons :{' '}
            {CREDITS.map((c, i) => (
              <React.Fragment key={c.url}>
                {i > 0 && ', '}<a className="underline" href={c.url} target="_blank" rel="noopener noreferrer">{c.sujet}</a> {c.auteur} (<a className="underline" href={c.licenceUrl} target="_blank" rel="noopener noreferrer">{c.licence}</a>)
              </React.Fragment>
            ))}. Serre spatiale et images de la Terre : NASA.
          </p>
        </details>
      </footer>
      {projet && <Loupe projet={projet} fermer={fermer} />}
    </div>
  );
};

const App = () => {
  const [ancre, setAncre] = useState(window.location.hash);
  const enVoyage = ancre === '#voyage';
  const avant = useRef(enVoyage);

  useEffect(() => {
    const lire = () => setAncre(window.location.hash);
    window.addEventListener('hashchange', lire);
    return () => window.removeEventListener('hashchange', lire);
  }, []);

  // En changeant de page, on repart du haut, ou de l'endroit demandé
  useEffect(() => {
    if (avant.current === enVoyage) return;
    avant.current = enVoyage;
    const cible = !enVoyage && ancre.length > 1 && document.getElementById(ancre.slice(1));
    if (cible) cible.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  }, [enVoyage, ancre]);

  return enVoyage ? <Suspense fallback={<div className="h-screen bg-black" />}><Voyage /></Suspense> : <Accueil />;
};

export default App;
