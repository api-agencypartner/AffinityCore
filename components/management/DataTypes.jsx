import { caseUrl } from '@/lib/site';

const TYPES = [
  ['Customers and suppliers', 'Names, addresses, owners, account numbers and contracts. We remove duplicates, complete missing details and keep one record that sales, finance and shipping all use.'],
  ['Products', 'Item numbers, descriptions, status and approvals. In one project we retired more than 800 outdated products from every system with 99% accuracy, working with 80 product owners.', 'product-data-management-efficiency'],
  ['Providers', 'Physicians, practices and facilities, often supplied by IQVIA. We match them to your own customer records, so territories, contracts and reports describe the same people.'],
  ['Patients and clinical records', 'Patient records, clinical reports and treatment data. We handle them under HIPAA requirements, keep them apart from business data and limit access to named people.'],
  ['Stock and orders', 'Stock levels, usage, orders and expiry dates. One hospital pharmacy used 12 months of this history to forecast demand and cut stock-outs by 85%.', 'pharmacy-inventory-forecasting'],
  ['Compliance', 'Licenses, certifications, payments and audit evidence. For one compliance team we brought more than 16 million payment records together and automated the reports built on them.', 'compliance-transparency-with-advanced-analytics'],
];

export default function DataTypes() {
  return (
    <section className="mt" id="data-types">
      <h2>Healthcare data we manage.</h2>
      <div className="mt-list">
        {TYPES.map(([title, text, slug]) => (
          <article key={title}>
            <h3>{title}</h3>
            <p>
              {text}
              {slug && (
                <>
                  {' '}
                  <a href={caseUrl(slug)} aria-label={`Read the case study: ${title}`}>
                    Read the case study
                  </a>
                </>
              )}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
