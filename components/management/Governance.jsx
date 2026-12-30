'use client';
import { useRef, useState } from 'react';

const FIELDS = [
  { label: 'Customer name', value: 'City Hospital', owner: 'Customer data team', rule: 'Must match one master record', access: 'All staff', text: 'The name every other system copies. New spellings are matched to this record, not added beside it.' },
  { label: 'Address', value: '100 Main Street', owner: 'Customer data team', rule: 'Must pass an address check', access: 'All staff', text: 'Checked when it is entered and again on a schedule, so deliveries and invoices go to the right door.' },
  { label: 'Account owner', value: 'Sales operations', owner: 'Sales manager', rule: 'Must be a current employee', access: 'All staff', text: 'When a person leaves, their records are flagged the same day and passed to somebody else.' },
  { label: 'License', value: 'Valid to June 2027', owner: 'Compliance', rule: 'Must be in date', access: 'Compliance and operations', text: 'A reminder goes out before the date passes, so no product ships against an expired license.' },
  { label: 'Contract', value: 'Active, 3 products', owner: 'Finance', rule: 'Must have a start and an end date', access: 'Finance and sales', text: 'Prices and terms are linked to the contract, so invoices can be checked against what was agreed.' },
  { label: 'Patient contact', value: 'Restricted', owner: 'Privacy officer', rule: 'Encrypted, and every view is logged', access: 'Named people only', text: 'Protected health information is separated from business data and handled under HIPAA requirements.' },
];

const HOW = [
  ['Quality checks', 'Checks run every time data is added or changed. They look for empty fields, wrong formats, values out of range and records that disagree between systems. The results go into one list, sorted by what matters most.'],
  ['Ownership', 'Each group of fields has one owner in your organization. The owner approves changes to the rules, settles disagreements between departments and sees how quality moves from month to month.'],
  ['Access and privacy', 'People see the data their job needs and nothing more. Protected health information is encrypted, activity is monitored and access is reviewed when somebody changes role.'],
];

export default function Governance() {
  const [at, setAt] = useState(0);
  const tabs = useRef([]);
  const f = FIELDS[at];
  const move = (e) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    if (!step) return;
    e.preventDefault();
    const next = (at + step + FIELDS.length) % FIELDS.length;
    setAt(next);
    tabs.current[next].focus();
  };
  return (
    <section className="mg" id="governance">
      <div className="mg-head">
        <h2>Data quality and governance.</h2>
        <div>
          <p className="lead">Every field needs an owner, a rule and a list of people who may see it.</p>
          <p>
            Data goes wrong when nobody is responsible for it. We agree who owns each field, what a correct value looks
            like and how often it is checked. The checks then run by themselves and report only what needs a decision.
            Choose a field in the sample record to see how that looks.
          </p>
        </div>
      </div>
      <div className="mg-record">
        <div className="mg-fields" role="tablist" aria-label="Fields in a sample customer record" aria-orientation="vertical" onKeyDown={move}>
          {FIELDS.map((x, i) => (
            <button
              key={x.label}
              ref={(el) => (tabs.current[i] = el)}
              id={`field-${i}`}
              type="button"
              role="tab"
              aria-selected={i === at}
              aria-controls="field-panel"
              tabIndex={i === at ? 0 : -1}
              onClick={() => setAt(i)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setAt(i)}
            >
              <span>{x.label}</span>
              <b>{x.value}</b>
            </button>
          ))}
        </div>
        <div className="mg-panel" id="field-panel" role="tabpanel" aria-labelledby={`field-${at}`} key={at}>
          <h3>{f.label}</h3>
          <dl>
            <div>
              <dt>Owner</dt>
              <dd>{f.owner}</dd>
            </div>
            <div>
              <dt>Rule</dt>
              <dd>{f.rule}</dd>
            </div>
            <div>
              <dt>Who can see it</dt>
              <dd>{f.access}</dd>
            </div>
          </dl>
          <p>{f.text}</p>
        </div>
      </div>
      <div className="mg-how">
        <div className="mg-pic" data-dots="caliper" role="img" aria-label="A caliper measuring a steel cube, with checked cubes in a row behind it" />
        {HOW.map(([title, text]) => (
          <div key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
