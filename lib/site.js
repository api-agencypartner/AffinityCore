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
/* pages that end with the contact form */
export const hasForm = (path) => path !== PAGES.contact.path && Object.values(PAGES).some((p) => p.built && p.path === path);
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
