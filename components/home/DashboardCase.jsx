import { asset, caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';
import ReportDash from './ReportDash';

export default function DashboardCase() {
  return (
    <section className="lap" id="story" aria-label="Case study: compliance reporting">
      <div className="ls">
        <div className="mac">
          <img src={asset('/img/laptop.jpg')} alt="Open laptop showing the report being built" width="1536" height="1024" />
          <div className="scr">
            <div className="pane p0">
              <div className="sheet">
                <p className="th">
                  <span>Physician</span>
                  <span>Company</span>
                  <span>Amount</span>
                </p>
                <p className="">
                  <span>Physician A</span>
                  <span>Company 1</span>
                  <span>$4,200</span>
                </p>
                <p className="x">
                  <span>PHYS. A</span>
                  <span>Company 1 Inc</span>
                  <span>4200</span>
                </p>
                <p className="">
                  <span>Physician B</span>
                  <span>Company 2</span>
                  <span>$1,150</span>
                </p>
                <p className="x">
                  <span>Physican B</span>
                  <span>COMPANY 2</span>
                  <span>$1150.00</span>
                </p>
                <p className="">
                  <span>Physician C</span>
                  <span>Company 1</span>
                  <span>$8,900</span>
                </p>
                <p className="x">
                  <span>Phys C</span>
                  <span>Co. 1</span>
                  <span>8,900</span>
                </p>
                <p className="">
                  <span>Physician D</span>
                  <span>Company 2</span>
                  <span>$640</span>
                </p>
              </div>
              <em>Sample rows</em>
            </div>
            <div className="pane p1">
              <b id="cn">0</b>
              <span>payment records in one place</span>
              <div className="ld">
                <i />
              </div>
            </div>
            <div className="pane p2">
              <p className="m">
                <i>Physician A</i>
                <i>PHYS. A</i>
                <i>Physican A</i>
              </p>
              <p className="one">Physician A</p>
              <span>One physician, one record</span>
            </div>
            <div className="pane p3">
              <ReportDash />
            </div>
          </div>
        </div>
        <ul className="chips" aria-hidden="true">
          <li>Yearly files</li>
          <li>Companies</li>
          <li>Physicians</li>
          <li>Payment types</li>
        </ul>
        <div className="say s0">
          <h2>Automated dashboards.</h2>
          <p className="lead">We replace manual reports with dashboards. Here is how we did it for a healthcare compliance team.</p>
        </div>
        <div className="say">
          <h3>We connect</h3>
          <p className="lead">Data integration: 16M+ CMS Open Payments records, worth $13.18B, brought into one place.</p>
        </div>
        <div className="say">
          <h3>We match</h3>
          <p className="lead">Data quality: each company, physician and payment type is tied to one record.</p>
        </div>
        <div className="say">
          <h3>We build</h3>
          <p className="lead">Data visualization: a dashboard that shows who was paid, where and how much.</p>
        </div>
        <div className="say se">
          <h2>
            <span>Reporting cut from</span>
            {' '}
            <span>30 hours a week</span>
            {' '}
            <span>to under 3 a month.</span>
          </h2>
          <p className="lead">Reports refresh automatically, and unusual payments are flagged for review.</p>
          <div className="bt2">
            <a className="btn " href="#talk">
              Talk to a data expert
              <Arrow />
            </a>
            <a className="tl" href={caseUrl('compliance-transparency-with-advanced-analytics')}>
              Read the case study
              <Arrow />
            </a>
          </div>
        </div>
        <ol className="pg" aria-hidden="true">
          <li />
          <li />
          <li />
          <li />
          <li />
        </ol>
      </div>
      <div className="fd">
        <ReportDash />
      </div>
    </section>
  );
}
