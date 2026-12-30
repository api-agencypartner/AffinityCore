/* One place for addresses, so a page goes live by changing `built`. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const LIVE = 'https://affinitycore.co';
export const asset = (path) => BASE + path;

/* `path` is the address on this site. Until a page is built, links go to the current live site. */
export const PAGES = {
  home: { path: '/', built: true },
  services: { path: '/our-services/', built: false },
  management: { path: '/data-management-services/', built: true },
  analytics: { path: '/data-analytics-visualization/', built: false },
  operations: { path: '/data-operations-services/', built: false, until: '/#services' },
  about: { path: '/about-us/', built: false },
  blog: { path: '/blogs/', built: false },
  cases: { path: '/case-studies/', built: false },
  contact: { path: '/contact-us/', built: false },
  privacy: { path: '/privacy-policy/', built: false },
  terms: { path: '/terms-conditions/', built: false },
};
export const BILLING = 'https://rcm.affinitycore.co/';

export function url(key) {
  if (key === 'billing') return BILLING;
  const page = PAGES[key];
  if (page.built) return BASE + page.path;
  return page.until ? BASE + page.until : LIVE + page.path;
}
export const caseUrl = (slug) => `${LIVE}/case-studies/${slug}/`;
export const postUrl = (slug) => `${LIVE}/${slug}/`;

export const CONTACT = {
  email: 'info@affinitycore.co',
  address: ['5830 Granite Pkwy, STE 100-219', 'Plano, TX 75024'],
  trust: 'https://app.accountablehq.com/trust/affinitycore-consulting',
};

/* Page metadata. The preview stays out of search engines; set NEXT_PUBLIC_INDEX=1 at launch. */
export const meta = ({ title, description, path }) => ({
  title,
  description,
  alternates: { canonical: LIVE + path },
  robots: process.env.NEXT_PUBLIC_INDEX === '1' ? undefined : { index: false },
  openGraph: { title, description, url: LIVE + path, siteName: 'AffinityCore', type: 'website' },
});
