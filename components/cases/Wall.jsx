'use client';
import { useState } from 'react';
import { bySlug } from '@/lib/cases';
import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

const ORDER = [
  ['compliance-transparency-with-advanced-analytics', 'a'],
  ['optimizing-healthcare-inventory-distribution', 'b'],
  ['product-data-management-efficiency', 'c'],
  ['surgical-supply-chain-optimization-spend-analytics', 'd'],
  ['data-optimization-for-system-migration', 'e'],
  ['pharmacy-inventory-forecasting', 'f'],
  ['healthcare-data-management-optimization', 'g'],
];
const FILTERS = [
  ['all', 'All projects'],
  ['management', 'Data management'],
  ['analytics', 'Analytics'],
  ['operations', 'Data operations'],
];
export const SERVICE = Object.fromEntries(FILTERS);

export default function Wall() {
  const [filter, setFilter] = useState('all');
  const shown = ORDER.filter(([slug]) => filter === 'all' || bySlug[slug].service === filter);
  const pick = (key) => {
    // the motion script moves the tiles to their new places
    const move = window.moveTiles;
    if (move) move(() => setFilter(key));
    else setFilter(key);
  };
  return (
    <section className="cw" id="top">
      <div className="cw-head">
        <h1>Healthcare data case studies.</h1>
        <div>
          <p className="lead">Seven projects for healthcare organizations. Each number comes from the work described behind it.</p>
          <div className="cw-filter" role="group" aria-label="Show projects by service">
            {FILTERS.map(([key, label]) => (
              <button key={key} type="button" aria-pressed={filter === key} onClick={() => pick(key)}>
                {label}
              </button>
            ))}
          </div>
          <p className="hide" role="status">
            {shown.length} projects shown
          </p>
        </div>
      </div>
      <ul className={`cw-wall n${shown.length}`}>
        {ORDER.map(([slug, place]) => {
          const c = bySlug[slug];
          const on = shown.some(([s]) => s === slug);
          return (
            <li key={slug} className={`t-${place}`} hidden={!on}>
              <a href={caseUrl(slug)}>
                <span className="cw-top">
                  <span>{c.name}</span>
                  <Arrow />
                </span>
                <span className="cw-pic" data-own="" data-dots={c.map} data-fg={'cdf'.includes(place) ? '#0a14ff' : undefined} />
                <strong className="scan">{c.big}</strong>
                <span className="cw-line">{c.line}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
