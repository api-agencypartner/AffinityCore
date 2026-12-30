import { caseUrl } from '@/lib/site';

const STOPS = [
  ['Received', 'A request arrives in your own system or by email. We check that it is complete and ask for what is missing at once, not days later.'],
  ['Prepared', 'A trained person enters the change with all supporting details, following the rules agreed with your team.'],
  ['Approved', 'Your approver sees a complete request. In one project 85% were approved the first time, with no questions back.'],
  ['Done', 'The change goes live in every connected system, and the request is closed with a record of who did what and when.'],
];

export default function Request() {
  return (
    <section className="or" id="requests">
      <div className="or-head">
        <h2>Change requests, done in a day.</h2>
        <p className="lead">
          New product, new price, new address, new owner. Small changes pile up fast. Our teams process a request in 24
          hours on average.
        </p>
      </div>
      <div className="or-line" aria-hidden="true">
        <i />
        <b />
      </div>
      <ol>
        {STOPS.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ol>
      <p className="or-note">
        <span>0 hours</span>
        <span>24 hours on average</span>
      </p>
      <p className="or-more">
        Averages are from two client projects: <a href={caseUrl('optimizing-healthcare-inventory-distribution')}>inventory distribution</a> and{' '}
        <a href={caseUrl('healthcare-data-management-optimization')}>managed data team</a>.
      </p>
    </section>
  );
}
