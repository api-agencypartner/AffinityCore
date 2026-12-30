/* Data management page only */
import { $, $$, ScrollTrigger, gsap, root, still } from './core';

export default function management() {
  if (still) return;
  const mm = gsap.matchMedia();

  mm.add('(min-width:900px)', () => {
    // architecture: the drawing follows the paragraph being read
    const draw = $('.ma-draw');
    draw.dataset.at = 1;
    $$('.ma article').forEach((step, i) =>
      ScrollTrigger.create({
        trigger: step, start: 'top 58%', end: 'bottom 58%',
        onToggle: (s) => s.isActive && (draw.dataset.at = i + 1),
        onLeave: () => (draw.dataset.at = Math.min(3, i + 1)),
      }),
    );

    // integration: each name is pressed into a strip, the strip closes and grows into one block
    root.classList.add('kinetic');
    const names = $$('.mi-names p:not(.mi-one)');
    const block = $('.mi-one');
    const strip = () => block.offsetHeight * 0.16;
    const line = () => strip() / names.length;
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut' },
      scrollTrigger: { trigger: '.mi', start: 'top 20%', end: 'bottom bottom', scrub: 0.4, invalidateOnRefresh: true },
    });
    gsap.set(names, { transformOrigin: '0 0' });
    names.forEach((el, i) =>
      tl.to(el, {
        y: () => block.offsetHeight - (names.length - i) * line() - el.offsetTop,
        scaleY: () => (line() / el.offsetHeight) * 0.9,
        scaleX: () => block.offsetWidth / $('span', el).offsetWidth,
        color: '#0a14ff',
        duration: 1,
      }, 0.4 + (names.length - 1 - i) * 0.5),
    );
    const cut = (right) => () => `inset(${block.offsetHeight - strip()}px ${right}% 0px 0%)`;
    const end = 0.4 + (names.length - 1) * 0.5 + 1;
    tl.fromTo(block, { clipPath: cut(100) }, { clipPath: cut(0), duration: 0.6 }, end - 0.05)
      .to(block, { clipPath: 'inset(0px 0% 0px 0%)', duration: 0.9 })
      .fromTo($('span', block), { opacity: 0 }, { opacity: 1, duration: 0.5 }, '<0.35')
      .to({}, { duration: 0.6 });
    return () => {
      draw.dataset.at = 3;
      root.classList.remove('kinetic');
      gsap.set([...names, block, $('span', block)], { clearProps: 'all' });
    };
  });

  // migration: the page scrolls down, the records travel sideways
  mm.add('(min-width:900px) and (min-height:560px)', () => {
    root.classList.add('walk');
    const fold = $('.mm'), track = $('.mm-track');
    const way = () => track.offsetWidth - innerWidth;
    const size = () => (fold.style.height = `${$('.mm-pin').offsetHeight + way()}px`);
    size();
    ScrollTrigger.addEventListener('refreshInit', size);
    gsap.to(track, { x: () => -way(), ease: 'none', scrollTrigger: { trigger: fold, start: () => `top ${$('header').offsetHeight}`, end: 'bottom bottom', scrub: 0.3, invalidateOnRefresh: true } });
    return () => {
      ScrollTrigger.removeEventListener('refreshInit', size);
      root.classList.remove('walk');
      fold.style.height = '';
      gsap.set(track, { clearProps: 'all' });
    };
  });

  gsap.from('.mh-text>*', { opacity: 0, duration: 1, delay: 0.45, stagger: 0.1 });
  gsap.from('.mp-zero', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.mp', start: 'top bottom', end: 'top top', scrub: true } });
}
