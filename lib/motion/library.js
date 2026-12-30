/* Article library: the cover follows the row, rows glide when the list changes */
import { Flip } from 'gsap/Flip';
import { flushSync } from 'react-dom';
import { $, $$, Dots, gsap, loadMap, still } from './core';

gsap.registerPlugin(Flip);
const COVER = { management: 't_papers', analytics: 't_control', visualization: 'chart', operations: 'ops', compliance: 'stack' };

export default async function library() {
  if (matchMedia('(min-width: 1000px)').matches) {
    const d = await new Dots($('.lb-cover>div')).init();
    d.watch();
    let now = 'management';
    const show = async (e) => {
      const topic = e.target.closest?.('.lb-list li')?.dataset.topic;
      if (!topic || topic === now) return;
      now = topic;
      const map = await loadMap(COVER[topic]);
      if (topic !== now) return;
      if (/^t_/.test(COVER[topic])) d.el.dataset.cover = '';
      else delete d.el.dataset.cover;
      d.swap(map, 0);
      d.s = d.cell(d.map);
      d.draw();
    };
    $('.lb-list').addEventListener('pointerover', show);
    $('.lb-list').addEventListener('focusin', show);
  }
  if (still) return;
  window.moveRows = (change) => {
    const before = Flip.getState($$('.lb-list li:not([hidden])'));
    flushSync(change);
    Flip.from(before, {
      targets: $$('.lb-list li:not([hidden])'), duration: 0.55, ease: 'power3.inOut',
      onEnter: (els) => gsap.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.4, clearProps: 'opacity' }),
    });
  };
}
