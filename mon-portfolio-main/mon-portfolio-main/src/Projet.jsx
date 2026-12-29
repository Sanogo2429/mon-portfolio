import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand } from 'lucide-react';

// Diaporama automatique : s'arrête au survol, au clavier et quand une image est agrandie
const Diaporama = ({ titre, vues, fond, enPause, onZoom, compact }) => {
  const [vue, setVue] = useState(0);
  const [survol, setSurvol] = useState(false);
  const total = vues.length;
  const { type, src, titre: legende } = vues[vue];

  useEffect(() => {
    if (survol || enPause || total < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const i = setTimeout(() => setVue((v) => (v + 1) % total), type === 'video' ? 9000 : 5000);
    return () => clearTimeout(i);
  }, [survol, enPause, total, vue, type]);

  const bouger = (pas) => setVue((v) => (v + pas + total) % total);
  const bouton = 'w-9 h-9 grid place-items-center rounded-full border border-nuit/20 text-nuit hover:bg-nuit hover:text-white hover:border-nuit transition-colors';

  return (
    <figure onMouseEnter={() => setSurvol(true)} onMouseLeave={() => setSurvol(false)} onFocus={() => setSurvol(true)} onBlur={() => setSurvol(false)}>
      <button
        type="button"
        onClick={() => onZoom({ type: type || 'image', src, titre: legende })}
        aria-label={`Agrandir : ${legende}`}
        className={`group relative block w-full overflow-hidden rounded-md ${compact ? 'aspect-[16/10] p-5 sm:p-7' : 'aspect-[16/11] p-5 sm:p-10'}`}
        style={{ backgroundColor: fond }}
      >
        {type === 'video' ? (
          <video key={src} src={src} autoPlay muted loop playsInline className="w-full h-full object-contain" />
        ) : (
          <img key={src} src={src} alt={`${titre} : ${legende}`} loading="lazy" className="apparait w-full h-full object-contain drop-shadow-[0_14px_28px_rgba(10,26,51,.28)]" />
        )}
        <span className="absolute right-3 bottom-3 w-9 h-9 grid place-items-center rounded-full bg-white text-nuit opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity"><Expand size={16} /></span>
      </button>
      <figcaption className="mt-3 flex items-center justify-between gap-4 text-sm text-ardoise min-h-9">
        <span>{legende}</span>
        {total > 1 && (
          <span className="flex items-center gap-2 shrink-0">
            <span className="tabular-nums mr-1">{vue + 1} sur {total}</span>
            <button type="button" className={bouton} aria-label="Image précédente" onClick={() => bouger(-1)}><ChevronLeft size={17} /></button>
            <button type="button" className={bouton} aria-label="Image suivante" onClick={() => bouger(1)}><ChevronRight size={17} /></button>
          </span>
        )}
      </figcaption>
    </figure>
  );
};

const Projet = ({ id, titre, accroche, texte, role, outils, vues, fond, liens = [], note, compact, enPause, onZoom }) => (
  <article id={id} className={`scroll-mt-28 ${compact ? '' : 'grid lg:grid-cols-12 gap-x-12 gap-y-7 items-start'}`}>
    <div className={compact ? '' : 'lg:col-span-7'}>
      <Diaporama titre={titre} vues={vues} fond={fond} enPause={enPause} onZoom={onZoom} compact={compact} />
    </div>
    <div className={compact ? 'mt-5' : 'lg:col-span-5'}>
      <h3 className={`font-titre font-semibold text-nuit tracking-[-0.02em] ${compact ? 'text-2xl' : 'text-3xl sm:text-[2.6rem] leading-[1.05]'}`}>{titre}</h3>
      <p className={`text-lagune font-medium ${compact ? 'mt-1' : 'mt-2 text-lg'}`}>{accroche}</p>
      <p className="mt-4 text-nuit/85 leading-relaxed max-w-[62ch]">{texte}</p>
      <dl className="mt-5 border-t border-nuit/15 text-[15px] leading-relaxed">
        <div className="py-3 border-b border-nuit/15 sm:grid sm:grid-cols-[6.5rem_1fr]"><dt className="font-semibold">Mon rôle</dt><dd className="text-ardoise">{role}</dd></div>
        <div className="py-3 border-b border-nuit/15 sm:grid sm:grid-cols-[6.5rem_1fr]"><dt className="font-semibold">Outils</dt><dd className="text-ardoise">{outils}</dd></div>
      </dl>
      {liens.length > 0 && (
        <p className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 font-semibold">
          {liens.map((l) => (
            <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={l.fort ? 'bouton-bleu' : 'lien'}>{l.nom}</a>
          ))}
        </p>
      )}
      {note && <p className="mt-4 text-sm text-ardoise leading-relaxed max-w-[62ch]">{note}</p>}
    </div>
  </article>
);

export default Projet;
