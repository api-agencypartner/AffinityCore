import { url, caseUrl } from '@/lib/site';
import Arrow from '@/components/Arrow';

export default function ServiceStack() {
  return (
    <section className="svc" id="services">
      <div className="svscene">
        <div className="svin">
          <div className="svh">
            <h2>Healthcare data services</h2>
          </div>
          <article className="sv">
            <button aria-label="Show Manage" />
            <h3 className="scan">Manage</h3>
            <div className="d">
              <p className="lb">Data management services</p>
              <p className="lead">We structure, connect and maintain your healthcare data.</p>
              <ul>
                <li>Data architecture and integration</li>
                <li>Quality checks and governance</li>
                <li>Migration and backup</li>
              </ul>
              <a className="tl" href={url('management')}>
                Data management
                <Arrow />
              </a>
            </div>
            <div className="o ">
              <div data-dots="drawer" role="img" aria-label="An open drawer of sorted files, drawn in squares" />
            </div>
          </article>
          <article className="sv">
            <button aria-label="Show Analyze" />
            <h3 className="scan">Analyze</h3>
            <div className="d">
              <p className="lb">Data analytics and visualization</p>
              <p className="lead">We turn your data into dashboards, reports and forecasts.</p>
              <ul>
                <li>Dashboards in Power BI and Tableau</li>
                <li>Real-time KPI and compliance reporting</li>
                <li>Predictive analytics and forecasting</li>
              </ul>
              <a className="pf" href={caseUrl('pharmacy-inventory-forecasting')}>
                <b>85%</b>
                <span>fewer stock-outs after one forecasting project</span>
                <Arrow />
              </a>
            </div>
            <div className="o ">
              <div data-dots="chart" role="img" aria-label="A metal bar chart, drawn in squares" />
            </div>
          </article>
          <article className="sv">
            <button aria-label="Show Operate" />
            <h3 className="scan">Operate</h3>
            <div className="d">
              <p className="lb">Managed data services</p>
              <p className="lead">We keep your data accurate, secure and ready to use.</p>
              <ul>
                <li>Clinical data management</li>
                <li>Secure storage and report automation</li>
                <li>Backlogs and change requests</li>
              </ul>
              <a className="tl" href={url('operations')}>
                Managed data services
                <Arrow />
              </a>
            </div>
            <div className="o ">
              <div data-dots="ops" role="img" aria-label="A mechanical arm placing the top disc onto a database stack, drawn in squares" />
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
