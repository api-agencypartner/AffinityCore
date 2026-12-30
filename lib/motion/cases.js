/* Case study list: numbers turn into pictures, tiles move when filtered */
import { Flip } from 'gsap/Flip';
import { flushSync } from 'react-dom';
import { $$, Dots, gsap, still } from './core';

gsap.registerPlugin(Flip);

export default async function cases() {
  const hover = matchMedia('(hover: hover) and (min-width: 900px)').matches;
  await Promise.all(
    $$('.cw-wall a').map(async (a) => {
      const el = a.querySelector('.cw-pic');
      const d = await new Dots(el).init();
      if (!hover) return still ? d.to(1) : d.watch();
      const show = () => {
        a.classList.add('on');
        d.to(1, 0.75);
      };
      const hide = () => {
        a.classList.remove('on');
        gsap.to(d, { p: 0, duration: still ? 0 : 0.3, overwrite: true, onUpdate: () => d.draw() });
      };
      a.addEventListener('pointerenter', show);
      a.addEventListener('focus', show);
      a.addEventListener('pointerleave', hide);
      a.addEventListener('blur', hide);
    }),
  );
  if (still) return;
  window.moveTiles = (change) => {
    const tiles = $$('.cw-wall li');
    const before = Flip.getState(tiles);
    flushSync(change);
    Flip.from(before, {
      duration: 0.7, ease: 'power3.inOut', absolute: true, nested: true,
      onEnter: (els) => gsap.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.4, delay: 0.25, clearProps: 'opacity' }),
      onLeave: (els) => gsap.to(els, { opacity: 0, duration: 0.2, clearProps: 'opacity' }),
    });
  };
}
