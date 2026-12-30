/* Data operations page only */
import { $, $$, BLUE, ScrollTrigger, gsap, rnd, still } from './core';

const N = 10000;

/* 10,000 squares, one per entry. Clearing a square uncovers the text behind it. */
function wall() {
  const box = $('.ob-wall'), canvas = $('canvas', box), x = canvas.getContext('2d'), left = $('#left');
  let cols, c, order, gone = 0, W, H;
  const place = (i) => [(i % cols) * c, H - (Math.floor((N - 1 - i) / cols) + 1) * c];
  const paint = (i) => {
    const [a, b] = place(i);
    x.fillStyle = '#fff';
    x.fillRect(a - 0.5, b - 0.5, c + 1, c + 1);
  };
  const square = (i) => {
    const [a, b] = place(i);
    x.fillStyle = BLUE;
    x.fillRect(a, b, c * 0.8, c * 0.8);
  };
  const full = () => {
    x.clearRect(0, 0, W, H);
    for (let k = gone; k < N; k++) paint(order[k]);
    for (let k = gone; k < N; k++) square(order[k]);
  };
  const size = () => {
    W = box.clientWidth;
    H = box.clientHeight;
    const d = Math.min(devicePixelRatio || 1, 2);
    canvas.width = W * d;
    canvas.height = H * d;
    x.setTransform(d, 0, 0, d, 0, 0);
    // the largest square that still fits all of them
    for (c = 40; Math.floor(W / c) * Math.floor(H / c) < N; c -= 0.05);
    cols = Math.floor(W / c);
    c = W / cols;
    if (Math.ceil(N / cols) * c > H) c = H / Math.ceil(N / cols);
    // rows leave from the top with a ragged edge
    const rank = Float32Array.from({ length: N }, (_, i) => Math.floor(i / cols) + rnd() * 7);
    order = Uint32Array.from({ length: N }, (_, i) => i).sort((a, b) => rank[a] - rank[b]);
    full();
  };
  const set = (k) => {
    if (k === gone) return;
    if (k > gone) {
      for (let j = gone; j < k; j++) {
        const [a, b] = place(order[j]);
        x.clearRect(a - 0.5, b - 0.5, c + 1, c + 1);
      }
      gone = k;
    } else {
      gone = k;
      full();
    }
    left.textContent = (N - gone).toLocaleString('en-US');
  };
  left.textContent = N.toLocaleString('en-US');
  size();
  new ResizeObserver(size).observe(box);
  ScrollTrigger.create({
    trigger: '.ob', start: () => `top ${$('header').offsetHeight}`, end: 'bottom bottom',
    onUpdate: (s) => set(Math.round(Math.min(1, Math.max(0, (s.progress - 0.04) / 0.8)) * N)),
  });
}

/* the block moves along the time line as you read */
function request() {
  const fold = $('.or'), steps = $$('.or li'), list = $('.or ol'), line = $('.or-line');
  const set = (p) => {
    fold.style.setProperty('--p', p);
    steps.forEach((e, i) => e.classList.toggle('on', p >= i / 4 + 0.02));
  };
  const measure = () => {
    line.style.setProperty('--top', `${list.offsetTop + 8}px`);
    line.style.setProperty('--len', `${list.offsetHeight - 20}px`);
  };
  measure();
  addEventListener('resize', measure);
  if (still) return set(1);
  set(0);
  const state = { p: 0 };
  gsap.to(state, { p: 1, ease: 'none', onUpdate: () => set(state.p), scrollTrigger: { trigger: list, start: 'top 82%', end: () => (innerWidth < 900 ? 'bottom 60%' : 'bottom 55%'), scrub: 0.3 } });
}

export default function operations() {
  request();
  if (still) return;
  wall();
  gsap.from('.oh-text>*', { opacity: 0, duration: 1, delay: 0.45, stagger: 0.1 });
}
