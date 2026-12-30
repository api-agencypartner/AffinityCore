'use client';
import { useRef, useState } from 'react';

const BARS = [92, 78, 71, 64, 52, 47, 38, 31, 24, 17];
const SPREAD = [[8, 30, 44, 78], [18, 26, 60], [5, 40, 52, 88], [22, 34, 70], [12, 48, 66, 94]];
const COVER = [9, 7.5, 6, 11, 4, 3, 8, 5, 2.5, 7];
const TREND = [88, 86, 87, 83, 80, 81, 76, 74, 70, 71, 66, 63];

const Compliance = () => (
  <>
    <div className="ad-wide">
      <p className="ad-h">Payments by company, top 10</p>
      <div className="ad-bars">
        {BARS.map((v, i) => (
          <i key={i} style={{ '--v': `${v}%` }} />
        ))}
      </div>
    </div>
    <div>
      <p className="ad-h">Waiting for review</p>
      <ul className="ad-list">
        <li>
          Above yearly limit <b>Review</b>
        </li>
        <li>
          High-risk drug <b>Review</b>
        </li>
        <li>
          Missing contract <b>Review</b>
        </li>
        <li>
          Meals over limit <span>Cleared</span>
        </li>
      </ul>
    </div>
  </>
);
const Supply = () => (
  <>
    <div>
      <p className="ad-h">Same item, different prices</p>
      <div className="ad-spread">
        {SPREAD.map((row, i) => (
          <p key={i}>
            {row.map((x, k) => (
              <i key={x} className={k === row.length - 1 ? 'hi' : ''} style={{ left: `${x}%` }} />
            ))}
          </p>
        ))}
      </div>
    </div>
    <div className="ad-wide">
      <p className="ad-h">Weeks of stock left, with a 4-week line</p>
      <div className="ad-cols">
        {COVER.map((v, i) => (
          <i key={i} className={v < 4 ? 'low' : ''} style={{ '--v': `${(v / 12) * 100}%` }} />
        ))}
      </div>
    </div>
  </>
);
const Leaders = () => (
  <>
    <div className="ad-wide">
      <p className="ad-h">Cost per case, last 12 months</p>
      <svg viewBox="0 0 330 110" preserveAspectRatio="none">
        <polyline points={TREND.map((v, i) => `${i * 30},${110 - (v - 55) * 2.9}`).join(' ')} />
      </svg>
    </div>
    <div>
      <p className="ad-h">Against target</p>
      <ul className="ad-goals">
        {[['Orders on time', 94], ['Data complete', 98], ['Budget used', 61]].map(([t, v]) => (
          <li key={t}>
            {t} <b>{v}%</b>
            <i style={{ '--v': `${v}%` }} />
          </li>
        ))}
      </ul>
    </div>
  </>
);

const ROLES = [
  {
    name: 'Compliance',
    title: 'See risk before an auditor does.',
    text: [
      'Compliance teams need to know what is unusual, why it was flagged and who has looked at it. We bring payments, contracts and licenses into one view, set limits with your team and list every record that crosses them.',
      'Each flag links to the row behind it, so a question from an auditor is answered in minutes. Reports refresh by themselves and keep the same layout every month.',
    ],
    facts: [['16M+', 'records read'], ['$13.18B', 'in payments'], ['1,800+', 'physicians flagged']],
    source: 'Figures from a client project. Charts show sample data.',
    view: Compliance,
  },
  {
    name: 'Supply chain',
    title: 'Know what runs out and what costs too much.',
    text: [
      'Supply teams work with thousands of items, many vendors and prices that drift. We join purchasing, stock and usage data, so one screen shows what is low, what is about to expire and which vendor charges more for the same item.',
      'For a provider with several facilities this view covered more than $250 million in yearly surgical spend. It found 340+ price differences and flagged 1,200+ items close to their expiry date.',
    ],
    facts: [['500,000+', 'purchase records'], ['340+', 'price differences'], ['$150K', 'waste prevented']],
    source: 'Figures from a client project. Charts show sample data.',
    view: Supply,
  },
  {
    name: 'Leadership',
    title: 'One page, the same numbers for everyone.',
    text: [
      'Leaders lose time when two departments bring two versions of the same figure. We define each measure once, write the definition down and show it on one page: cost, service, quality and progress against target.',
      'From there a single click opens the detail behind a number, by site, department or month. Meetings start with what to do, not with whose spreadsheet is right.',
    ],
    facts: [['4', 'measures, not 40'], ['1', 'definition of each'], ['Daily', 'refresh']],
    source: 'All figures and charts show a sample layout.',
    view: Leaders,
  },
];

export default function Dashboards() {
  const [at, setAt] = useState(0);
  const tabs = useRef([]);
  const r = ROLES[at];
  const View = r.view;
  const move = (e) => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + ROLES.length) % ROLES.length;
    setAt(next);
    tabs.current[next].focus();
  };
  return (
    <section className="ad" id="dashboards">
      <h2>Healthcare dashboards for each team.</h2>
      <div className="ad-tabs" role="tablist" aria-label="Teams" onKeyDown={move}>
        {ROLES.map((x, i) => (
          <button
            key={x.name}
            ref={(el) => (tabs.current[i] = el)}
            id={`role-${i}`}
            type="button"
            role="tab"
            aria-selected={i === at}
            aria-controls="role-panel"
            tabIndex={i === at ? 0 : -1}
            onClick={() => setAt(i)}
          >
            {x.name}
          </button>
        ))}
      </div>
      <div className="ad-panel" id="role-panel" role="tabpanel" aria-labelledby={`role-${at}`}>
        <div className="ad-text">
          <h3>{r.title}</h3>
          {r.text.map((t) => (
            <p key={t}>{t}</p>
          ))}
        </div>
        <figure className="ad-frame" key={at}>
          <div className="ad-facts">
            {r.facts.map(([v, t]) => (
              <p key={t}>
                <b>{v}</b>
                {t}
              </p>
            ))}
          </div>
          <div className="ad-view" aria-hidden="true">
            <View />
          </div>
          <figcaption>{r.source}</figcaption>
        </figure>
      </div>
    </section>
  );
}
