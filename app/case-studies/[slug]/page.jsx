import { CASES, bySlug } from '@/lib/cases';
import { LIVE, caseUrl, crumbs, meta, url } from '@/lib/site';
import { keep } from '@/lib/text';
import SiteMotion from '@/components/SiteMotion';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import Arrow from '@/components/Arrow';
import Faq from '@/components/Faq';
import { CASE_FAQ } from '@/lib/caseFaq';
import '../../service.css';
import '../case.css';

export const dynamicParams = false;
export const generateStaticParams = () => CASES.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }) {
  const c = bySlug[(await params).slug];
  return meta({ title: c.seo, description: c.description, path: `/case-studies/${c.slug}/` });
}

const SERVICES = { management: 'Data management', analytics: 'Data analytics and visualization', operations: 'Data operations' };
const TONE = { management: 'blue', analytics: 'ink', operations: 'mist' };

export default async function Case({ params }) {
  const c = bySlug[(await params).slug];
  const next = bySlug[c.next];
  const path = `/case-studies/${c.slug}/`;
  const facts = [
    ['Client', c.client],
    ['Service', <a key="s" href={url(c.service)}>{SERVICES[c.service]}</a>],
    ['Systems and tools', c.tools],
    ['Time', c.time],
  ];
  return (
    <main id="content" className="cs">
      <section className={`cs-hero ${TONE[c.service]}`} id="top">
        <div className="cs-title">
          <a className="cs-back" href={url('cases')}>
            Case studies
          </a>
          <h1>{keep(c.title)}</h1>
          <p className="lead">{c.lead}</p>
        </div>
        <div className="cs-pic" data-dots={c.map} data-fg={TONE[c.service] === 'mist' ? '#0a14ff' : undefined} role="img" aria-label={c.alt} />
        <dl className="cs-facts">
          {facts.map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="cs-problem" id="problem">
        <h2>The problem.</h2>
        <div>
          {c.problem.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </section>

      <section className="cs-work" id="work">
        <figure className="cs-fig" data-scene={c.scene}>
          <div className="cs-draw" role="img" aria-label={`Before: ${c.states[0]}. After: ${c.states[1]}.`}>
            <canvas />
          </div>
          <figcaption>
            <ul className="cs-state">
              <li>
                <b>Before</b> {c.states[0]}
              </li>
              <li>
                <b>After</b> {c.states[1]}
              </li>
            </ul>
            <small>The drawing is simplified. The numbers in the text are from the project.</small>
          </figcaption>
        </figure>
        <div className="cs-steps">
          <h2>What we did.</h2>
          <ol>
            {c.steps.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cs-results" id="results">
        <div className="cs-big">
          <h2>The results.</h2>
          <p className="scan" style={{ '--c': c.big.length }}>{c.big}</p>
          <p className="lead">{c.line}</p>
        </div>
        <table>
          <thead>
            <tr>
              <th scope="col">Measure</th>
              <th scope="col">Before</th>
              <th scope="col">After</th>
            </tr>
          </thead>
          <tbody>
            {c.results.map(([m, b, a]) => (
              <tr key={m}>
                <th scope="row">{m}</th>
                <td data-label="Before">{b}</td>
                <td data-label="After">{a}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="cs-safe">
          <h3>How the work was kept safe</h3>
          <p>{c.safe}</p>
        </div>
      </section>

      <Faq title="If you have the same problem." items={CASE_FAQ[c.slug]} />

      <a className={`cs-next ${TONE[next.service]}`} href={caseUrl(next.slug)}>
        <span>
          <span>Next case study</span>
          <strong>{keep(next.title)}</strong>
          <Arrow />
        </span>
        <span className="cs-next-pic" data-dots={next.map} data-fg={TONE[next.service] === 'mist' ? '#0a14ff' : undefined} />
      </a>

      <ContactForm service={SERVICES[c.service]} lead="Do you have a similar project? Describe what you have today and what you need at the end. Or write to" />
      <JsonLd
        data={[
          crumbs(['Case studies', '/case-studies/'], [c.name, path]),
          {
            '@context': 'https://schema.org',
            '@type': 'Article',
            headline: c.title,
            description: c.description,
            url: LIVE + path,
            author: { '@type': 'Organization', name: 'AffinityCore Consulting LLC', url: LIVE },
            publisher: { '@type': 'Organization', name: 'AffinityCore Consulting LLC', url: LIVE },
          },
        ]}
      />
      <SiteMotion page="case" />
    </main>
  );
}
