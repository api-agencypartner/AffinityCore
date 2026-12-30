import { asset, url, caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

export default function HomeFaq() {
  return (
    <section className="fq" id="faq">
      <h2>Questions about our services.</h2>
      <div className="fd2">
        <div role="tablist" aria-label="Common questions" aria-owns="ft0 ft1 ft2 ft3 ft4" />
        <div className="tb2">
          <button role="tab" id="ft0" aria-controls="fp0" aria-selected="true" style={{'--i':0}}>
            <span>Software</span>
          </button>
          <button role="tab" id="ft1" aria-controls="fp1" aria-selected="false" tabIndex={-1} style={{'--i':1}}>
            <span>Data protection</span>
          </button>
          <button role="tab" id="ft2" aria-controls="fp2" aria-selected="false" tabIndex={-1} style={{'--i':2}}>
            <span>Who we help</span>
          </button>
          <button role="tab" id="ft3" aria-controls="fp3" aria-selected="false" tabIndex={-1} style={{'--i':3}}>
            <span>Backlogs</span>
          </button>
          <button role="tab" id="ft4" aria-controls="fp4" aria-selected="false" tabIndex={-1} style={{'--i':4}}>
            <span>Billing</span>
          </button>
          <a href="#talk">
            <span>Something else?</span>
          </a>
        </div>
        <div className="sh2">
          <div className="pp on" id="fp0" role="tabpanel" aria-labelledby="ft0">
            <h3>Do we need new software?</h3>
            <p className="scan">
              <i>No.</i>
            </p>
            <div className="tx">
              <p>We work with the systems and platforms you already have.</p>
            </div>
            <div className="ex">
              <div className="xl">
                <div>
                  <img src={asset('/img/powerbi.svg')} alt="Power BI" style={{width:"24px"}} />
                </div>
                <div>
                  <img src={asset('/img/tableau.svg')} alt="Tableau" style={{width:"116px"}} />
                </div>
                <div>
                  <img src={asset('/img/snowflake.svg')} alt="Snowflake" style={{width:"118px"}} />
                </div>
                <div>
                  <img src={asset('/img/oracle.svg')} alt="Oracle" style={{width:"108px"}} />
                </div>
                <div>
                  <img src={asset('/img/salesforce.svg')} alt="Salesforce" style={{width:"62px"}} />
                </div>
                <div>
                  <img src={asset('/img/looker.svg')} alt="Looker" style={{width:"24px"}} />
                </div>
              </div>
            </div>
          </div>
          <div className="pp" id="fp1" role="tabpanel" aria-labelledby="ft1">
            <h3>How do you protect our data?</h3>
            <p className="scan">
              <i>HIPAA.</i>
            </p>
            <div className="tx">
              <p>We follow HIPAA requirements and use encryption, monitoring and access controls.</p>
              <a className="tl" href="https://app.accountablehq.com/trust/affinitycore-consulting">
                Open our trust page
                <Arrow />
              </a>
            </div>
            <div className="ex">
              <img className="xs" src={asset('/img/hipaa.png')} alt="HIPAA Compliant seal, powered by Accountable" width="210" />
            </div>
          </div>
          <div className="pp" id="fp2" role="tabpanel" aria-labelledby="ft2">
            <h3>Who do you work with?</h3>
            <p className="scan lo">
              <i>Healthcare.</i>
            </p>
            <div className="tx">
              <p>From single clinics to large MedTech companies.</p>
            </div>
            <div className="ex">
              <ul className="xi">
                <li>Hospitals</li>
                <li>Clinics and medical groups</li>
                <li>Treatment centers</li>
                <li>MedTech companies</li>
              </ul>
            </div>
          </div>
          <div className="pp" id="fp3" role="tabpanel" aria-labelledby="ft3">
            <h3>Can you clear a data backlog?</h3>
            <p className="scan">
              <i>90%</i>
            </p>
            <div className="tx">
              <p>of one client’s distribution backlog was cleared in the first two months.</p>
              <a className="tl" href={caseUrl('optimizing-healthcare-inventory-distribution')}>
                Read the case study
                <Arrow />
              </a>
            </div>
            <div className="ex">
              <div className="xb" role="img" aria-label="90 of 100 requests cleared">
                {Array.from({ length: 100 }, (_, i) => <i key={i} style={{ '--n': i }} className={i < 90 ? 'on' : undefined} />)}
              </div>
            </div>
          </div>
          <div className="pp" id="fp4" role="tabpanel" aria-labelledby="ft4">
            <h3>Do you handle medical billing?</h3>
            <p className="scan">
              <i>Yes.</i>
            </p>
            <div className="tx">
              <p>Billing and coding have their own team and their own site.</p>
            </div>
            <div className="ex">
              <a className="btn" href={url('billing')}>
                Visit AffinityCore Billers
                <Arrow />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
