const DECISIONS = [
  ['Where are we losing money?', 'Cost per case, and the price paid for each item', 'Purchasing, contract and case records', 'A ranked list with the gap in dollars', 'We compare what you pay for the same item across vendors and sites, then sort by the amount you could save. The biggest gap sits at the top, with the contract behind it.'],
  ['What will run out next?', 'Weeks of stock left, item by item', 'Stock levels, usage and delivery times', 'A line that shows the day to reorder', 'Average use hides the items that matter. We look at each one, take delivery time into account and warn your team while there is still time to order.'],
  ['Which records need a second look?', 'Totals above a limit, and patterns that do not fit', 'Payment, license and activity records', 'A short review list with a reason for each row', 'Nobody can read every record. Rules agreed with your compliance team find the few that need a person, and every decision is kept for the next audit.'],
  ['Are our clinics performing alike?', 'Visits, waiting time and results per site', 'Scheduling, clinical and billing exports', 'The same small chart for every site, side by side', 'Averages for the whole group hide weak and strong sites. Equal charts make the difference visible at once, and the definition of each measure is the same everywhere.'],
];

export default function Consulting() {
  return (
    <section className="ac" id="consulting">
      <div className="ac-head">
        <h2>Healthcare analytics consulting.</h2>
        <p className="lead">
          A good report starts with a decision, not with a chart. Tell us what you need to decide and we work back to the
          measure, the source and the simplest way to show it.
        </p>
      </div>
      {DECISIONS.map(([q, measure, source, shown, text], i) => (
        <details key={q} name="decision" open={i === 0}>
          <summary>
            <h3>{q}</h3>
            <i aria-hidden="true" />
          </summary>
          <div>
            <p>{text}</p>
            <dl>
              <div>
                <dt>We measure</dt>
                <dd>{measure}</dd>
              </div>
              <div>
                <dt>We read</dt>
                <dd>{source}</dd>
              </div>
              <div>
                <dt>You see</dt>
                <dd>{shown}</dd>
              </div>
            </dl>
          </div>
        </details>
      ))}
    </section>
  );
}
