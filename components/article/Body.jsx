import { bySlug } from '@/lib/cases';
import { caseUrl, url } from '@/lib/site';
import { keep } from '@/lib/text';
import Arrow from '@/components/Arrow';

const NAME = { management: 'Data management', analytics: 'Data analytics and visualization', operations: 'Data operations' };

/* A note sits in the margin beside its sentence. On small screens it follows the sentence. */
function Note({ k, x, href }) {
  return (
    <aside className="ar-note">
      <b>{k}</b>
      {href ? <a href={href}>{x}</a> : x}
    </aside>
  );
}

const BLOCK = {
  p: ([text, note], i) => (
    <div className="ar-row" key={i}>
      <p>{text}</p>
      {note && <Note {...note} />}
    </div>
  ),
  ul: ([items], i) => (
    <ul className="ar-ul" key={i}>
      {items.map((x) => (
        <li key={x}>{x}</li>
      ))}
    </ul>
  ),
  check: ([title, items], i) => (
    <div className="ar-check" key={i}>
      <h3>{title}</h3>
      <ol>
        {items.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ol>
    </div>
  ),
  table: ([caption, head, rows], i) => (
    <div className="ar-table" key={i} tabIndex={0} role="region" aria-label={caption}>
      <table>
        <caption>{caption}</caption>
        <thead>
          <tr>{head.map((h, k) => (h ? <th scope="col" key={k}>{h}</th> : <td key={k} />))}</tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[0]}>{r.map((c, k) => (k ? <td key={k} data-label={head[k]}>{c}</td> : <th scope="row" key={k}>{c}</th>))}</tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
  bars: ([title, rows, foot], i) => {
    const max = Math.max(...rows.map((r) => r[1]));
    return (
      <figure className="ar-bars" key={i}>
        <h3>{title}</h3>
        <dl>
          {rows.map(([label, v, text]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <i style={{ '--v': v / max }} />
                {text}
              </dd>
            </div>
          ))}
        </dl>
        <figcaption>{foot}</figcaption>
      </figure>
    );
  },
  service: ([key, slug, text], i) => (
    <div className="ar-service" key={i}>
      <p>{text}</p>
      <div>
        <a className="tl" href={url(key)}>
          {NAME[key]} services
          <Arrow />
        </a>
        <a className="tl" href={caseUrl(slug)}>
          Case study: {bySlug[slug].name.toLowerCase()}
          <Arrow />
        </a>
      </div>
    </div>
  ),
};

export default function Body({ blocks }) {
  const parts = [];
  for (const [type, ...rest] of blocks) {
    if (type === 'h') parts.push({ title: rest[0], id: rest[1], blocks: [] });
    else parts[parts.length - 1].blocks.push([type, rest]);
  }
  return (
    <div className="ar-body">
      <nav className="ar-toc" aria-label="In this article">
        <details open>
          <summary>In this article</summary>
          <ol>
            {parts.map((p) => (
              <li key={p.id}>
                <a href={`#${p.id}`}>{p.title}</a>
              </li>
            ))}
          </ol>
        </details>
      </nav>
      <article>
        {parts.map((p) => (
          <section key={p.id} id={p.id}>
            <h2 data-plain="">{keep(p.title)}</h2>
            {p.blocks.map(([type, args], i) => BLOCK[type](args, i))}
          </section>
        ))}
      </article>
    </div>
  );
}
