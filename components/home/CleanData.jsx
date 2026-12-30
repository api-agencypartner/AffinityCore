import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

export default function CleanData() {
  return (
    <section className="pl" id="pile">
      <div className="pt">
        <h2>We clean and organize your data.</h2>
        <p className="lead">
          We remove duplicates, correct names and formats, and match records across Salesforce, Oracle, IQVIA and your other systems.
        </p>
      </div>
      <div className="stk">
        <div data-dots="stack" data-fg="#0a14ff" data-scrub="" data-bottom="" role="img" aria-label="A tall, uneven stack of files, drawn in squares" />
        <ul className="tags" aria-label="Sample records">
          <li>
            <b>Your Hospital</b>
            <i>Salesforce</i>
          </li>
          <li className="x">
            <b>YOUR HOSP.</b>
            <i>Oracle</i>
          </li>
          <li className="x">
            <b>Yuor Hospital</b>
            <i>IQVIA</i>
          </li>
        </ul>
      </div>
      <div className="pn">
        <p className="scan">500K+</p>
        <p className="hl">entries cleaned for one client’s migration, with zero critical data errors</p>
        <a className="tl" href={caseUrl('data-optimization-for-system-migration')}>
          Read the case study
          <Arrow />
        </a>
      </div>
    </section>
  );
}
