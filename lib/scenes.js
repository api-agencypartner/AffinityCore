/* Before-and-after drawings for the case studies. Each scene returns squares with a start and an end:
   [x, y, size, color] for both states, in pixels, plus lines to draw. */
const BLUE = '#0a14ff', PALE = '#9ba3ff', GREY = '#b4bbc6', PINK = '#e81ebe';
const maker = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

export const SCENES = {
  /* useful entries pass, redundant ones stay behind */
  gate(W, H) {
    const r = maker(11), n = 1000, a = [], b = [], good = 800, tall = H > W * 0.95;
    const box = tall ? [0, H * 0.56, W, H * 0.44] : [W * 0.56, 0, W * 0.44, H];
    const cols = Math.ceil(Math.sqrt((good * box[2]) / box[3])), c = Math.min(box[2] / cols, box[3] / Math.ceil(good / cols));
    for (let i = 0; i < n; i++) {
      const s = c * 0.8, ok = i < good;
      const x = tall ? r() * (W - s) : r() * W * 0.42, y = tall ? r() * H * 0.42 : r() * (H - s);
      a.push([x, y, s, ok ? BLUE : PINK]);
      const k = i - good, w = Math.floor((tall ? W : W * 0.42) / c);
      b.push(ok ? [box[0] + (i % cols) * c, box[1] + Math.floor(i / cols) * c, s, BLUE] : [(k % w) * c, (tall ? H * 0.42 : H) - (Math.floor(k / w) + 1) * c, s, GREY]);
    }
    return { a, b, lines: [tall ? [0, H * 0.49, W, H * 0.49] : [W * 0.49, 0, W * 0.49, H]] };
  },
  /* 1,200 payments: 61% end in the rows of the 25 largest companies */
  rank(W, H) {
    const r = maker(5), n = 1200, top = 732, w = Array.from({ length: 25 }, (_, i) => 1 / (i + 11)), sum = w.reduce((p, q) => p + q);
    const len = w.map((v) => Math.round((v / sum) * top));
    len[0] += top - len.reduce((p, q) => p + q);
    const cols = Math.max(len[0], Math.ceil(W / (H / 38))), c = Math.min(W / cols, H / (25 + 2 + Math.ceil((n - top) / cols)));
    const a = [], b = [];
    for (let i = 0; i < n; i++) a.push([r() * (W - c), r() * (H - c), c * 0.8, GREY]);
    len.forEach((l, y) => { for (let x = 0; x < l; x++) b.push([x * c, y * c, c * 0.8, BLUE]); });
    for (let k = 0; k < n - top; k++) b.push([(k % cols) * c, (27 + Math.floor(k / cols)) * c, c * 0.8, GREY]);
    return { a, b };
  },
  /* 340 price differences: ten purchases for each of 34 items */
  price(W, H) {
    const r = maker(3), a = [], b = [], gap = W / 34, s = Math.min(gap * 0.78, 18), mid = H * 0.62;
    for (let i = 0; i < 340; i++) {
      const col = Math.floor(i / 10), k = i % 10, off = Math.pow(r(), 1.5) * (r() < 0.72 ? -1 : 0.55);
      a.push([col * gap, Math.max(0, Math.min(H - s, mid + off * H * 0.6)), s, off < -0.12 ? PINK : BLUE]);
      b.push([col * gap, mid - (k - 4.5) * s * 1.24, s, BLUE]);
    }
    return { a, b, lines: [[0, H - 1, W, H - 1]] };
  },
  /* half a year of weekly stock: orders after zero, then orders at a safe level */
  stock(W, H) {
    const a = [], b = [], weeks = 26, top = 16, c = Math.min(W / weeks, H / (top + 1)), base = H - 2, step = W / weeks;
    const run = (at, wait, fall) => {
      const out = [];
      let v = 13, hold = 0;
      for (let i = 0; i < weeks; i++) {
        out.push(Math.max(0, Math.round(v)));
        v -= fall[i % fall.length];
        if (v <= at) {
          hold += 1;
          if (hold > wait) { v = at > 0 ? 14 : 13; hold = 0; }
        }
      }
      return out;
    };
    const use = [1.6, 1.2, 1.9, 1.4, 1.1, 1.7], late = run(0, 3, use), safe = run(5, 0, use);
    for (let i = 0; i < weeks; i++)
      for (let k = 0; k < top; k++) {
        const x = i * step, y = base - (k + 1) * c, s = c * 0.8, empty = late[i] === 0 && k === 0;
        a.push([x, y, k < late[i] || empty ? s : 0, empty ? PINK : BLUE]);
        b.push([x, y, k < safe[i] ? s : 0, BLUE]);
      }
    return { a, b, still: true, lines: [[0, base, W, base]], after: [[0, base - 5 * c + c * 0.1, W, base - 5 * c + c * 0.1]] };
  },
  /* 800 products become 80 groups, one for each owner */
  owners(W, H) {
    const r = maker(9), a = [], b = [], gx = W > H * 1.3 ? 10 : 8, gy = 80 / gx, c = Math.min(W / (gx * 6 - 1), H / (gy * 3 - 1));
    const px = (W - (gx * 6 - 1) * c) / Math.max(1, gx - 1), py = (H - (gy * 3 - 1) * c) / Math.max(1, gy - 1);
    for (let i = 0; i < 800; i++) {
      const g = Math.floor(i / 10), k = i % 10, x = g % gx, y = Math.floor(g / gx);
      a.push([r() * (W - c), r() * (H - c), c * 0.8, PINK]);
      b.push([x * (6 * c + px) + (k % 5) * c, y * (3 * c + py) + Math.floor(k / 5) * c, c * 0.8, BLUE]);
    }
    return { a, b };
  },
  /* six months of days, three of them not needed */
  calendar(W, H) {
    const a = [], b = [], wide = W > H * 1.35, gx = wide ? 3 : 2, gy = 6 / gx, c = Math.min(W / (gx * 7 - 1), H / (gy * 6 - 1));
    const px = Math.min(c, (W - (gx * 7 - 1) * c) / (gx - 1)), py = Math.min(c, (H - (gy * 6 - 1) * c) / (gy - 1));
    for (let i = 0; i < 180; i++) {
      const m = Math.floor(i / 30), d = i % 30, x = (m % gx) * (7 * c + px) + (d % 6) * c, y = Math.floor(m / gx) * (6 * c + py) + Math.floor(d / 6) * c, s = c * 0.84;
      a.push([x, y, s, PALE]);
      b.push(m < 3 ? [x, y, s, BLUE] : [x + s * 0.36, y + s * 0.36, s * 0.28, GREY]);
    }
    return { a, b, still: true };
  },
  /* 98 of 100 */
  hundred(W, H) {
    const r = maker(21), a = [], b = [], c = Math.min(W, H) / 10, ox = (W - c * 10) / 2, oy = (H - c * 10) / 2;
    for (let i = 0; i < 100; i++) {
      const x = ox + (i % 10) * c, y = oy + Math.floor(i / 10) * c, s = c * 0.86, open = r() < 0.55, t = open ? s * (0.5 + r() * 0.4) : s * 0.8;
      a.push([x + (r() - 0.5) * c * 0.5 + (s - t) / 2, y + (r() - 0.5) * c * 0.5 + (s - t) / 2, t, open ? PINK : GREY]);
      b.push([x, y, s, i === 37 || i === 82 ? PINK : BLUE]);
    }
    return { a, b };
  },
};
