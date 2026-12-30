/* Runs once per page load: smooth scroll, pictures, headings and in-page links. */
import Lenis from 'lenis';
import { $, $$, Dots, ScrollTrigger, SplitText, gsap, root, still } from './core';

const scripts = {
  home: () => import('./home'),
  management: () => import('./management'),
  analytics: () => import('./analytics'),
  operations: () => import('./operations'),
  cases: () => import('./cases'),
  case: () => import('./case'),
  library: () => import('./library'),
  article: () => import('./article'),
};

export default async function start(page) {
  const script = scripts[page] ? scripts[page]() : null;
  await Promise.race([
    document.fonts.load('500 40px Host').then(() => document.fonts.ready),
    new Promise((r) => setTimeout(r, 2000)),
  ]);

  let lenis = null;
  if (still) root.classList.add('still');
  else {
    lenis = window.lenis = new Lenis({ lerp: 0.12 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const dots = new Map();
  await Promise.all($$('[data-dots]:not([data-own])').map(async (el) => dots.set(el, await new Dots(el).init())));

  if (!still)
    SplitText.create('h1', {
      type: 'lines', mask: 'lines', linesClass: 'sl',
      onSplit: (s) => gsap.from(s.lines, { yPercent: 120, stagger: 0.09, duration: 1.1, ease: 'power4.out' }),
    });

  const ready = script ? (await script).default({ dots, lenis }) : null;

  // every other picture forms once, when it comes into view
  for (const [el, d] of dots) {
    if (el.closest('.sv') || 'scrub' in el.dataset) continue;
    if (still) d.to(1);
    else d.watch();
  }

  if (!still)
    $$('main h2').filter((h) => !h.closest('.say,[data-plain]')).forEach((h) =>
      SplitText.create(h, {
        type: 'lines', mask: 'lines', linesClass: 'sl', autoSplit: true,
        onSplit: (s) => gsap.from(s.lines, { yPercent: 120, stagger: 0.08, duration: 1, ease: 'power4.out', scrollTrigger: { trigger: h, start: 'top 90%' } }),
      }),
    );

  links(lenis);
  await ready;
  ScrollTrigger.refresh();
  if (location.hash && $(location.hash)) jump(location.hash, lenis, true);
  window.__ok = 1;
}

function target(id) {
  if (id === '#top') return 0;
  const pinned = ScrollTrigger.getById('svc');
  if (id === '#services' && pinned) return pinned.start + 2;
  return $(id).getBoundingClientRect().top + scrollY - $('header').offsetHeight + 1 - (parseFloat(getComputedStyle($(id)).scrollMarginTop) || 0);
}

function jump(id, lenis, now) {
  const y = target(id);
  const done = () => {
    const h = $('h1,h2', $(id));
    if (!h) return;
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
  };
  if (!lenis) {
    scrollTo(0, y);
    return done();
  }
  lenis.scrollTo(y, now
    ? { immediate: true, force: true, onComplete: done }
    : { duration: Math.min(1.8, 0.7 + Math.abs(y - scrollY) / 9000), easing: (t) => 1 - Math.pow(1 - t, 4), onComplete: done });
}

function links(lenis) {
  $$('a[href*="#"]').filter((a) => a.origin === location.origin && a.pathname === location.pathname).forEach((a) =>
    a.addEventListener('click', (e) => {
      if (a.classList.contains('skip')) return;
      const id = a.hash;
      if (!$(id)) return;
      e.preventDefault();
      if ($('#menu').open) $('#menu').close();
      jump(id, lenis);
    }),
  );
}
