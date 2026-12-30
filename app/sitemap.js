import { CASES } from '@/lib/cases';
import { REBUILT } from '@/lib/rebuilt';
import { LIVE, PAGES } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap() {
  const pages = Object.entries(PAGES).filter(([k]) => k !== 'thanks').map(([, p]) => p.path);
  return [...pages, ...CASES.map((c) => `/case-studies/${c.slug}/`), ...REBUILT.map((s) => `/${s}/`)].map((p) => ({ url: LIVE + p }));
}
