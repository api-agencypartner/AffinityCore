/* Tables and the links between them. Drawn twice: wide for desktop, two columns for phones. */
const T = {
  Customers: ['Name', 'Address', 'Owner'],
  Orders: ['Customer', 'Product', 'Date'],
  Products: ['Name', 'Supplier', 'Status'],
  Contracts: ['Customer', 'Supplier', 'End date'],
  Owners: ['Name', 'Team', 'Contact'],
  Suppliers: ['Name', 'Address', 'Owner'],
  'New system': ['Customer', 'Product'],
};
const WIDE = {
  box: '0 -4 760 622',
  w: 200,
  at: { Customers: [20, 0], Orders: [280, 0], Products: [540, 0], Contracts: [20, 236], Owners: [280, 236], Suppliers: [540, 236], 'New system': [280, 486] },
  links: ['M220 62H280', 'M540 62H480', 'M120 124V236', 'M640 124V236', 'M220 106H250V298H280', 'M120 360V420H640V360', 'M540 298H480'],
  fresh: ['M280 548H4V62H20', 'M480 548H756V62H740'],
};
const NARROW = {
  box: '0 -4 360 644',
  w: 168,
  at: { Customers: [0, 0], Orders: [192, 0], Contracts: [0, 176], Products: [192, 176], Owners: [0, 352], Suppliers: [192, 352], 'New system': [96, 540] },
  links: ['M168 62H192', 'M84 124V176', 'M276 124V176', 'M276 300V352', 'M84 300V352', 'M168 414H192', 'M168 238H192'],
  fresh: ['M180 540V62'],
};

function Model({ plan, className }) {
  return (
    <svg className={className} viewBox={plan.box} aria-hidden="true">
      <g className="ma-links">
        {plan.links.map((d) => (
          <path key={d} d={d} pathLength="1" />
        ))}
      </g>
      <g className="ma-fresh">
        {plan.fresh.map((d) => (
          <path key={d} d={d} pathLength="1" />
        ))}
      </g>
      {Object.entries(plan.at).map(([name, [x, y]]) => (
        <g key={name} className={name === 'New system' ? 'ma-new' : 'ma-table'}>
          <rect x={x} y={y} width={plan.w} height={38 + T[name].length * 28 + 2} />
          <rect className="ma-bar" x={x} y={y} width={plan.w} height="38" />
          <text className="ma-name" x={x + 14} y={y + 25}>
            {name}
          </text>
          {T[name].map((field, i) => (
            <text key={field} x={x + 14} y={y + 59 + i * 28}>
              {field}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}

const STEPS = [
  [
    'One home for each fact',
    'A supplier’s address should be stored once and used everywhere. We list the facts your teams depend on, such as customers, products, suppliers, contracts and owners, and give each one a single home.',
    'When an address changes, it changes in one place. Every report that uses it stays correct.',
  ],
  [
    'Clear links between records',
    'An order belongs to a customer. A product belongs to a supplier. A contract belongs to both. We define those links in the model, so nobody rebuilds them by hand in a spreadsheet.',
    'A question that needed three exports, such as which contracts cover a product, becomes one search.',
  ],
  [
    'Room for the next system',
    'Healthcare organizations add sites, products and software every year. Shared naming rules, stable record numbers and documented fields leave room for that. A new system connects to the same customers and products instead of bringing its own copy.',
    'You receive the data model, a data dictionary and the naming rules, written so your own team can maintain them.',
  ],
];

export default function Architecture() {
  return (
    <section className="ma" id="architecture">
      <div className="ma-text">
        <h2>Healthcare data architecture.</h2>
        {STEPS.map(([title, ...text], i) => (
          <article key={title} data-step={i + 1}>
            <h3>{title}</h3>
            {text.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </article>
        ))}
      </div>
      <div
        className="ma-draw"
        data-at="3"
        role="img"
        aria-label="A data model. Customers, orders, products, contracts, owners and suppliers are each stored in one table and linked to each other. A new system connects to the same customers and products."
      >
        <Model plan={WIDE} className="ma-wide" />
        <Model plan={NARROW} className="ma-narrow" />
      </div>
    </section>
  );
}
