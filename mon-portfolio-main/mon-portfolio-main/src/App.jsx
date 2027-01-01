import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, X } from 'lucide-react';
import Voyage from './voyage/Voyage.jsx';
import Badge from './Badge.jsx';
import Controle from './Controle.jsx';
import Hublots from './Hublots.jsx';
import Tableau from './Tableau.jsx';
import { Panneau, Signal } from './Signal.jsx';
import {
  CHEMINS, CREDITS, CV, EMAIL, FORMULAIRE, GITHUB, INFOS, LINKEDIN, METHODE, PARCOURS, PORTES, PROJETS, PROJETS_ECOLE, SAVOIRS,
} from './contenu.js';

const Entete = () => {
  const [ouvert, setOuvert] = useState(false);
  const [ici, setIci] = useState('');

  // La porte où se trouve le visiteur s'allume dans le panneau
  useEffect(() => {
    const lire = () => setIci(PORTES.map(([, , lien]) => lien).filter((lien) => (document.querySelector(lien)?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * 0.4).at(-1) ?? '');
    lire();
    window.addEventListener('scroll', lire, { passive: true });
    return () => window.removeEventListener('scroll', lire);
  }, []);

  return (
    <header className="sombre fixed inset-x-0 top-0 z-40 bg-encre/[.985] text-white">
      <div className="h-14 flex items-stretch justify-between">
        <a href="#accueil" className="px-4 sm:px-6 flex items-center font-bold text-lg tracking-[-0.02em]">Mohamed Sanogo</a>
        <nav aria-label="Menu principal" className="hidden lg:flex items-stretch">
          {PORTES.map(([porte, nom, lien]) => (
            <a key={lien} href={lien} aria-current={ici === lien ? 'true' : undefined} className={`group flex items-center gap-2.5 px-3.5 xl:px-5 text-[15px] transition-colors ${ici === lien ? 'bg-jaune text-encre' : 'hover:bg-volet'}`}>
              <span aria-hidden="true" className={`w-6 h-7 grid place-items-center font-bold ${ici === lien ? 'bg-encre text-jaune' : 'bg-jaune text-encre'}`}>{porte}</span>{nom}
            </a>
          ))}
        </nav>
        <button type="button" className="lg:hidden px-5 bg-jaune text-encre font-bold" aria-expanded={ouvert} onClick={() => setOuvert(!ouvert)}>{ouvert ? 'Fermer' : 'Menu'}</button>
      </div>
      {ouvert && (
        <nav aria-label="Menu principal" className="lg:hidden border-t-2 border-volet">
          {PORTES.map(([porte, nom, lien]) => (
            <a key={lien} href={lien} onClick={() => setOuvert(false)} className="flex items-stretch border-b-2 border-volet text-2xl font-bold">
              <span aria-hidden="true" className="w-16 h-16 grid place-items-center bg-jaune text-encre text-3xl">{porte}</span>
              <span className="self-center px-5 flex-1">{nom}</span>
              <ArrowDown aria-hidden="true" className="self-center mr-5 text-jaune" strokeWidth={2.6} />
            </a>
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
    <div role="dialog" aria-modal="true" aria-label={media.titre} className="sombre fixed inset-0 z-50 bg-encre/95 grid place-items-center p-4" onClick={fermer}>
      <button ref={bouton} type="button" onClick={fermer} aria-label="Fermer" className="absolute top-0 right-0 w-14 h-14 grid place-items-center bg-jaune text-encre"><X size={26} strokeWidth={2.6} /></button>
      <div onClick={(e) => e.stopPropagation()}>
        {media.type === 'video'
          ? <video src={media.src} controls autoPlay className="max-w-full max-h-[80vh]" />
          : <img src={media.src} alt={media.titre} className="max-w-full max-h-[80vh]" />}
        <p className="mt-3 text-center text-white">{media.titre}</p>
      </div>
    </div>
  );
};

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
  const trou = 'bg-transparent border-0 border-b-4 border-jaune text-jaune placeholder:text-white/60 px-1 py-1 focus:outline-none focus:bg-white/10 rounded-none';

  return (
    <section id="contact" className="sombre relative text-white bg-encre scroll-mt-14">
      <img src="/voyage/pont-ado-m.webp" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover object-[50%_38%]" />
      <div className="absolute inset-0 bg-[#06102B]/80" />
      <div className="relative max-w-[88rem] mx-auto px-4 sm:px-8">
        <Panneau porte="F">Contact</Panneau>
        {etat === 'envoye' ? (
          <p role="status" className="py-28 text-4xl sm:text-6xl font-bold leading-tight tracking-[-0.03em] max-w-[16ch]">Message envoyé. Merci, je vous réponds par e-mail.</p>
        ) : (
          <form onSubmit={envoyer} className="py-16 sm:py-24 max-w-5xl text-2xl sm:text-[2.6rem] leading-[1.55] sm:leading-[1.6] font-bold tracking-[-0.02em]">
            <p>
              Bonjour Mohamed, je m’appelle{' '}
              <input type="text" name="name" autoComplete="name" required aria-label="Votre nom" placeholder="votre nom" className={`${trou} w-full sm:w-[11em]`} />
            </p>
            <p className="mt-3">et je vous écris parce que</p>
            <textarea name="message" rows={2} required aria-label="Votre message" placeholder="votre message" className={`${trou} mt-2 w-full resize-y leading-snug`} />
            <p className="mt-3">
              Vous pouvez me répondre à{' '}
              <input type="email" name="email" autoComplete="email" required aria-label="Votre e-mail" placeholder="votre e-mail" className={`${trou} w-full sm:w-[14em]`} />
            </p>
            <div className="mt-12 text-lg tracking-normal leading-normal"><Signal type="submit" jaune fleche="dehors" disabled={etat === 'envoi'}>{etat === 'envoi' ? 'Envoi en cours…' : 'Envoyer le message'}</Signal></div>
            {etat === 'erreur' && (
              <p role="alert" className="mt-6 text-lg leading-relaxed tracking-normal text-jaune">Le message n'est pas parti. Écrivez directement à <a href={`mailto:${EMAIL}`} className="underline">{EMAIL}</a>.</p>
            )}
          </form>
        )}
      </div>
      <footer className="relative bg-encre">
        <div className="max-w-[88rem] mx-auto px-4 sm:px-8 py-8 flex flex-wrap items-start justify-between gap-x-12 gap-y-6">
          <p className="flex flex-wrap gap-x-8 gap-y-3">
            <a href={`mailto:${EMAIL}`} className="lien break-all">{EMAIL}</a>
            <a href={LINKEDIN} target="_blank" rel="noopener noreferrer" className="lien">LinkedIn</a>
            <a href={GITHUB} target="_blank" rel="noopener noreferrer" className="lien">GitHub</a>
          </p>
          <details className="max-w-xl text-sm text-white/80">
            <summary className="cursor-pointer hover:text-white">Crédits photos</summary>
            <p className="mt-3 leading-relaxed">
              Photos recadrées et retouchées, via Wikimedia Commons :{' '}
              {CREDITS.map((c, i) => (
                <React.Fragment key={c.url}>
                  {i > 0 && ', '}<a className="underline hover:text-white" href={c.url} target="_blank" rel="noopener noreferrer">{c.sujet}</a> {c.auteur} (<a className="underline hover:text-white" href={c.licenceUrl} target="_blank" rel="noopener noreferrer">{c.licence}</a>)
                </React.Fragment>
              ))}. Serre spatiale et images de la Terre : NASA.
            </p>
          </details>
        </div>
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
        <p className="monte hidden sm:block fixed top-14 right-0 z-30 bg-jaune text-encre px-6 py-3 font-bold">Bienvenue sur mon portfolio, bonne visite !</p>
      )}

      <Voyage cv={CV} />

      <main>
        <section id="profil" className="scroll-mt-14 bg-jaune">
          <div className="max-w-[88rem] mx-auto px-4 sm:px-8 grid lg:grid-cols-[1fr_24rem] gap-x-12">
            <div className="order-2 lg:order-1 pt-12 lg:pt-28 pb-14 lg:pb-24">
              <h2 className="text-[2.3rem] sm:text-6xl xl:text-[5.1rem] leading-[1.02] tracking-[-0.045em]">Je construis des applications complètes, de l’écran à la base de données.</h2>
              <p className="mt-8 text-lg sm:text-xl leading-relaxed max-w-[56ch]">Je m’appelle Mohamed Ismael Sanogo, développeur full stack passionné d’IA. J’aime partir d’un vrai problème, une facture payée deux fois ou un trajet introuvable, et livrer l’outil qui le règle.</p>
              <dl className="mt-10 border-t-4 border-encre">
                {INFOS.map(([cle, valeur]) => (
                  <div key={cle} className="py-3.5 border-b-2 border-encre sm:grid sm:grid-cols-[10rem_1fr]"><dt className="font-bold">{cle}</dt><dd className="leading-relaxed">{valeur}</dd></div>
                ))}
              </dl>
              <p className="mt-9"><Signal href={CV} download fleche="fichier">Télécharger mon CV</Signal></p>
            </div>
            <div className="order-1 lg:order-2 lg:pb-16"><Badge /></div>
          </div>
        </section>

        {/* Le panneau d'orientation */}
        <nav aria-label="Par où commencer" className="sombre bg-encre text-white">
          <ul className="max-w-[88rem] mx-auto sm:px-8 grid sm:grid-cols-2 xl:grid-cols-4">
            {CHEMINS.map(([porte, question, reponse, lien]) => (
              <li key={lien} className="border-b-2 border-volet xl:border-b-0 xl:border-l-2 xl:last:border-r-2">
                <a href={lien} className="group h-full p-4 sm:p-6 grid grid-cols-[auto_1fr_auto] gap-x-4 items-center xl:items-start transition-colors hover:bg-jaune hover:text-encre">
                  <span aria-hidden="true" className="w-12 h-14 grid place-items-center bg-jaune text-encre text-3xl font-bold group-hover:bg-encre group-hover:text-jaune">{porte}</span>
                  <span><span className="block font-bold text-lg leading-snug">{question}</span><span className="block mt-1 text-white/80 group-hover:text-encre">{reponse}</span></span>
                  <ArrowDown aria-hidden="true" size={26} strokeWidth={2.6} className="text-jaune group-hover:text-encre" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <section id="projets" className="scroll-mt-14 max-w-[88rem] mx-auto sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-32">
          <Panneau porte="B">Projets</Panneau>
          <div className="mt-6 sm:mt-10 space-y-6 sm:space-y-10">
            <Tableau titre="Mes projets" projets={PROJETS} premier onZoom={setMedia} />
            <Tableau titre="Projets d’école et d’apprentissage" projets={PROJETS_ECOLE} onZoom={setMedia} />
          </div>
        </section>

        <section id="savoirs" className="scroll-mt-14 bg-white">
          <div className="max-w-[88rem] mx-auto sm:px-8 pt-16 sm:pt-24">
            <Panneau porte="C">Savoir-faire</Panneau>
            <p className="px-4 sm:px-0 py-10 sm:py-14 text-2xl sm:text-4xl font-bold leading-[1.2] tracking-[-0.025em] max-w-[30ch]">À Roissy, je travaillais au contrôle de sûreté. Ici, c’est ma valise qui passe aux rayons X.</p>
          </div>
          <Controle />
          <div className="max-w-[88rem] mx-auto px-4 sm:px-8 py-16 sm:py-24 grid lg:grid-cols-2 gap-x-20 gap-y-16">
            <div>
              <h3 className="text-3xl sm:text-4xl tracking-[-0.03em]">Dans ma valise</h3>
              <dl className="mt-7 border-t-4 border-encre">
                {SAVOIRS.map(([domaine, liste]) => <div key={domaine} className="py-4 border-b-2 border-sol"><dt className="font-bold text-lg">{domaine}</dt><dd className="mt-0.5 text-gris leading-relaxed">{liste}</dd></div>)}
              </dl>
            </div>
            <div>
              <h3 className="text-3xl sm:text-4xl tracking-[-0.03em]">Ma méthode, dans l’ordre</h3>
              <ol className="mt-7 relative">
                {METHODE.map(([nom, texte], i) => (
                  <li key={nom} className="relative grid grid-cols-[3rem_1fr] gap-x-5 pb-8 last:pb-0">
                    {i < METHODE.length - 1 && <span aria-hidden="true" className="absolute left-[1.35rem] top-0 bottom-0 w-1.5 bg-jaune" />}
                    <span aria-hidden="true" className="relative w-12 h-12 rounded-full bg-jaune border-4 border-encre grid place-items-center text-xl font-bold">{i + 1}</span>
                    <div className="pt-2"><h4 className="font-bold text-xl">{nom}</h4><p className="mt-1 text-gris leading-relaxed">{texte}</p></div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section id="parcours" className="scroll-mt-14 relative">
          <img src="/voyage/roissy-m.webp" alt="" loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
          <div className="relative max-w-[88rem] mx-auto px-4 sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-32">
            <div className="-mx-4 sm:mx-0"><Panneau porte="D">Parcours</Panneau></div>
            {/* Un billet : le trajet à gauche, le talon détachable à droite */}
            <div className="mt-8 sm:mt-12 grid grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1fr)_22rem] shadow-[0_30px_60px_-20px_rgba(23,25,28,.6)]">
              <div className="bg-white p-5 sm:p-10">
                <p className="flex items-center gap-4 sm:gap-8 font-bold leading-none tracking-[-0.05em] text-5xl sm:text-8xl xl:text-[8.5rem]" aria-label="D'Abidjan à Paris">
                  <span aria-hidden="true">ABJ</span>
                  <svg aria-hidden="true" viewBox="0 0 200 40" className="flex-1 min-w-0 h-10 sm:h-16"><path d="M4 30 Q100 -14 196 30" fill="none" stroke="#17191C" strokeWidth="3" strokeDasharray="2 8" strokeLinecap="round" /><path transform="translate(100 8) rotate(90) scale(1.15)" d="M0 -13c1.6 0 2.4 2 2.4 4.4V-3L13 4v3L2.4 3.6v5L6 11.5V14L0 12l-6 2v-2.5l3.6-2.9v-5L-13 7V4l10.6-7v-5.6C-2.4-11-1.6-13 0-13Z" fill="#17191C" /></svg>
                  <span aria-hidden="true">CDG</span>
                </p>
                <ol className="mt-8 sm:mt-12 border-t-4 border-encre">
                  {[...PARCOURS].reverse().map(([date, titre, lieu, texte]) => (
                    <li key={date} className="py-5 border-b-2 border-sol sm:grid sm:grid-cols-[9.5rem_1fr]">
                      <p className="font-bold tabular-nums pt-0.5">{date}</p>
                      <div>
                        <h3 className="text-xl sm:text-2xl tracking-[-0.02em] leading-snug">{titre}</h3>
                        <p>{lieu}</p>
                        {texte && <p className="mt-2 text-gris leading-relaxed max-w-[60ch]">{texte}</p>}
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
              <div className="bg-jaune p-6 sm:p-10 border-t-4 lg:border-t-0 lg:border-l-4 border-dashed border-encre flex flex-col gap-6 items-start">
                <h3 className="text-3xl tracking-[-0.03em]">Mon CV</h3>
                <a href={CV} target="_blank" rel="noopener noreferrer" aria-label="Ouvrir mon CV en PDF" className="block w-full max-w-xs border-4 border-encre"><img src="/cv-apercu.webp" alt="Aperçu de mon CV" loading="lazy" className="w-full" /></a>
                <Signal href={CV} download fleche="fichier">Télécharger</Signal>
                <p className="lg:mt-auto">Prochaine destination :<br /><b>un stage ou une alternance</b></p>
              </div>
            </div>
          </div>
        </section>

        <section id="univers" className="scroll-mt-14 bg-gradient-to-b from-[#EEF1F3] to-[#C9D0D6]">
          <div className="max-w-[88rem] mx-auto sm:px-8 pt-16 sm:pt-24 pb-20 sm:pb-32">
            <Panneau porte="E">Mon univers</Panneau>
            <div className="px-4 sm:px-0">
              <p className="py-10 sm:py-16 text-2xl sm:text-4xl font-bold leading-[1.2] tracking-[-0.025em] max-w-[30ch]">Ma passion, c’est la salle de sport. C’est là que je trouve l’inspiration.</p>
              <Hublots />
            </div>
          </div>
        </section>
        <Contact />
      </main>
    </div>
  );
};

export default App;
