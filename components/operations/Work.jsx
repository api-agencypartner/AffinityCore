'use client';
import { useEffect, useRef, useState } from 'react';

const WORK = [
  ['Product data', 'trays', 'Steel shelves with closed trays, one pulled forward', 'New items, retired items, descriptions, codes and approvals. We keep product records complete and identical in every system, so orders, invoices and labels agree. This is the work where small errors cost the most, so every batch is checked by a second person.'],
  ['Data entry from files and forms', 'binder', 'A thick stack of paper held by a steel clip', 'Supplier sheets, scanned forms, email attachments and old spreadsheets. We read them, enter them in your system and mark anything unclear for a decision. Regular files get a template, so the next one takes less time.'],
  ['Quality checks', 'caliper', 'A caliper measuring one steel cube', 'Daily and weekly checks for duplicates, missing fields, wrong formats and expired dates. You receive a short list of what was fixed and what needs your answer. In one project the team cleaned 98% of critical master data.'],
  ['Clinical and supply records', 'cabinet', 'A cabinet with medical supplies behind glass doors', 'Certificates, item attributes, lot details and storage rules for medical supplies. We handle them under HIPAA requirements where patient data is involved, and follow your own procedures for everything else.'],
  ['Stock and distribution requests', 'drawers', 'A cabinet of drawers, full at the top and almost empty at the bottom', 'Stock that is ready but blocked by missing data helps nobody. We complete the records, start the distribution requests and follow them through approval. One client released its waiting stock in half the planned time.'],
  ['System updates and moves', 'racks', 'Records moving from a worn server cabinet to a new one', 'When you change software, someone has to prepare, compare and correct thousands of records. Our team does it beside your daily work, so your own people can learn the new system.'],
];

export default function Work() {
  const [at, setAt] = useState(0);
  const picture = useRef(null);
  const maps = useRef(null);

  useEffect(() => {
    let gone;
    import('@/lib/motion/core').then(async ({ Dots, loadMap }) => {
      const first = await new Dots(picture.current).init();
      if (gone) return;
      first.watch();
      maps.current = { dots: first, loadMap };
    });
    return () => (gone = true);
  }, []);

  const pick = async (i) => {
    setAt(i);
    const m = maps.current;
    if (!m) return;
    m.want = i;
    const map = await m.loadMap(WORK[i][1]);
    if (m.want === i) m.dots.swap(map, 0);
  };

  return (
    <section className="ow" id="services">
      <div className="ow-list">
        <h2>Managed data services.</h2>
        {WORK.map(([title, , , text], i) => (
          <article key={title} className={i === at ? 'on' : ''}>
            <h3>
              <button type="button" aria-expanded={i === at} aria-controls={`work-${i}`} onClick={() => pick(i)}>
                {title}
                <i aria-hidden="true" />
              </button>
            </h3>
            <div id={`work-${i}`}>
              <p>{text}</p>
            </div>
          </article>
        ))}
      </div>
      <div className="ow-pic">
        <div ref={picture} data-own="" data-dots={WORK[0][1]} role="img" aria-label={WORK[at][2]} />
      </div>
    </section>
  );
}
