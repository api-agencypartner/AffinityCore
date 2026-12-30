import SiteMotion from '@/components/SiteMotion';
import JsonLd from '@/components/JsonLd';
import Print from './Print';
import { crumbs } from '@/lib/site';
import './legal.css';

const id = (t) => t.toLowerCase().replace(/[^a-z]+/g, '-');
const linked = (text) => text.split(/(support@affinitycore\.co)/).map((p, i) => (i % 2 ? <a key={i} href={`mailto:${p}`}>{p}</a> : p));

export default function Legal({ doc, name, path }) {
  return (
    <main id="content" className="lg">
      <section className="lg-head" id="top">
        <h1>{doc.title}</h1>
        <div>
          <p className="lead">{doc.lead}</p>
          <p>AffinityCore Consulting LLC</p>
          <Print />
        </div>
        <div className="lg-draft" role="note">
          <h2 data-plain="">Draft for legal review</h2>
          <p>This version is not in effect yet. A lawyer has to approve it and set the date. Open points:</p>
          <ul>
            {doc.open.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      </section>
      <div className="lg-body">
        <nav className="lg-toc" aria-label="Contents">
          <ol>
            {doc.clauses.map(([t]) => (
              <li key={t}>
                <a href={`#${id(t)}`}>{t}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {doc.table && (
            <div className="lg-table" tabIndex={0} role="region" aria-label={doc.table.caption}>
              <table>
                <caption>{doc.table.caption}</caption>
                <thead>
                  <tr>{doc.table.head.map((h) => <th scope="col" key={h}>{h}</th>)}</tr>
                </thead>
                <tbody>
                  {doc.table.rows.map((r) => (
                    <tr key={r[0]}>{r.map((c, i) => (i ? <td key={i} data-label={doc.table.head[i]}>{c}</td> : <th scope="row" key={i}>{c}</th>))}</tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          <div className="lg-key" aria-hidden="true">
            <span>The clause, which is binding</span>
            <span>In short, for orientation only</span>
          </div>
          {doc.clauses.map(([title, short, parts], i) => (
            <section key={title} id={id(title)}>
              <h2 data-plain="">
                <span>{i + 1}</span> {title}
              </h2>
              <p className="lg-short">
                <span className="hide">In short: </span>
                {short}
              </p>
              <div>
                {parts.map((p, k) =>
                  Array.isArray(p) ? (
                    <ul key={k}>
                      {p.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={k}>{linked(p)}</p>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
      <JsonLd data={crumbs([name, path])} />
      <SiteMotion page="none" />
    </main>
  );
}
