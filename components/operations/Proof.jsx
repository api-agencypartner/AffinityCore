import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

const Months = ({ label, used }) => (
  <div className="op-row">
    <p>{label}</p>
    <div role="img" aria-label={`${used} of 6 months`}>
      {Array.from({ length: 6 }, (_, i) => (
        <i key={i} className={i < used ? 'on' : ''} />
      ))}
    </div>
  </div>
);

export default function Proof() {
  return (
    <section className="op" id="proof">
      <div className="op-pic" data-dots="boxesw" data-bottom="" role="img" aria-label="Stacked shipping boxes, drawn in squares" />
      <div className="op-text">
        <h2>Six months planned, three months used.</h2>
        <Months label="Planned" used={6} />
        <Months label="Used" used={3} />
        <p className="lead">
          A healthcare client had stock ready to ship, held up by incomplete distribution requests. A team of four cleared
          90% of the backlog in the first two months.
        </p>
        <ul>
          <li>
            <b>60%</b> better distribution efficiency
          </li>
          <li>
            <b>85%</b> of requests approved first time
          </li>
          <li>
            <b>50%</b> shorter distribution delays
          </li>
        </ul>
        <a className="tl" href={caseUrl('optimizing-healthcare-inventory-distribution')}>
          Read the case study
          <Arrow />
        </a>
      </div>
    </section>
  );
}
