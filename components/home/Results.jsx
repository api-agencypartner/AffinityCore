import { caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

export default function Results() {
  return (
    <section id="work">
      <div className="wk">
        <h2>Client results.</h2>
      </div>
      <article className="case b">
        <div className="t">
          <p className="scan">60%</p>
          <h3 className="hl">better distribution efficiency, in half the time planned</h3>
          <div className="f">
            <p>Finished in 3 months, not 6</p>
            <p>85% of requests approved first time</p>
          </div>
          <a className="tl" href={caseUrl('optimizing-healthcare-inventory-distribution')}>
            Read the case study
            <Arrow />
          </a>
        </div>
        <div className="v">
          <div data-dots="boxesw" role="img" aria-label="Stacked shipping boxes, drawn in squares" />
        </div>
      </article>
      <article className="case w">
        <div className="t">
          <p className="scan" style={{color:"var(--blue)"}}>800+</p>
          <h3 className="hl">outdated products retired from every system</h3>
          <div className="f">
            <p>99% accuracy</p>
            <p>80 product owners coordinated</p>
          </div>
          <a className="tl" href={caseUrl('product-data-management-efficiency')}>
            Read the case study
            <Arrow />
          </a>
        </div>
        <div className="v">
          <div data-dots="shelf" data-fg="#0a14ff" role="img" aria-label="A tall shelf with one row of boxes left and every other level empty, drawn in squares" />
        </div>
      </article>
    </section>
  );
}
