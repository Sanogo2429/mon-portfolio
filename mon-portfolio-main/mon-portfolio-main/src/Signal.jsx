import React from 'react';
import { ArrowDown, ArrowDownToLine, ArrowUpRight } from 'lucide-react';

const FLECHES = { bas: ArrowDown, dehors: ArrowUpRight, fichier: ArrowDownToLine };

// Le bouton du site : un petit panneau avec sa flèche
export const Signal = ({ href, jaune, fleche = 'bas', children, ...reste }) => {
  const Fleche = FLECHES[fleche];
  const contenu = <><span>{children}</span><span aria-hidden="true"><Fleche size={20} strokeWidth={2.6} /></span></>;
  const classe = `signal ${jaune ? 'signal-jaune' : ''}`;
  const dehors = fleche === 'dehors' ? { target: '_blank', rel: 'noopener noreferrer' } : {};
  return href ? <a href={href} className={classe} {...dehors} {...reste}>{contenu}</a> : <button className={classe} {...reste}>{contenu}</button>;
};

// Le panneau suspendu qui ouvre chaque porte
export const Panneau = ({ porte, children }) => (
  <div className="sombre relative">
    <span aria-hidden="true" className="absolute left-10 sm:left-16 bottom-full w-1 h-16 sm:h-24 bg-encre" />
    <span aria-hidden="true" className="absolute right-10 sm:right-16 bottom-full w-1 h-16 sm:h-24 bg-encre" />
    <h2 className="flex items-stretch bg-encre text-white border-2 border-encre">
      <span aria-hidden="true" className="grid place-items-center shrink-0 w-[4.5rem] sm:w-36 bg-jaune text-encre text-5xl sm:text-8xl">{porte}</span>
      <span className="flex-1 px-4 sm:px-8 py-5 sm:py-8 text-[1.75rem] sm:text-6xl leading-none tracking-[-0.03em] self-center">{children}</span>
      <span aria-hidden="true" className="hidden sm:grid place-items-center w-28 text-jaune"><ArrowDown size={60} strokeWidth={2.4} /></span>
    </h2>
  </div>
);
