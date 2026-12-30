/* Article: marks the current section in the contents and draws each chart once */
import { $, $$, ScrollTrigger, gsap, still } from './core';

export default function article() {
  const toc = $('.ar-toc details'), links = $$('.ar-toc a');
  if (innerWidth < 1000) toc.open = false;
  $$('.ar-body section').forEach((s, i) =>
    ScrollTrigger.create({
      trigger: s, start: 'top 30%', end: 'bottom 30%',
      onToggle: (t) => {
        if (!t.isActive) return;
        links.forEach((a, k) => (k === i ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
      },
    }),
  );
  if (still) return;
  $$('.ar-bars').forEach((f) =>
    gsap.from($$('i', f), { scaleX: 0, duration: 0.9, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 78%' } }),
  );
}
