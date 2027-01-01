import React, { useEffect, useRef } from 'react';

// Le badge pend au bout de son cordon : il se balance à l'arrivée, et quand on le pousse ou qu'on le tire
const Badge = () => {
  const zone = useRef(null);
  const pendule = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = pendule.current;
    let angle = 0;
    let vitesse = 0;
    let tenu = false;
    let image = 0;
    let avant = 0;
    const pas = (t) => {
      const dt = Math.min(0.03, (t - avant) / 1000);
      avant = t;
      if (!tenu) {
        vitesse += (-angle * 22 - vitesse * 1.1) * dt;
        angle += vitesse * dt;
      }
      el.style.transform = `rotate(${angle}deg)`;
      if (tenu || Math.abs(angle) > 0.02 || Math.abs(vitesse) > 0.02) image = requestAnimationFrame(pas);
      else image = 0;
    };
    const lancer = () => { if (!image) { avant = performance.now(); image = requestAnimationFrame(pas); } };
    const viser = (e) => {
      const r = zone.current.getBoundingClientRect();
      const a = (-Math.atan2(e.clientX - (r.left + r.width / 2), Math.max(120, e.clientY - r.top)) * 180) / Math.PI;
      return Math.max(-28, Math.min(28, a));
    };
    const prendre = (e) => { if (e.pointerType !== 'mouse') return; tenu = true; el.setPointerCapture(e.pointerId); lancer(); };
    const tirer = (e) => {
      if (tenu) angle = viser(e);
      else if (e.pointerType === 'mouse') { vitesse -= e.movementX * 0.5; lancer(); }
    };
    const lacher = () => { if (tenu) { tenu = false; vitesse = 0; } };
    const toucher = (e) => { if (e.pointerType !== 'mouse') { vitesse += 45; lancer(); } };
    el.addEventListener('pointerdown', prendre);
    el.addEventListener('pointermove', tirer);
    el.addEventListener('pointerup', lacher);
    el.addEventListener('pointercancel', lacher);
    el.addEventListener('click', toucher);
    const vue = new IntersectionObserver(([e]) => { if (e.isIntersecting) { angle = 11; lancer(); vue.disconnect(); } }, { threshold: 0.3 });
    vue.observe(zone.current);
    return () => {
      cancelAnimationFrame(image);
      vue.disconnect();
      el.removeEventListener('pointerdown', prendre);
      el.removeEventListener('pointermove', tirer);
      el.removeEventListener('pointerup', lacher);
      el.removeEventListener('pointercancel', lacher);
      el.removeEventListener('click', toucher);
    };
  }, []);

  return (
    <div ref={zone} className="relative flex justify-center">
      <div ref={pendule} className="origin-top cursor-grab active:cursor-grabbing select-none">
        <div aria-hidden="true" className="mx-auto w-7 h-36 sm:h-52 bg-encre" />
        <div aria-hidden="true" className="mx-auto -mb-3 relative z-10 w-12 h-9 border-[5px] border-gris bg-sol" />
        <div className="w-[17.5rem] sm:w-[20rem] bg-white rounded-2xl overflow-hidden shadow-[0_26px_40px_-14px_rgba(23,25,28,.55)]">
          <div className="pt-6 px-5 pb-3 flex justify-between items-end">
            <span className="text-sm leading-tight">Accès<br /><b>toutes portes</b></span>
            <span aria-hidden="true" className="flex gap-0.5">{[...'ABCDEF'].map((l) => <span key={l} className="w-5 h-6 grid place-items-center bg-encre text-jaune text-xs font-bold">{l}</span>)}</span>
          </div>
          <div className="bg-[#8FB4D9] overflow-hidden"><img src="/maphoto.png" alt="Mohamed Ismael Sanogo" width="433" height="577" draggable="false" className="w-full aspect-square object-cover object-[50%_22%] scale-[1.5] origin-[50%_64%]" /></div>
          <div className="px-5 pt-4 pb-5">
            <p className="text-4xl font-bold tracking-[-0.04em] leading-none">SANOGO</p>
            <p className="mt-1.5 text-lg">Mohamed Ismael</p>
            <p className="mt-3 font-bold">Développeur full stack et IA</p>
          </div>
          <div aria-hidden="true" className="h-5 bg-[repeating-linear-gradient(-45deg,#17191C_0_14px,#FFD400_14px_28px)]" />
        </div>
      </div>
    </div>
  );
};

export default Badge;
