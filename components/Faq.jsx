import { postUrl } from '@/lib/site';
import Arrow from './Arrow';

/* Questions open in place. Works without JavaScript. `items` is [question, answer]. */
export default function Faq({ title, items, articles }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
  return (
    <section className="qa" id="faq">
      <div className="qa-side">
        <h2>{title}</h2>
        {articles && (
          <nav aria-label="Related articles">
            <h3>Read more</h3>
            {articles.map(([slug, label]) => (
              <a key={slug} href={postUrl(slug)}>
                {label}
                <Arrow />
              </a>
            ))}
          </nav>
        )}
      </div>
      <div className="qa-list">
        {items.map(([q, a], i) => (
          <details key={q} open={i === 0}>
            <summary>
              <h3>{q}</h3>
              <i aria-hidden="true" />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
    </section>
  );
}
