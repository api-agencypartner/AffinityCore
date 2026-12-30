/* Site check: every page on every agreed screen, plus accessibility scans.
   Usage: node scripts/check.mjs http://127.0.0.1:8150/AffinityCore */
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

const base = process.argv[2] || 'http://127.0.0.1:3000';
const cases = ['data-optimization-for-system-migration', 'compliance-transparency-with-advanced-analytics', 'surgical-supply-chain-optimization-spend-analytics', 'pharmacy-inventory-forecasting', 'product-data-management-efficiency', 'optimizing-healthcare-inventory-distribution', 'healthcare-data-management-optimization'].map((s) => `/case-studies/${s}/`);
const articles = ['data-analytics-outsourcing-vs-in-house-team', 'healthcare-data-migration-challenges', 'cleaning-healthcare-data', 'power-bi-vs-tableau', 'build-a-healthcare-analytics-dashboard', 'automation-reduces-manual-data-errors-healthcare'].map((s) => `/${s}/`);
const all = ['/', '/our-services/', '/data-management-services/', '/data-analytics-visualization/', '/data-operations-services/', '/case-studies/', ...cases, '/blogs/', ...articles, '/about-us/', '/contact-us/', '/thank-you/', '/privacy-policy/', '/terms-conditions/', '/accessibility/', '/site-map/', '/404.html'];
const pages = process.argv[3] ? process.argv[3].split(',') : all;
const screens = {
  '23" desktop': [1920, 1080],
  '15" desktop': [1512, 982],
  '14" desktop': [1280, 720],
  'Samsung tablet': [1334, 800, true],
  'iPad landscape': [1194, 834, true],
  'iPad portrait': [834, 1194, true],
  'iPhone 13 Pro Max': [428, 926, true],
  'Galaxy A34': [384, 832, true],
  'Narrow desktop': [1100, 800],
  'Zoomed 400%': [320, 640, true],
};
const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const browser = await chromium.launch({
  executablePath: process.env.CHROME || '/usr/bin/google-chrome',
  args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});
let bad = 0;
const say = (ok, ...t) => { if (!ok) bad++; console.log(ok ? '  ok  ' : '  FAIL', ...t); };

for (const path of pages) {
  console.log(`\n${path}`);
  for (const [name, [width, height, touch]] of Object.entries(screens)) {
    const cx = await browser.newContext({ viewport: { width, height }, hasTouch: !!touch, isMobile: !!touch });
    const p = await cx.newPage();
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('response', (r) => r.status() >= 400 && errors.push(`${r.status()} ${r.url()}`));
    await p.goto(base + path);
    await p.waitForFunction('window.__ok', null, { timeout: 30000 });
    // walk the page so every animation has run
    await p.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.6) {
        window.lenis ? lenis.scrollTo(y, { immediate: true, force: true }) : scrollTo(0, y);
        await new Promise((r) => setTimeout(r, 160));
      }
    });
    const res = await p.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const seen = (e) => { const s = getComputedStyle(e); return s.visibility !== 'hidden' && s.display !== 'none' && e.getClientRects().length; };
      const label = (e) => `${e.tagName.toLowerCase()}.${String(e.className.baseVal ?? e.className).split(' ')[0]} "${e.textContent.trim().slice(0, 30)}"`;
      const cut = [], small = [];
      for (const e of document.querySelectorAll('main h1,main h2,main h3,main p,main a,main button,main li,main td,main dd,footer a')) {
        if (!seen(e) || e.closest('.mm-track,.mac,.hide,.tags,.chips,.mi-names,[aria-hidden=true],.vbg')) continue;
        if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).display !== 'inline') cut.push(label(e));
        const b = e.getBoundingClientRect();
        if (b.width && (b.right > w + 2 || b.left < -2)) cut.push('outside ' + label(e));
      }
      for (const e of document.querySelectorAll('a,button,input,select,textarea,summary')) {
        if (!seen(e) || e.closest('dialog:not([open])')) continue;
        const b = e.getBoundingClientRect();
        if (b.width && (b.width < 24 || b.height < 24) && !e.closest('p,.wg')) small.push(`${label(e)} ${b.width | 0}x${b.height | 0}`);
      }
      return { over: document.documentElement.scrollWidth - w, cut: [...new Set(cut)], small };
    });
    const ok = !errors.length && res.over <= 0 && !res.cut.length && !res.small.length;
    say(ok, `${name} ${width}x${height}`, ok ? '' : JSON.stringify({ errors, ...res }).slice(0, 700));
    if ([1512, 384].includes(width)) {
      await p.evaluate(() => (window.lenis ? lenis.scrollTo(0, { immediate: true, force: true }) : scrollTo(0, 0)));
      await p.waitForTimeout(1200);
      await p.evaluate(axe);
      const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] })).violations.map((x) => `${x.id} (${x.impact}) ${x.nodes.length}: ${x.nodes.slice(0, 3).map((n) => n.target + ' ' + (n.any[0]?.message || '').slice(0, 110)).join(' | ')}`));
      say(!v.length, `accessibility scan, ${v.length} issues`, v.length ? '\n        ' + v.join('\n        ') : '');
    }
    await cx.close();
  }
  // still version for people who reduce motion
  const cx = await browser.newContext({ viewport: { width: 1512, height: 982 }, reducedMotion: 'reduce' });
  const p = await cx.newPage();
  await p.goto(base + path);
  await p.waitForFunction('window.__ok');
  const still = await p.evaluate(() => ({ smooth: !!window.lenis, hidden: [...document.querySelectorAll('main h2,main h3,main p')].filter((e) => { const s = getComputedStyle(e); return s.opacity === '0' && !e.closest('.pp,.qs,.mac,[aria-hidden=true]'); }).length }));
  say(!still.smooth && !still.hidden, 'reduced motion', JSON.stringify(still));
  await cx.close();
}
await browser.close();
console.log(bad ? `\n${bad} checks failed` : '\nAll checks passed');
process.exit(bad ? 1 : 0);
