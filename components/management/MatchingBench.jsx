'use client';
import { useMemo, useState } from 'react';
import { ROWS, match } from '@/lib/matching';

const RULES = [
  ['caps', 'Ignore capitals', 'CITY HOSPITAL and City Hospital are one customer. We compare names without capitals or punctuation.'],
  ['short', 'Write out short forms', 'Hosp. means Hospital, but a computer does not know that. We write your short forms out in full.'],
  ['spelling', 'Catch spelling slips', 'One wrong letter creates a second customer. We flag near matches and confirm them before any change.'],
  ['address', 'Compare addresses', 'Some records share no part of the name. The same street address shows that they belong together.'],
];
const NONE = { caps: false, short: false, spelling: false, address: false };
const ALL = { caps: true, short: true, spelling: true, address: true };
const CUSTOMERS = 4;

export default function MatchingBench() {
  const [rules, setRules] = useState(NONE);
  const groups = useMemo(() => match(rules), [rules]);
  const n = groups.length;
  const place = {};
  groups.forEach((g, i) => g.forEach((r, j) => (place[r.id] = { i, lead: j === 0, group: g })));
  const done = n === CUSTOMERS;

  return (
    <section className="mb" id="matching">
      <div className="mb-head">
        <h2>Data cleaning and matching.</h2>
        <p className="lead">
          One customer often sits in three systems under three names. Switch on a rule and see which rows belong together.
        </p>
      </div>
      <div className="mb-grid">
        <div className="mb-rules">
          {RULES.map(([key, title, text]) => (
            <div className="mb-rule" key={key}>
              <button
                type="button"
                role="switch"
                aria-checked={rules[key]}
                aria-describedby={`rule-${key}`}
                onClick={() => setRules((r) => ({ ...r, [key]: !r[key] }))}
              >
                {title}
                <i aria-hidden="true" />
              </button>
              <p id={`rule-${key}`}>{text}</p>
            </div>
          ))}
          <div className="mb-count">
            <p role="status">
              <b className="scan">{n}</b>
              <span>{done ? 'real customers' : `rows left, ${CUSTOMERS} real customers`}</span>
            </p>
            <button type="button" className="btn" onClick={() => setRules(done ? NONE : ALL)}>
              {done ? 'Start again' : 'Switch on all rules'}
            </button>
          </div>
        </div>
        <div className="mb-table" style={{ '--n': n }}>
          <div className="mb-cols" aria-hidden="true">
            <span>Customer</span>
            <span>Address</span>
            <span>Found in</span>
          </div>
          <ul aria-label="Sample customer rows">
            {ROWS.map((row) => {
              const { i, lead, group } = place[row.id];
              const full = lead && group.length === 3;
              return (
                <li
                  key={row.id}
                  className={`${lead ? '' : 'gone'} ${full ? 'full' : ''} ${lead && !full && !row.id.endsWith('1') ? 'odd' : ''}`}
                  style={{ '--i': i }}
                  aria-hidden={!lead}
                >
                  <b>{row.name}</b>
                  <span>{row.address || 'Missing'}</span>
                  <em>{group.map((r) => r.source).join(', ')}</em>
                </li>
              );
            })}
          </ul>
          <p className="mb-note">Sample data. The rules run in your browser.</p>
        </div>
      </div>
      <div className="mb-more">
        <h3>How it works on your data</h3>
        <p>
          We agree the rules with the people who own the data and run them on a copy, never on the live system. Clear
          matches are merged. Uncertain ones go to a person, who decides and records why.
        </p>
        <p>
          Merging is only half of the work. We also complete what is missing. In one project we matched records against
          system documents to fill in supplier owners and primary addresses, and cut incomplete or misclassified records
          by 95%.
        </p>
      </div>
    </section>
  );
}
