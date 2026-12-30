/* Data analytics page only */
import { gsap, still } from './core';

export default function analytics() {
  if (still) return;
  gsap.from('.ah-text>*', { opacity: 0, duration: 1, delay: 0.45, stagger: 0.1 });
}
