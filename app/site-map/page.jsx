import { caseUrl, meta, postUrl, url } from '@/lib/site';
import { CASES } from '@/lib/cases';
import { POSTS } from '@/lib/posts';
import SiteMotion from '@/components/SiteMotion';
import '@/components/legal/legal.css';

export const metadata = meta({ title: 'Site Map | AffinityCore', description: 'All pages of the AffinityCore website: services, case studies, articles and company information.', path: '/site-map/' });

const GROUPS = [
  ['Services', [['services', 'Our services'], ['management', 'Data management'], ['analytics', 'Data analytics and visualization'], ['operations', 'Data operations'], ['billing', 'Medical billing (AffinityCore Billers)']]],
  ['Company', [['home', 'Home'], ['about', 'About us'], ['contact', 'Contact'], ['blog', 'Insights'], ['cases', 'Case studies']]],
  ['Legal', [['privacy', 'Privacy policy'], ['terms', 'Terms and conditions'], ['access', 'Accessibility statement']]],
];

export default function Page() {
  const list = (rows) => (
    <ul>
      {rows.map(([href, label]) => (
        <li key={href}>
          <a href={href}>{label}</a>
        </li>
      ))}
    </ul>
  );
  return (
    <main id="content" className="lg">
      <section className="lg-head" id="top">
        <h1>Site map.</h1>
      </section>
      <div className="sm">
        {GROUPS.map(([title, rows]) => (
          <div key={title}>
            <h2 data-plain="">{title}</h2>
            {list(rows.map(([k, l]) => [url(k), l]))}
          </div>
        ))}
        <div>
          <h2 data-plain="">Case studies</h2>
          {list(CASES.map((c) => [caseUrl(c.slug), c.name]))}
        </div>
        <div className="wide">
          <h2 data-plain="">Articles</h2>
          {list(POSTS.map((p) => [postUrl(p.slug), p.title]))}
        </div>
      </div>
      <SiteMotion page="none" />
    </main>
  );
}
