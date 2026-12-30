import { ARTICLES, article } from '@/lib/articles';
import { TOPICS, nice } from '@/lib/posts';
import { LIVE, crumbs, meta, postUrl, url } from '@/lib/site';
import { keep } from '@/lib/text';
import SiteMotion from '@/components/SiteMotion';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import Faq from '@/components/Faq';
import Arrow from '@/components/Arrow';
import Body from '@/components/article/Body';
import '../service.css';
import './article.css';

export const dynamicParams = false;
export const generateStaticParams = () => ARTICLES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const a = article((await params).slug);
  return meta({ title: a.title, description: a.description, path: `/${a.slug}/` });
}

const FORM = { management: 'Data management', analytics: 'Data analytics and visualization', visualization: 'Data analytics and visualization', operations: 'Data operations' };

export default async function Article({ params }) {
  const a = article((await params).slug);
  const path = `/${a.slug}/`;
  return (
    <main id="content" className="ar">
      <section className="ar-head" id="top">
        <div>
          <a className="ar-back" href={url('blog')}>
            Insights
          </a>
          <h1>{keep(a.title)}</h1>
          <p className="ar-meta">
            {TOPICS[a.topic]}
            <span>AffinityCore data team</span>
            <span>
              Updated <time dateTime={a.date}>{nice(a.date)}</time>
            </span>
            <span>{a.minutes} min read</span>
          </p>
        </div>
        <div className="ar-pic" data-dots={a.map} data-cover={a.map.startsWith('t_') ? '' : undefined} />
      </section>
      <section className="ar-short" id="short">
        <h2>Short answer</h2>
        <p>{a.short}</p>
      </section>
      <Body blocks={a.body} />
      <Faq title="Common questions." items={a.faq} />
      <nav className="ar-next" aria-label="Related articles">
        {a.related.map((slug) => {
          const r = article(slug);
          return (
            <a key={slug} href={postUrl(slug)}>
              <span className="ar-next-pic" data-dots={r.map} data-cover={r.map.startsWith('t_') ? '' : undefined} data-fg="#0a14ff" />
              <span>
                <span>Read next</span>
                <strong>{keep(r.title)}</strong>
              </span>
              <Arrow />
            </a>
          );
        })}
      </nav>
      <ContactForm service={FORM[a.topic]} lead="Is this a question in your organization right now? Describe it in two or three sentences. Or write to" />
      <JsonLd
        data={[
          crumbs(['Insights', '/blogs/'], [a.title, path]),
          {
            '@context': 'https://schema.org',
            '@type': 'BlogPosting',
            headline: a.title,
            description: a.description,
            dateModified: a.date,
            url: LIVE + path,
            author: { '@type': 'Organization', name: 'AffinityCore Consulting LLC', url: LIVE },
            publisher: { '@type': 'Organization', name: 'AffinityCore Consulting LLC', url: LIVE },
          },
        ]}
      />
      <SiteMotion page="article" />
    </main>
  );
}
