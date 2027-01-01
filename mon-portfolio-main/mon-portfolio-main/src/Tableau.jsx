import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, Expand, Minus, Plus } from 'lucide-react';
import { Signal } from './Signal.jsx';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

// Le nom s'écrit volet par volet, comme sur un tableau des départs
const Volets = ({ texte, rang }) => {
  const el = useRef(null);
  const [affiche, setAffiche] = useState(texte);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = 0;
    const vue = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      vue.disconnect();
      let tour = -rang * 3;
      i = setInterval(() => {
        tour += 1;
        const fini = tour >= texte.length + 8;
        setAffiche([...texte].map((l, k) => (l === ' ' || fini || k < tour - 8 ? l : ALPHABET[(k * 7 + Math.max(0, tour) * 5) % 26])).join(''));
        if (fini) clearInterval(i);
      }, 45);
    }, { threshold: 1 });
    vue.observe(el.current);
    return () => { vue.disconnect(); clearInterval(i); };
  }, [texte, rang]);
  return (
    <span ref={el} aria-hidden="true" className="inline-flex text-[1.02rem] sm:text-2xl font-bold text-jaune">
      {[...affiche].map((l, k) => <span key={k} className="lettre">{l}</span>)}
    </span>
  );
};

const Vues = ({ titre, vues, fond, onZoom }) => {
  const [vue, setVue] = useState(0);
  const { type, src, titre: legende } = vues[vue];
  const bouger = (pas) => setVue((vue + pas + vues.length) % vues.length);
  const bouton = 'w-12 h-12 grid place-items-center bg-volet text-white hover:bg-jaune hover:text-encre transition-colors';
  return (
    <figure>
      <button type="button" onClick={() => onZoom({ type: type || 'image', src, titre: legende })} aria-label={`Agrandir : ${legende}`} className="group relative block w-full aspect-[16/10] p-4 sm:p-8" style={{ backgroundColor: fond }}>
        {type === 'video'
          ? <video key={src} src={src} autoPlay muted loop playsInline className="w-full h-full object-contain" />
          : <img key={src} src={src} alt={`${titre} : ${legende}`} className="apparait w-full h-full object-contain" />}
        <span aria-hidden="true" className="absolute right-0 bottom-0 w-12 h-12 grid place-items-center bg-encre text-jaune"><Expand size={19} /></span>
      </button>
      <figcaption className="flex items-stretch justify-between bg-encre">
        <span className="px-4 py-3 self-center text-sm">{legende}</span>
        {vues.length > 1 && (
          <span className="flex items-stretch shrink-0 gap-px">
            <span className="px-3 self-center text-sm tabular-nums whitespace-nowrap">{vue + 1} sur {vues.length}</span>
            <button type="button" className={bouton} aria-label="Image précédente" onClick={() => bouger(-1)}><ArrowLeft size={19} /></button>
            <button type="button" className={bouton} aria-label="Image suivante" onClick={() => bouger(1)}><ArrowRight size={19} /></button>
          </span>
        )}
      </figcaption>
    </figure>
  );
};

const COLONNES = 'lg:grid lg:grid-cols-[25rem_1fr_12rem_3rem] lg:items-center lg:gap-6';

const Ligne = ({ projet, rang, ouvert, basculer, onZoom }) => {
  const { id, titre, court, accroche, texte, role, outils, vues, fond, liens = [], note, info } = projet;
  return (
    <li id={id} className="scroll-mt-20 border-b-2 border-volet">
      <h3 className="font-normal">
        <button type="button" onClick={basculer} aria-expanded={ouvert} aria-label={`${titre}. ${accroche} ${info}.`} className={`group w-full text-left px-4 sm:px-6 py-5 relative ${COLONNES} ${ouvert ? 'bg-volet/60' : 'hover:bg-volet/60'}`}>
          <Volets texte={(court || titre).toUpperCase()} rang={rang} />
          <span className="block mt-2.5 lg:mt-0 pr-12 lg:pr-0 text-white/90">{accroche}</span>
          <span className="mt-2 lg:mt-0 flex items-center gap-2.5 font-bold text-white"><span aria-hidden="true" className={`w-3 h-3 rounded-full ${info === 'En ligne' ? 'bg-vert' : info === 'En développement' ? 'bg-jaune' : 'bg-white'}`} />{info}</span>
          <span aria-hidden="true" className="absolute right-4 bottom-4 lg:static w-10 h-10 grid place-items-center bg-jaune text-encre">{ouvert ? <Minus strokeWidth={3} /> : <Plus strokeWidth={3} />}</span>
        </button>
      </h3>
      {ouvert && (
        <div className="apparait bg-[#0E0F11] text-white grid lg:grid-cols-[1.45fr_1fr]">
          <Vues titre={titre} vues={vues} fond={fond} onZoom={onZoom} />
          <div className="p-5 sm:p-8 flex flex-col">
            <p className="leading-relaxed">{texte}</p>
            <dl className="mt-6 space-y-4 text-[15px] leading-relaxed">
              <div><dt className="text-jaune font-bold">Mon rôle</dt><dd>{role}</dd></div>
              <div><dt className="text-jaune font-bold">Outils</dt><dd>{outils}</dd></div>
            </dl>
            {liens.length > 0 && (
              <p className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
                {liens.map((l) => (l.fort
                  ? <Signal key={l.url} href={l.url} fleche="dehors" jaune>{l.nom}</Signal>
                  : <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="lien">{l.nom}</a>))}
              </p>
            )}
            {note && <p className="mt-6 text-sm text-white/75 leading-relaxed">{note}</p>}
          </div>
        </div>
      )}
    </li>
  );
};

const Tableau = ({ titre, projets, premier, onZoom }) => {
  const [ouvert, setOuvert] = useState(premier ? projets[0].id : null);

  // Un écran touché pendant le voyage ouvre la bonne ligne
  useEffect(() => {
    const ouvrir = (e) => { if (projets.some((p) => p.id === e.detail)) setOuvert(e.detail); };
    window.addEventListener('ouvrir-projet', ouvrir);
    return () => window.removeEventListener('ouvrir-projet', ouvrir);
  }, [projets]);

  // Fermer une ligne plus haute remonte la page : on garde sous les yeux celle qu'on vient d'ouvrir
  const basculer = (id) => {
    setOuvert(ouvert === id ? null : id);
    setTimeout(() => {
      const ligne = document.getElementById(id);
      if (ligne.getBoundingClientRect().top < 56) ligne.scrollIntoView({ block: 'start' });
    }, 80);
  };

  return (
    <div className="sombre bg-encre text-white">
      <div className={`px-4 sm:px-6 py-4 border-b-4 border-jaune text-sm ${COLONNES}`}>
        <h3 className="text-xl sm:text-2xl">{titre}</h3>
        <span className="hidden lg:block text-white/75">À quoi ça sert</span>
        <span className="hidden lg:block text-white/75">À savoir</span>
      </div>
      <ul>
        {projets.map((p, i) => <Ligne key={p.id} projet={p} rang={i} ouvert={ouvert === p.id} basculer={() => basculer(p.id)} onZoom={onZoom} />)}
      </ul>
    </div>
  );
};

export default Tableau;
