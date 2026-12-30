'use client';
import { useRef, useState } from 'react';
import { asset } from '@/lib/site';

const TOOLS = [
  ['Power BI', 'powerbi', true, 'Best when your organization already works in Microsoft 365. We build the data model, write the measures and set up row-level access, so each person sees only their own sites. Reports can be opened in Teams or sent by email on a schedule.'],
  ['Tableau', 'tableau', false, 'Best for exploring large data sets and maps. We used it for a compliance team to make 16 million payment records readable in a few clicks. We also tidy existing workbooks that have become slow or hard to trust.'],
  ['Looker', 'looker', true, 'Best when many teams need the same definitions. Measures are written once in a shared model, so “active customer” means the same in every report. It works well on top of BigQuery.'],
  ['Snowflake', 'snowflake', false, 'The place where data from different systems comes together. We design the tables, load and check the data and keep an eye on running costs, so reports stay fast as your history grows.'],
  ['Google Cloud', 'gcp', true, 'We use BigQuery for very large tables that need quick answers, such as years of public payment files, and connect it to Tableau or Looker for reporting.'],
  ['Redshift', 'redshift', true, 'For teams on Amazon Web Services. We improve slow queries, connect new sources and prepare clean tables that Power BI and Tableau can read directly.'],
];

export default function Tools() {
  const [at, setAt] = useState(0);
  const tabs = useRef([]);
  const move = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + TOOLS.length) % TOOLS.length;
    setAt(next);
    tabs.current[next].focus();
  };
  return (
    <section className="at" id="tools">
      <h2>Tools we build in.</h2>
      <div className="at-tabs" role="tablist" aria-label="Tools" onKeyDown={move}>
        {TOOLS.map(([name, file, word], i) => (
          <button
            key={name}
            ref={(el) => (tabs.current[i] = el)}
            id={`tool-${file}`}
            type="button"
            role="tab"
            aria-selected={i === at}
            aria-controls="tool-panel"
            tabIndex={i === at ? 0 : -1}
            onClick={() => setAt(i)}
          >
            <img src={asset(`/img/${file}.svg`)} alt={word ? '' : name} className={word ? 'mark' : 'word'} />
            {word && name}
          </button>
        ))}
      </div>
      <div className="at-panel" id="tool-panel" role="tabpanel" aria-labelledby={`tool-${TOOLS[at][1]}`} key={at}>
        <h3>{TOOLS[at][0]}</h3>
        <p>{TOOLS[at][3]}</p>
      </div>
    </section>
  );
}
