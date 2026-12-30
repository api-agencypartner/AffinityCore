import { url } from '@/lib/site';

export default function Who() {
  return (
    <>
      <section className="bw" id="who">
        <h2>Who we are.</h2>
        <div>
          <p>
            AffinityCore was founded in 2023 to do one thing well: make healthcare data usable. Healthcare organizations
            collect more information than ever, but much of it is stored twice, written in different ways or locked in
            systems that do not talk to each other.
          </p>
          <p>
            We work on that problem in three ways. <a href={url('management')}>Data management</a> cleans, connects and
            moves records. <a href={url('analytics')}>Data analytics and visualization</a> turns them into dashboards and
            forecasts. <a href={url('operations')}>Data operations</a> gives you a trained team for the work that has to be
            done every day.
          </p>
          <p>
            Our specialists work inside the systems you already use, such as Salesforce, Oracle JD Edwards and IQVIA. You
            keep your software, your rules and the final decision.
          </p>
          <p>
            Medical billing has its own team at AffinityCore. You can reach it on the{' '}
            <a href={url('billing')}>AffinityCore Billers site</a>.
          </p>
        </div>
      </section>
      <section className="bm" aria-label="Mission and vision">
        <div>
          <h2 data-plain="">Mission</h2>
          <p>Help healthcare organizations work better with new ideas, reliable data and full respect for the rules.</p>
        </div>
        <div>
          <h2 data-plain="">Vision</h2>
          <p>A healthcare industry where every decision can rest on data that people trust.</p>
        </div>
      </section>
    </>
  );
}
