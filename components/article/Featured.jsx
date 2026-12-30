import { postUrl } from '@/lib/site';
import { article } from '@/lib/articles';
import { TOPICS } from '@/lib/posts';
import { keep } from '@/lib/text';
import Arrow from '@/components/Arrow';

const PICKS = [
  ['data-analytics-outsourcing-vs-in-house-team', 't_control', true],
  ['healthcare-data-migration-challenges', 'racks'],
  ['power-bi-vs-tableau', 'bars'],
];

export default function Featured() {
  return (
    <section className="ft" id="featured" aria-label="Featured articles">
      {PICKS.map(([slug, map, cover], i) => {
        const a = article(slug);
        return (
          <a key={slug} className={`ft-${i}`} href={postUrl(slug)}>
            <div className="ft-pic" data-dots={map} data-cover={cover ? '' : undefined} data-fg={i === 1 ? '#0a14ff' : undefined} />
            <div className="ft-text">
              <p>
                {TOPICS[a.topic]}, {a.minutes} min read
              </p>
              <h2 data-plain="">{keep(a.title)}</h2>
              <Arrow />
            </div>
          </a>
        );
      })}
    </section>
  );
}
