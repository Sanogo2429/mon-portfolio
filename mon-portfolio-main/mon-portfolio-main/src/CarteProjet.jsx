import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Github, ExternalLink } from 'lucide-react';

// Carte projet : même style et même diaporama que les autres cartes du site.
const CarteProjet = ({ id, icone, type, bandeau, titre, texte, contribution, tags, images, liens = [], note, enPause, onZoom }) => {
  const [vue, setVue] = useState(0);
  const [survol, setSurvol] = useState(false);
  const total = images.length;
  const Icone = icone;

  useEffect(() => {
    if (survol || enPause || total < 2) return;
    const i = setInterval(() => setVue((v) => (v + 1) % total), 5000);
    return () => clearInterval(i);
  }, [survol, enPause, total]);

  const bouger = (e, pas) => {
    e.stopPropagation();
    setVue((v) => (v + pas + total) % total);
  };

  return (
    <div id={id} className="scroll-mt-28 bg-[#261c1a] border border-[#f4ebd0]/10 rounded-[2rem] p-5 sm:p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all duration-300 shadow-xl h-full relative overflow-hidden">
      {bandeau && (
        <div className="absolute top-0 right-0 bg-orange-600 text-white text-[10px] font-mono font-bold px-4 py-1 rounded-bl-2xl uppercase tracking-wider z-30">{bandeau}</div>
      )}
      <div className="space-y-4 flex-1 flex flex-col">
        <div className={`flex items-center justify-between ${bandeau ? 'pt-2' : ''}`}>
          <div className="p-2 sm:p-3 bg-[#1c1412] rounded-xl sm:rounded-2xl border border-[#f4ebd0]/10">
            <Icone className="text-orange-400" size={22} />
          </div>
          <span className="text-[10px] sm:text-[11px] font-mono uppercase px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full border border-orange-500/20">{type}</span>
        </div>

        <div
          className="relative w-full h-56 sm:h-64 bg-black rounded-2xl overflow-hidden border border-[#f4ebd0]/10 group/carte cursor-pointer shrink-0"
          onMouseEnter={() => setSurvol(true)}
          onMouseLeave={() => setSurvol(false)}
          onClick={() => onZoom({ type: 'image', src: images[vue].src })}
        >
          <img src={images[vue].src} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-xl pointer-events-none" alt="" loading="lazy" />
          <img src={images[vue].src} alt={`${titre} : ${images[vue].titre}`} loading="lazy" className="relative z-10 w-full h-full object-contain transition-transform duration-700 group-hover/carte:scale-105" />
          {total > 1 && (
            <>
              <button aria-label="Image précédente" onClick={(e) => bouger(e, -1)} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-orange-600 text-white p-2 rounded-full transition-all z-20"><ChevronLeft size={16} /></button>
              <button aria-label="Image suivante" onClick={(e) => bouger(e, 1)} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-orange-600 text-white p-2 rounded-full transition-all z-20"><ChevronRight size={16} /></button>
            </>
          )}
          <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center px-4 py-1.5 bg-black/80 backdrop-blur-md rounded-lg text-[10px] sm:text-xs font-mono text-white z-20 pointer-events-none">
            <span className="truncate pr-2">{images[vue].titre}</span>
            <span className="text-orange-400 font-bold shrink-0">{vue + 1} / {total}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white sm:h-[60px] flex items-center">{titre}</h3>
        <p className="text-[#f4ebd0]/80 text-xs sm:text-sm leading-relaxed flex-1">{texte}</p>
        <div className="bg-[#1c1412] p-3 rounded-xl border border-[#f4ebd0]/10 text-xs space-y-1">
          <p className="font-bold text-orange-400 flex items-center gap-1.5"><Icone size={14} /> Ma contribution :</p>
          <p className="text-[#f4ebd0]/70 text-[11px] leading-relaxed">{contribution}</p>
        </div>
        {note && <p className="text-[11px] text-[#f4ebd0]/50 leading-relaxed">{note}</p>}
      </div>

      <div className="space-y-4 pt-6 mt-auto">
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => <span key={t} className="text-[10px] sm:text-[11px] font-mono bg-[#1c1412] px-2 py-1 rounded-md border border-[#f4ebd0]/5">{t}</span>)}
        </div>
        {liens.length > 0 && (
          <div className={`grid gap-3 ${liens.length > 1 ? 'grid-cols-2' : ''}`}>
            {liens.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className={`flex items-center justify-center gap-2 py-3.5 rounded-xl text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors border border-[#f4ebd0]/10 ${l.demo ? 'bg-orange-600 hover:bg-orange-500' : 'bg-[#1c1412] hover:bg-orange-600'}`}>
                {l.demo ? <ExternalLink size={15} /> : <Github size={15} />} {l.nom}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CarteProjet;
