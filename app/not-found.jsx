import { url } from '@/lib/site';
import Arrow from '@/components/Arrow';
import SiteMotion from '@/components/SiteMotion';
import './not-found.css';

export const metadata = { title: 'Page not found | AffinityCore', robots: { index: false } };

const WAYS = [
  ['management', 'Data management services'],
  ['analytics', 'Data analytics and visualization'],
  ['operations', 'Data operations services'],
  ['home', 'Homepage'],
];

export default function NotFound() {
  return (
    <main id="content" className="nf">
      <div className="nf-text">
        <h1>This page is missing.</h1>
        <p className="lead">The address may have changed, or the page was removed. These pages are in place:</p>
        <ul>
          {WAYS.map(([key, label]) => (
            <li key={key}>
              <a href={url(key)}>
                {label}
                <Arrow />
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="nf-pic" data-dots="missing" role="img" aria-label="A steel tray of equal tiles with one tile missing" />
      <SiteMotion page="none" />
    </main>
  );
}
