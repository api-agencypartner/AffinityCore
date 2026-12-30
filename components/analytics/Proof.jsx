import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

export default function Proof() {
  return (
    <section className="ap" id="proof">
      <div className="ap-text">
        <p className="ap-num scan" aria-hidden="true">
          $250M+
        </p>
        <h2>$250 million in surgical spend, readable on one screen.</h2>
        <p className="lead">
          A provider with several facilities tracked thousands of surgical items by hand. Critical items ran out while
          expensive implants expired on the shelf. We joined purchasing and stock data and built the dashboards on top.
        </p>
        <ul>
          <li>
            <b>1,200+</b> items close to expiry, found in time
          </li>
          <li>
            <b>340+</b> price differences for identical items
          </li>
          <li>
            <b>$150K</b> in possible waste prevented
          </li>
        </ul>
        <a className="tl" href={caseUrl('surgical-supply-chain-optimization-spend-analytics')}>
          Read the case study
          <Arrow />
        </a>
      </div>
      <div className="ap-pic" data-dots="trays" role="img" aria-label="Steel shelves with closed instrument trays, one pulled forward" />
    </section>
  );
}
