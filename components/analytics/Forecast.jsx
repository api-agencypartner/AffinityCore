'use client';
import { useState } from 'react';
import { caseUrl } from '@/lib/site';
import Slider from '@/components/Slider';

const WEEKS = 16, W = 800, H = 380, TOP = 40;

export default function Forecast() {
  const [stock, setStock] = useState(600);
  const [use, setUse] = useState(60);
  const [lead, setLead] = useState(3);
  const out = stock / use;
  const order = out - lead;
  const late = order < 0;
  const x = (w) => (Math.min(w, WEEKS) / WEEKS) * W;
  const y = (n) => H - (n / 1000) * (H - TOP);
  const end = Math.min(out, WEEKS);
  const week = (n) => (n < 1 ? 'this week' : `in week ${Math.floor(n)}`);
  const answer = late
    ? 'Order now. Stock runs out before a delivery can arrive.'
    : `Reorder ${week(order)}. Stock runs out ${out > WEEKS ? `after week ${WEEKS}` : week(out)}.`;

  return (
    <section className="af" id="forecasting">
      <div className="af-text">
        <h2>Predictive analytics and forecasting.</h2>
        <p>
          A forecast answers one practical question: when do we need to act? We use your own history to estimate what
          comes next, show how sure we are and update the estimate as new data arrives.
        </p>
        <p>
          A hospital pharmacy kept running short of critical medicines because it ordered only when a shelf looked empty.
          We used 12 months of dispensing data to predict the next three. Stock-outs fell by 85% and purchasing lead time
          improved by 40%.{' '}
          <a href={caseUrl('pharmacy-inventory-forecasting')}>Read the forecasting case study</a>
        </p>
        <p>The same method works for staffing, visits, returns, spending and any other number with a history.</p>
      </div>
      <div className="af-tool">
        <p className={`af-answer${late ? ' late' : ''}`} role="status">
          {answer}
        </p>
        <svg viewBox={`0 0 ${W} ${H + 34}`} role="img" aria-label={`Stock falls from ${stock} units to zero over ${out.toFixed(1)} weeks. ${answer}`}>
          <rect x={x(Math.max(0, order))} y={TOP} width={Math.max(0, x(out) - x(Math.max(0, order)))} height={H - TOP} className="af-wait" />
          {Array.from({ length: WEEKS / 2 + 1 }, (_, i) => (
            <text key={i} className={i === 1 ? 'near' : undefined} x={x(i * 2)} y={H + 26} textAnchor={i === 0 ? 'start' : i * 2 === WEEKS ? 'end' : 'middle'}>
              {i === 0 ? 'Week 0' : i * 2}
            </text>
          ))}
          <line x1="0" x2={W} y1={H} y2={H} />
          <polygon points={`0,${y(stock)} ${x(end)},${y(stock - use * end)} ${x(end)},${H} 0,${H}`} className="af-area" />
          <line x1="0" y1={y(stock)} x2={x(end)} y2={y(stock - use * end)} className="af-line" />
          {!late && order < WEEKS && (
            <g>
              <line x1={x(order)} x2={x(order)} y1={TOP - 8} y2={H} className="af-mark" />
              <rect x={x(order) - 7} y={y(stock - use * order) - 7} width="14" height="14" className="af-dot" />
              <text x={x(order) + (order > 11 ? -12 : 12)} y={TOP + 24} textAnchor={order > 11 ? 'end' : 'start'} className="af-tag">
                Reorder
              </text>
            </g>
          )}
        </svg>
        <div className="af-controls">
          <Slider id="f-stock" label="Stock today" unit="units" value={stock} min={100} max={1000} step={50} onChange={setStock} />
          <Slider id="f-use" label="Weekly use" unit="units" value={use} min={20} max={200} step={10} onChange={setUse} />
          <Slider id="f-lead" label="Delivery time" unit={lead === 1 ? 'week' : 'weeks'} value={lead} min={1} max={6} onChange={setLead} />
        </div>
        <p className="af-note">A simple example with steady use. Real models also learn seasons, trends and exceptions.</p>
      </div>
    </section>
  );
}
