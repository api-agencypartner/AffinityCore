import { postUrl } from '@/lib/site';
import { post } from '@/lib/posts';

const PATHS = [
  ['Clean up your data', ['what-is-data-management', 'cleaning-healthcare-data', 'healthcare-data-governance-framework-explained', 'healthcare-data-migration-challenges']],
  ['Build better reports', ['clinical-vs-operational-analytics-in-healthcare', 'build-a-healthcare-analytics-dashboard', 'power-bi-vs-tableau', 'predictive-analytics-in-healthcare']],
  ['Reduce daily work', ['automation-reduces-manual-data-errors-healthcare', 'healthcare-data-entry-outsourcing-business-growth', 'onshore-vs-offshore-data-management-finding-the-right-balance', 'data-analytics-outsourcing-vs-in-house-team']],
];

export default function Paths() {
  return (
    <section className="pt" id="start">
      <h2>Start here.</h2>
      <div>
        {PATHS.map(([title, slugs]) => (
          <div key={title}>
            <h3>{title}</h3>
            <ol>
              {slugs.map((s, i) => (
                <li key={s}>
                  <a href={postUrl(s)}>
                    <b aria-hidden="true">{i + 1}</b>
                    {post(s).title}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </section>
  );
}
