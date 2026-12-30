import { REBUILT } from './rebuilt';

/* One place for addresses, so a page goes live by changing `built`. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const LIVE = 'https://affinitycore.co';
export const asset = (path) => BASE + path;

/* `path` is the address on this site. Until a page is built, links go to the current live site. */
export const PAGES = {
  home: { path: '/', built: true },
  services: { path: '/our-services/', built: true },
  management: { path: '/data-management-services/', built: true },
  analytics: { path: '/data-analytics-visualization/', built: true },
  operations: { path: '/data-operations-services/', built: true },
  about: { path: '/about-us/', built: true },
  blog: { path: '/blogs/', built: true },
  cases: { path: '/case-studies/', built: true },
  contact: { path: '/contact-us/', built: true },
  privacy: { path: '/privacy-policy/', built: true },
  terms: { path: '/terms-conditions/', built: true },
  thanks: { path: '/thank-you/', built: true },
  access: { path: '/accessibility/', built: true },
  map: { path: '/site-map/', built: true },
};
export const BILLING = 'https://rcm.affinitycore.co/';

export function url(key) {
  if (key === 'billing') return BILLING;
  const page = PAGES[key];
  if (page.built) return BASE + page.path;
  return page.until ? BASE + page.until : LIVE + page.path;
}
/* pages that end with the contact form */
const FORM = ['home', 'services', 'management', 'analytics', 'operations', 'about', 'blog', 'cases'].map((k) => PAGES[k].path);
export const hasForm = (path) => FORM.includes(path) || path.startsWith(PAGES.cases.path) || REBUILT.includes(path.slice(1, -1));
export const caseUrl = (slug) => `${BASE}/case-studies/${slug}/`;
/* articles that are not rebuilt yet stay on the current site */
export const postUrl = (slug) => (REBUILT.includes(slug) ? `${BASE}/${slug}/` : `${LIVE}/${slug}/`);

export const CONTACT = {
  email: 'info@affinitycore.co',
  phone: '214-609-4505',
  legal: 'AffinityCore Consulting LLC',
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

/* Path of a page, for search engines */
export const crumbs = (...steps) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...steps].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: LIVE + path })),
});

/* Structured data for a service page */
export const serviceSchema = ({ name, description, path }) => [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Healthcare ${name.toLowerCase()} services`,
    serviceType: name,
    description,
    url: LIVE + path,
    provider: { '@type': 'Organization', name: 'AffinityCore Consulting LLC', url: LIVE },
    areaServed: 'US',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${LIVE}/` },
      { '@type': 'ListItem', position: 2, name: 'Our services', item: `${LIVE}/our-services/` },
      { '@type': 'ListItem', position: 3, name, item: LIVE + path },
    ],
  },
];
