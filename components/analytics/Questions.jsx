'use client';
import { useEffect, useRef, useState } from 'react';
import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

const ASK = [
  {
    key: 'companies',
    q: 'Which companies paid the most?',
    a: 'The top 25 companies made 61% of all payments. Each square stands for about $11 million. The compliance team now knows where to look first.',
    head: ['Paid by', 'Share'],
    rows: [['Top 25 companies', '61%'], ['All other companies', '39%'], ['Total', '$13.18B']],
    alt: 'Two blocks of squares. The larger, blue block is the 61% paid by the top 25 companies.',
  },
  {
    key: 'states',
    q: 'Where did it happen?',
    a: 'Seven states made up 49% of the national volume. On average, each of them handled about six times as much as any other state.',
    head: ['States', 'Share', 'Average per state'],
    rows: [['Top 7 states', '49%', '7%'], ['Other 43 states', '51%', '1.2%']],
    alt: 'Fifty columns of squares. Seven tall blue columns stand beside 43 short grey ones.',
  },
  {
    key: 'unusual',
    q: 'What needs a second look?',
    a: 'More than 1,800 physicians received over $50,000 in a year, and 580 payments were linked to high-risk drugs. The dashboard lists them by name for review.',
    head: ['Flag', 'Found'],
    rows: [['Physicians above $50,000 a year', '1,800+'], ['High-risk drug payments', '580+']],
    alt: 'Most squares sit below a line marked $50,000 a year. A few pink squares are above it.',
    note: 'The drawing is schematic. The numbers are from the project.',
  },
  {
    key: 'time',
    q: 'How long does the report take?',
    a: 'It used to take more than 30 hours a week, or about 130 a month. It now takes under 3 hours a month. The blue squares are what is left.',
    head: ['Report', 'Hours a month'],
    rows: [['Before, by hand', 'About 130'], ['Now, automated', 'Under 3']],
    alt: 'A large grey block of squares for the hours saved, next to one thin blue column for the hours still needed.',
  },
];

export default function Questions() {
  const [at, setAt] = useState(0);
  const canvas = useRef(null);
  const chart = useRef(null);
  const tabs = useRef([]);

  useEffect(() => {
    let io, gone;
    Promise.all([import('@/lib/units'), document.fonts.load('450 34px Host')]).then(([{ default: Units }]) => {
      if (gone) return;
      const c = (chart.current = new Units(canvas.current));
      // the first chart forms once, when it comes into view
      io = new IntersectionObserver(([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        c.ready = true;
        c.show(ASK[c.want || 0].key);
      }, { threshold: 0.3 });
      io.observe(canvas.current);
    });
    return () => {
      gone = true;
      io?.disconnect();
      chart.current?.destroy();
    };
  }, []);

  const pick = (i) => {
    setAt(i);
    const c = chart.current;
    if (!c) return;
    c.want = i;
    if (c.ready) c.show(ASK[i].key);
  };
  const move = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + ASK.length) % ASK.length;
    pick(next);
    tabs.current[next].focus();
  };
  const now = ASK[at];

  return (
    <section className="aq" id="questions">
      <div className="aq-side">
        <h2>One data set, four answers.</h2>
        <p className="aq-lead">
          A healthcare compliance team had 16 million payment records and no quick way to read them. Choose a question.
        </p>
        <div role="tablist" aria-label="Questions about the payment data" aria-orientation="vertical" onKeyDown={move}>
          {ASK.map((x, i) => (
            <button
              key={x.key}
              ref={(el) => (tabs.current[i] = el)}
              id={`ask-${x.key}`}
              type="button"
              role="tab"
              aria-selected={i === at}
              aria-controls="answer"
              tabIndex={i === at ? 0 : -1}
              onClick={() => pick(i)}
            >
              {x.q}
              <i aria-hidden="true" />
            </button>
          ))}
        </div>
        <a className="tl" href={caseUrl('compliance-transparency-with-advanced-analytics')}>
          Read the case study
          <Arrow />
        </a>
      </div>
      <div className="aq-main" id="answer" role="tabpanel" aria-labelledby={`ask-${now.key}`}>
        <div className="aq-chart">
          <canvas ref={canvas} role="img" aria-label={now.alt} />
        </div>
        <div className="aq-answer" key={now.key}>
          <p>
            {now.a}
            {now.note && <small>{now.note}</small>}
          </p>
          <table>
            <thead>
              <tr>
                {now.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {now.rows.map(([name, ...cells]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {cells.map((c, i) => (
                    <td key={i}>{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
