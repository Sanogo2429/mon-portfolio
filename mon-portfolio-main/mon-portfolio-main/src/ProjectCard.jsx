import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Github, Code } from 'lucide-react';

// Carte d'un projet, avec le même style et le même diaporama que les autres
const ProjectCard = ({ icon, tag, title, text, role, stack, slides, links, note, isZoomed, onZoom }) => {
  const [slide, setSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const Icon = icon;
  const total = slides.length;

  useEffect(() => {
    if (isPaused || isZoomed || total < 2) return;
    const interval = setInterval(() => setSlide((prev) => (prev + 1) % total), 5000);
    return () => clearInterval(interval);
  }, [isPaused, isZoomed, total]);

  const move = (e, step) => {
    e.stopPropagation();
    setSlide((prev) => (prev + step + total) % total);
  };
  const arrow = 'absolute top-1/2 -translate-y-1/2 bg-black/70 hover:bg-orange-600 text-white p-2 rounded-full transition-all z-20';

  return (
    <div className="bg-[#261c1a] border border-[#f4ebd0]/10 rounded-[2rem] p-5 sm:p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all duration-300 shadow-xl h-full">
      <div className="space-y-4 flex-1 flex flex-col">
        <div className="flex items-center justify-between">
          <div className="p-2 sm:p-3 bg-[#1c1412] rounded-xl sm:rounded-2xl border border-[#f4ebd0]/10">
            <Icon className="text-orange-400" size={22} />
          </div>
          <span className="text-[10px] sm:text-[11px] font-mono uppercase px-3 py-1 bg-orange-500/10 text-orange-400 rounded-full border border-orange-500/20">{tag}</span>
        </div>

        <div
          className="relative w-full h-56 sm:h-64 bg-black rounded-2xl overflow-hidden border border-[#f4ebd0]/10 group/card cursor-pointer shadow-inner shrink-0"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onClick={() => onZoom({ type: 'image', src: slides[slide].src })}
        >
          <img src={slides[slide].src} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-xl pointer-events-none" alt="" />
          <img src={slides[slide].src} alt={`${title} : ${slides[slide].title}`} className="relative z-10 w-full h-full object-contain transition-transform duration-700 group-hover/card:scale-105" />
          {total > 1 && (
            <>
              <button onClick={(e) => move(e, -1)} aria-label="Image précédente" className={`${arrow} left-3`}><ChevronLeft size={16} /></button>
              <button onClick={(e) => move(e, 1)} aria-label="Image suivante" className={`${arrow} right-3`}><ChevronRight size={16} /></button>
            </>
          )}
          <div className="absolute bottom-3 left-3 right-3 flex justify-between items-center px-4 py-1.5 bg-black/80 backdrop-blur-md rounded-lg text-[10px] sm:text-xs font-mono text-white z-20 pointer-events-none">
            <span className="truncate pr-2">{slides[slide].title}</span>
            <span className="text-orange-400 font-bold shrink-0">{slide + 1} / {total}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white h-[56px] sm:h-[60px] flex items-center">{title}</h3>
        <p className="text-[#f4ebd0]/80 text-xs sm:text-sm leading-relaxed flex-1">{text}</p>

        <div className="bg-[#1c1412] p-3 rounded-xl border border-[#f4ebd0]/10 text-xs space-y-1">
          <p className="font-bold text-orange-400 flex items-center gap-1.5"><Code size={14} /> Ma contribution :</p>
          <p className="text-[#f4ebd0]/70 text-[11px] leading-relaxed">{role}</p>
        </div>
      </div>

      <div className="space-y-4 pt-6 mt-auto">
        <div className="flex flex-wrap gap-1.5">
          {stack.map((t) => (
            <span key={t} className="text-[10px] sm:text-[11px] font-mono bg-[#1c1412] px-2 py-1 rounded-md border border-[#f4ebd0]/5">{t}</span>
          ))}
        </div>
        {note && <p className="text-[11px] text-[#f4ebd0]/60">{note}</p>}
        {links.length > 0 && (
          <div className={`grid gap-3 ${links.length > 1 ? 'grid-cols-2' : ''}`}>
            {links.map((l) => (
              <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-1.5 py-3.5 rounded-xl bg-[#1c1412] hover:bg-orange-600 text-white text-[10px] sm:text-xs font-bold uppercase tracking-wider transition-colors border border-[#f4ebd0]/10">
                {l.github ? <Github size={15} /> : <ExternalLink size={15} />} {l.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
