'use client';
import { useState } from 'react';
import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

const VALUES = [
  ['Instill trust', '0', 'critical errors after moving 500,000+ entries', 'Trust is earned with checks, not with promises. We compare results with the source, name open questions early and show how a number was calculated.', 'data-optimization-for-system-migration'],
  ['Develop talent', '5', 'days of training before the first live request', 'People do careful work when they understand the reason behind it. New team members learn the client’s rules first and practice before they touch live data.', 'optimizing-healthcare-inventory-distribution'],
  ['Drive results', '3', 'months used for a project planned for six', 'Every project has a number that shows whether it worked. We agree on it at the start and report it until the end.', 'optimizing-healthcare-inventory-distribution'],
  ['See the whole picture', '16M+', 'payment records behind one clear answer', 'A single wrong field can affect an order, an invoice and a report. We look at the whole path before we change one step.', 'compliance-transparency-with-advanced-analytics'],
  ['Cultivate innovation', '85%', 'fewer stock-outs with a three-month forecast', 'New methods are welcome when they solve a real problem. We test them on your own data and keep what works.', 'pharmacy-inventory-forecasting'],
  ['Focus on the client', '80', 'product owners coordinated in one project', 'Your people know things that no system contains. We ask them, write down the answers and build the work around their day.', 'product-data-management-efficiency'],
];

export default function Values() {
  const [at, setAt] = useState(0);
  return (
    <section className="bv" id="values">
      <h2>Six values, each with proof.</h2>
      {VALUES.map(([name, big, fact, text, slug], i) => (
        <article key={name} className={i === at ? 'on' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && setAt(i)}>
          <h3>
            <button type="button" aria-expanded={i === at} aria-controls={`v-${i}`} onClick={() => setAt(i)}>
              {name}
            </button>
          </h3>
          <div id={`v-${i}`}>
            <div>
              <p className="bv-text">{text}</p>
              <p className="bv-fact">
                <strong className="scan">{big}</strong>
                <span>{fact}</span>
                <a className="tl" href={caseUrl(slug)}>
                  See the project
                  <Arrow />
                </a>
              </p>
            </div>
          </div>
        </article>
      ))}
    </section>
  );
}
