import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

const FACTS = [
  ['More than 800 products retired', 'Outdated products were taken out of every connected system, one approved step at a time, without stopping the supply chain.'],
  ['80 product owners coordinated', 'Each item had an owner who had to agree. We prepared the request, sent it, followed up and logged the answer.'],
  ['99% accuracy at the end', 'We began with small batches at 96%. Audits every two weeks and direct feedback brought errors below 1%.'],
];

export default function Backlog() {
  return (
    <section className="ob" id="backlog">
      <div className="ob-pin">
        <div className="ob-head">
          <h2>Data backlog clearing.</h2>
          <p>
            <b id="left">0</b>
            <span>entries left from a client backlog of more than 10,000. One square is one entry.</span>
          </p>
        </div>
        <div className="ob-wall">
          <canvas aria-hidden="true" />
          <ol>
            {FACTS.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <a className="tl" href={caseUrl('product-data-management-efficiency')}>
            Read the case study
            <Arrow />
          </a>
        </div>
      </div>
    </section>
  );
}
