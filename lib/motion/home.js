/* Homepage only */
import { $, $$, ScrollTrigger, gsap, root, still } from './core';
import { field, opening } from './hero';
import { flow } from './flow';
import { laptop } from './laptop';
import { files, voices, who } from './panels';

export default function home({ dots, lenis }) {
  const ready = field();
  $('#cn').textContent = '16M+';
  if (!still) {
    gsap.from('.hc .in>*', { opacity: 0, duration: 1, delay: 0.5, stagger: 0.1 });
    gsap.from('.stat p,.stat b', { opacity: 0, duration: 1, delay: 0.7 });
    opening();
  }

  // the pile gathers with the scroll
  const pile = dots.get($('[data-scrub]'));
  if (still) pile.to(1);
  else {
    let top = 0.12;
    ScrollTrigger.create({
      trigger: '.stk', start: 'top 95%', end: 'top 40%',
      onUpdate: (e) => {
        const t = 0.12 + 0.88 * e.progress;
        if (t > top + 0.002 || (t === 1 && top < 1)) {
          top = t;
          gsap.to(pile, { p: t, duration: 0.25, ease: 'power2.out', overwrite: true, onUpdate: () => pile.draw() });
        }
      },
    });
    pile.p = 0.12;
    pile.draw();
    $$('.tags li').forEach((e, i) => {
      gsap.from(e, { opacity: 0, x: i === 1 ? 50 : -50, duration: 0.8, scrollTrigger: { trigger: '.stk', start: `top ${46 - i * 14}%`, once: true } });
      gsap.to(e, { yPercent: -60 - i * 50, ease: 'none', scrollTrigger: { trigger: '.stk', start: 'top 60%', end: 'bottom 20%', scrub: true } });
    });
  }

  // services: one opens at a time while the section is pinned
  const rows = $$('.sv');
  const picture = (row) => dots.get($('[data-dots]', row));
  let current = -1, seen = false;
  const pick = (i) => {
    if (i === current) return;
    current = i;
    rows.forEach((row, j) => {
      row.classList.toggle('on', j === i);
      $('button', row).setAttribute('aria-expanded', j === i);
      const d = picture(row);
      if (j === i && seen && !d.done) {
        d.done = true;
        d.to(1, 0.8);
      }
    });
  };
  const mm = gsap.matchMedia();
  const stacked = () => {
    current = -1;
    const off = [];
    rows.forEach((row) => {
      row.classList.add('on');
      if (still) picture(row).to(1);
      else off.push(picture(row).watch(0.8));
    });
    return () => off.forEach((f) => f());
  };
  if (still) stacked();
  else {
    mm.add('(min-width:900px) and (min-height:600px)', () => {
      root.classList.add('pin');
      const size = () => $('.svin').style.setProperty('--oh', Math.ceil((($('.svin').clientHeight - $('.svh').offsetHeight) * 3.7) / 5.7));
      size();
      addEventListener('resize', size);
      pick(0);
      const arm = ScrollTrigger.create({
        trigger: '.svscene', start: 'top 62%', once: true,
        onEnter: () => {
          seen = true;
          const k = Math.max(0, current);
          current = -1;
          pick(k);
        },
      });
      const pin = ScrollTrigger.create({ id: 'svc', trigger: '.svscene', start: 'top top', end: 'bottom bottom', onUpdate: (s) => pick(Math.min(2, (s.progress * 3) | 0)) });
      return () => {
        removeEventListener('resize', size);
        root.classList.remove('pin');
        arm.kill();
        pin.kill();
      };
    });
    mm.add('(max-width:899px), (max-height:599px)', stacked);
  }
  rows.forEach((row, i) => {
    $('button', row).onclick = () => {
      const t = ScrollTrigger.getById('svc');
      if (t) lenis.scrollTo(t.start + ((t.end - t.start) * (i + 0.45)) / 3, { duration: 0.9 });
    };
  });

  flow();
  if (!still)
    mm.add('(min-width:1100px) and (min-height:620px)', () => {
      root.classList.add('cinema');
      const undo = laptop();
      return () => {
        undo();
        root.classList.remove('cinema');
      };
    });
  voices();
  who(dots);
  files();
  return ready;
}
