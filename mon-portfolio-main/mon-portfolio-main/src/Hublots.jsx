import React, { useEffect, useRef, useState } from 'react';
import { PASSIONS } from './contenu.js';

const Hublots = () => {
  const rangee = useRef(null);
  const [leves, setLeves] = useState(0); // combien de stores sont levés
  const [baisses, setBaisses] = useState({}); // ceux que le visiteur a rabaissés

  useEffect(() => {
    const calme = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let i = 0;
    const vue = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      vue.disconnect();
      if (calme) { setLeves(PASSIONS.length); return; }
      i = setInterval(() => setLeves((n) => { if (n + 1 >= PASSIONS.length) clearInterval(i); return n + 1; }), 260);
    }, { threshold: 0.25 });
    vue.observe(rangee.current);
    return () => { vue.disconnect(); clearInterval(i); };
  }, []);

  return (
    <ul ref={rangee} className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-x-5 sm:gap-x-8 gap-y-12">
      {PASSIONS.map(([nom, detail, photo, alt], i) => {
        const leve = i < leves && !baisses[nom];
        return (
          <li key={nom} className="first:col-span-2 first:justify-self-center first:w-[72%] sm:first:col-span-1 sm:first:w-auto sm:first:justify-self-stretch">
            <button type="button" aria-pressed={leve} aria-label={`${nom} : ${leve ? 'baisser' : 'lever'} le store`} onClick={() => setBaisses({ ...baisses, [nom]: leve })} className="hublot block w-full p-4 sm:p-5">
              <span className="hublot-vitre relative block aspect-[56/78] overflow-hidden bg-encre isolate">
                <img src={photo} alt={alt} loading="lazy" className="absolute inset-0 w-full h-full object-cover" />
                <span aria-hidden="true" className="store absolute inset-0 grid place-items-end justify-center pb-5" style={{ transform: leve ? 'translateY(-93%)' : 'none' }}><span className="w-12 h-2.5 rounded-full bg-[#9CA5AC]" /></span>
                <span aria-hidden="true" className="hublot-vitre absolute inset-0" />
              </span>
            </button>
            <h3 className="mt-5 text-xl sm:text-2xl tracking-[-0.02em]">{nom}</h3>
            <p className="mt-1 text-[15px] leading-relaxed text-gris">{detail}</p>
          </li>
        );
      })}
    </ul>
  );
};

export default Hublots;
