/* 1,200 squares that rearrange into a different chart for each question. */
import { gsap, still } from './motion/core';

const N = 1200;
const GREY = [196, 202, 212];
const BLUE = [10, 20, 255];
const PINK = [232, 30, 190];

function random(seed) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

/* Each layout returns positions, colors, square size and the words drawn on the chart. */
const LAYOUTS = {
  loose(W, H) {
    const r = random(5);
    return { size: 7, at: Array.from({ length: N }, () => [r() * W, r() * H, GREY]), notes: [] };
  },
  // 61% of payments came from the top 25 companies
  companies: (W, H) => blocks(W, H, 0.61, ['61%', 'Top 25 companies'], ['39%', 'All other companies']),
  // 7 states held 49% of the volume; column height is the average per state
  states(W, H) {
    const top = 34, c = Math.min(W / 101, (H - top) / 85), w = c * 101, x0 = (W - w) / 2, at = [];
    const tall = Math.round((N * 0.49) / 7), rest = N - tall * 7;
    for (let s = 0; s < 7; s++) for (let k = 0; k < tall; k++) at.push([x0 + (s * 2 + 1) * c, H - (k + 0.5) * c, BLUE]);
    for (let i = 0; i < rest; i++) at.push([x0 + ((7 + (i % 43)) * 2 + 1) * c, H - (Math.floor(i / 43) + 0.5) * c, GREY]);
    const low = H - Math.ceil(rest / 43) * c;
    return { size: c * 0.82, at, notes: [[x0 + 15 * c, H - tall * c + 34, '49%', 'Average share of the top 7 states', 'left'], [x0 + w, low - 40, '51%', 'Average of the other 43 states', 'right']] };
  },
  // schematic: most physicians sit under the line, a few are far above it
  unusual(W, H) {
    const r = random(23), line = H * 0.34, at = [];
    for (let i = 0; i < N; i++) {
      if (i % 80 === 7) at.push([W * (0.08 + r() * 0.86), 50 + r() * (line - 90), PINK]);
      else at.push([8 + r() * (W - 16), H - 6 - Math.pow(r(), 1.9) * (H - line - 30), GREY]);
    }
    return { size: Math.max(4, Math.min(8, W / 120)), at, line, notes: [[0, line - 14, '', '$50,000 a year', 'left']] };
  },
  // 30 hours a week is about 130 a month; 3 hours are 28 of the 1,200 squares
  time: (W, H) => blocks(W, H, 1172 / N, ['127 hours', 'saved every month'], ['3 hours', 'still needed'], true),
};

function blocks(W, H, share, a, b, flip) {
  const top = 74, first = Math.round(N * share), gap = 2;
  let c = 40, rows = 0, ca = 0, cb = 0;
  // the largest square size that fits both blocks
  for (; c > 2; c -= 0.1) {
    rows = Math.floor((H - top) / c);
    ca = Math.ceil(first / rows);
    cb = Math.ceil((N - first) / rows);
    const room = flip ? Math.max(cb, 110 / c) : cb;
    if ((ca + gap + room) * c <= W) break;
  }
  const at = [];
  for (let i = 0; i < N; i++) {
    const inA = i < first, k = inA ? i : i - first;
    at.push([((inA ? 0 : ca + gap) + Math.floor(k / rows) + 0.5) * c, H - ((k % rows) + 0.5) * c, inA !== !!flip ? BLUE : GREY]);
  }
  return { size: c * 0.82, at, notes: [[0, 26, ...a, 'left'], [(ca + gap) * c, 26, ...b, 'left']] };
}

export default class Units {
  constructor(canvas) {
    this.canvas = canvas;
    this.x = canvas.getContext('2d');
    this.name = 'loose';
    this.t = 1;
    const r = random(77);
    this.delay = Float32Array.from({ length: N }, () => r() * 0.35);
    this.observer = new ResizeObserver(() => this.resize());
    this.observer.observe(canvas.parentElement);
    this.resize();
  }
  resize() {
    const { clientWidth: W, clientHeight: H } = this.canvas.parentElement;
    if (!W || !H) return;
    const d = Math.min(devicePixelRatio || 1, 2);
    Object.assign(this, { W, H });
    this.canvas.width = W * d;
    this.canvas.height = H * d;
    this.x.setTransform(d, 0, 0, d, 0, 0);
    this.to = LAYOUTS[this.name](W, H);
    this.from = this.to;
    this.draw();
  }
  show(name) {
    if (name === this.name) return;
    this.from = this.now();
    this.name = name;
    this.to = LAYOUTS[name](this.W, this.H);
    gsap.killTweensOf(this);
    this.t = still ? 1 : 0;
    if (still) this.draw();
    else gsap.to(this, { t: 1, duration: 1.05, ease: 'none', onUpdate: () => this.draw() });
  }
  /* squares as they are drawn at this moment, so a new choice can start from anywhere */
  now() {
    if (this.t >= 1) return this.to;
    const size = this.from.size + (this.to.size - this.from.size) * this.t;
    return { size, notes: [], at: this.to.at.map((_, i) => this.square(i)) };
  }
  square(i) {
    const a = this.from.at[i], b = this.to.at[i];
    let q = (this.t - this.delay[i]) / 0.65;
    q = q < 0 ? 0 : q > 1 ? 1 : q;
    q = q * q * (3 - 2 * q);
    if (q === 1) return b;
    const m = (u, v) => u + (v - u) * q;
    return [m(a[0], b[0]), m(a[1], b[1]), [m(a[2][0], b[2][0]) | 0, m(a[2][1], b[2][1]) | 0, m(a[2][2], b[2][2]) | 0]];
  }
  draw() {
    const { x, W, H, t, from, to } = this;
    const s = from.size + (to.size - from.size) * Math.min(1, t * 1.2);
    x.clearRect(0, 0, W, H);
    for (let i = 0; i < N; i++) {
      const [a, b, c] = this.square(i);
      x.fillStyle = `rgb(${c})`;
      x.fillRect(a - s / 2, b - s / 2, s, s);
    }
    x.globalAlpha = Math.max(0, (t - 0.75) / 0.25);
    if (to.line) {
      x.fillStyle = '#080a0e';
      x.fillRect(0, to.line, W, 1);
    }
    const big = W < 520 ? 24 : 34;
    for (const [a, b, value, words, side] of to.notes) {
      x.textAlign = side;
      x.fillStyle = '#080a0e';
      x.font = `450 ${big}px Host`;
      x.letterSpacing = `${-big * 0.045}px`;
      x.fillText(value, a, b);
      x.font = `400 ${W < 520 ? 14 : 17}px Host`;
      x.letterSpacing = '0px';
      x.fillStyle = '#363c4a';
      x.fillText(words, a, b + (value ? 24 : 0));
    }
    x.globalAlpha = 1;
  }
  destroy() {
    gsap.killTweensOf(this);
    this.observer.disconnect();
  }
}
