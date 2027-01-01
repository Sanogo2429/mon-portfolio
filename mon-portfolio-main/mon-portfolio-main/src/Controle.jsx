import React from 'react';
import { LOGOS_CODE, LOGOS_EQUIPE } from './contenu.js';

const OBJETS = [...LOGOS_CODE.slice(0, 7), ...LOGOS_EQUIPE.slice(0, 3), ...LOGOS_CODE.slice(7), ...LOGOS_EQUIPE.slice(3)];
const TEINTES = ['#1F6FEB', '#0E9F6E', '#E07A1F'];

// Mes outils passent au contrôle : dans le bac, on voit l'objet ; sous les rayons X, on lit son nom
const Bande = ({ rayons }) => (
  <ul className="tapis" aria-hidden={rayons || undefined}>
    {[0, 1].flatMap((tour) => OBJETS.map((o, i) => (
      <li key={`${tour}-${o.nom}`} aria-hidden={tour === 1 || undefined} className="shrink-0 w-44 sm:w-52 px-2.5 py-10">
        {rayons ? (
          <div className="h-28 sm:h-32 rounded-xl border-2 border-dashed grid place-items-center relative" style={{ borderColor: TEINTES[i % 3], color: TEINTES[i % 3] }}>
            <span aria-hidden="true" className="absolute w-14 h-14 opacity-25" style={{ background: 'currentColor', mask: `url(${o.icone}) center / contain no-repeat`, WebkitMask: `url(${o.icone}) center / contain no-repeat` }} />
            <span className="relative font-bold text-lg sm:text-xl text-encre">{o.nom}</span>
          </div>
        ) : (
          <div className="h-28 sm:h-32 rounded-xl bg-[#B9C1C8] border-b-[10px] border-[#8D979F] grid place-items-center shadow-[inset_0_8px_14px_rgba(23,25,28,.25)]">
            <img src={o.icone} alt={o.nom} className="w-14 h-14 sm:w-16 sm:h-16 object-contain" />
          </div>
        )}
      </li>
    )))}
  </ul>
);

const Controle = () => (
  <div className="controle relative overflow-hidden bg-[#3A3E44]">
    <div aria-hidden="true" className="absolute inset-x-0 top-0 h-3 bg-[repeating-linear-gradient(90deg,#17191C_0_26px,#50565E_26px_30px)]" />
    <Bande />
    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-3 bg-[repeating-linear-gradient(90deg,#17191C_0_26px,#50565E_26px_30px)]" />
    {/* La fenêtre des rayons X montre exactement ce qui passe dessous */}
    <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-60 sm:w-[30rem] overflow-hidden bg-[#F3F7FA] border-x-[10px] sm:border-x-[16px] border-encre">
      <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-screen"><Bande rayons /></div>
    </div>
  </div>
);

export default Controle;
