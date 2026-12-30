'use client';
import { useState } from 'react';
import { bySlug } from '@/lib/cases';
import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

const PROBLEMS = [
  ['reports that take too long', 'compliance-transparency-with-advanced-analytics'],
  ['a move to a new system', 'data-optimization-for-system-migration'],
  ['a growing backlog', 'optimizing-healthcare-inventory-distribution'],
  ['prices that do not match', 'surgical-supply-chain-optimization-spend-analytics'],
  ['stock that runs out', 'pharmacy-inventory-forecasting'],
  ['outdated product records', 'product-data-management-efficiency'],
  ['too few data specialists', 'healthcare-data-management-optimization'],
];

export default function Finder() {
  const [at, setAt] = useState(0);
  const c = bySlug[PROBLEMS[at][1]];
  return (
    <section className="cf" id="find">
      <h2 data-plain="">
        <label htmlFor="problem">We need help with </label>
        <select id="problem" value={at} onChange={(e) => setAt(+e.target.value)}>
          {PROBLEMS.map(([label], i) => (
            <option key={label} value={i}>
              {label}
            </option>
          ))}
        </select>
      </h2>
      <div className="cf-answer" aria-live="polite">
        <p className="cf-label">We solved this for a {c.client.charAt(0).toLowerCase() + c.client.slice(1)}</p>
        <div key={c.slug}>
          <h3>{c.title}</h3>
          <p>{c.lead}</p>
          <a className="btn" href={caseUrl(c.slug)}>
            Read the {c.name.toLowerCase()} case study
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
