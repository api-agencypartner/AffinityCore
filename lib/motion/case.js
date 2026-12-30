/* Case study: one drawing moves from before to after while the steps pass */
import { $, $$, ScrollTrigger, clamp, still } from './core';
import { SCENES } from '@/lib/scenes';

export default function story() {
  const fig = $('.cs-fig'), canvas = $('canvas', fig), x = canvas.getContext('2d'), box = $('.cs-draw', fig);
  const labels = $$('.cs-state li', fig), steps = $$('.cs-steps li');
  let scene, W, H, p = still ? 1 : 0;

  const draw = () => {
    x.clearRect(0, 0, W, H);
    x.fillStyle = '#080a0e';
    for (const [a, b, c, d] of scene.lines || []) x.fillRect(a, b, Math.max(1, c - a), Math.max(1, d - b));
    const { a, b } = scene, n = a.length;
    for (let i = 0; i < n; i++) {
      const d = scene.still ? (a[i][0] / W) * 0.55 : ((i * 7919) % n) / n * 0.5;
      let q = clamp((p * 1.05 - d) / 0.5);
      q = q * q * (3 - 2 * q);
      const s = a[i][2] + (b[i][2] - a[i][2]) * q;
      if (s < 0.4) continue;
      x.fillStyle = q > 0.55 ? b[i][3] : a[i][3];
      x.fillRect(a[i][0] + (b[i][0] - a[i][0]) * q, a[i][1] + (b[i][1] - a[i][1]) * q, s, s);
    }
    if (scene.after && p > 0.6) {
      x.fillStyle = '#080a0e';
      x.globalAlpha = clamp((p - 0.6) / 0.3);
      for (const [a, b, c] of scene.after) for (let k = a; k < c; k += 14) x.fillRect(k, b - 1, 8, 2);
      x.globalAlpha = 1;
    }
  };
  const size = () => {
    W = box.clientWidth;
    H = box.clientHeight;
    const d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * d;
    canvas.height = H * d;
    x.setTransform(d, 0, 0, d, 0, 0);
    scene = SCENES[fig.dataset.scene](W, H);
    draw();
  };
  const set = (v) => {
    p = v;
    labels.forEach((l, i) => l.classList.toggle('on', i === (p > 0.55 ? 1 : 0)));
    draw();
  };
  size();
  set(p);
  new ResizeObserver(size).observe(box);
  if (still) return;
  ScrollTrigger.create({
    trigger: steps[0], endTrigger: steps[steps.length - 1],
    start: () => (innerWidth < 900 ? 'top 75%' : 'top 45%'), end: () => (innerWidth < 900 ? 'center 75%' : 'center 60%'), scrub: true,
    onUpdate: (s) => set(s.progress),
  });
  steps.forEach((s) =>
    ScrollTrigger.create({ trigger: s, start: 'top 62%', end: 'bottom 62%', toggleClass: 'on' }),
  );
}
