import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

export default function Proof() {
  return (
    <section className="mp" id="proof">
      <p className="mp-zero scan" aria-hidden="true">
        0
      </p>
      <div className="mp-text">
        <h2>Zero critical data errors in one system migration.</h2>
        <p className="lead">
          A healthcare organization was leaving an old system with cluttered data and unclear ownership. We cleaned and
          completed more than 500,000 entries before the move.
        </p>
        <ul>
          <li>
            <b>98%</b>
            <span>of redundant or outdated information removed</span>
          </li>
          <li>
            <b>60%</b>
            <span>faster data retrieval after the move</span>
          </li>
          <li>
            <b>30%</b>
            <span>faster than the four-month plan</span>
          </li>
        </ul>
        <a className="tl" href={caseUrl('data-optimization-for-system-migration')}>
          Read the case study
          <Arrow />
        </a>
      </div>
    </section>
  );
}
