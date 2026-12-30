/* Records travel from the old system to the new one. Pink ones drop out at the second checkpoint. */
function stream() {
  let seed = 11;
  const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const W = 2250, H = 300, C = 15, rows = 9, mid = H / 2 - 20;
  let good = '', bad = '';
  const box = (x, y, s) => `M${(x - s / 2).toFixed(1)} ${(y - s / 2).toFixed(1)}h${s.toFixed(1)}v${s.toFixed(1)}h${(-s).toFixed(1)}z`;
  for (let c = 0; c * C < W; c++) {
    const x = c * C + C / 2, p = x / W;
    const order = Math.min(1, Math.max(0, (p - 0.16) / 0.36)); // loose to tidy
    const ease = order * order * (3 - 2 * order);
    const dense = p < 0.42 ? 0.52 : 0.3 + Math.max(0, (p - 0.74) / 0.12) * 0.75;
    for (let k = 0; k < rows; k++) {
      if (r() > dense) continue;
      const messy = 1 - ease;
      const y = mid + (k - (rows - 1) / 2) * C + (r() - 0.5) * 190 * messy;
      const s = 11 + (r() - 0.45) * 13 * messy;
      if (r() < 0.24 && p < 0.42) {
        const fall = Math.max(0, (p - 0.2) / 0.16);
        const yy = y + fall * fall * 210;
        if (yy < H + 8) bad += box(x + (r() - 0.5) * 12, yy, s);
      } else good += box(x + (r() - 0.5) * 14 * messy, y, s);
    }
  }
  return { W, H, good, bad };
}
const S = stream();

const POINTS = [
  ['Map', 'We list every table and field in the old system, decide what moves and name the person who signs it off.'],
  ['Clean', 'Duplicates, expired entries and empty fields are fixed before the move, so old problems never arrive in the new system.'],
  ['Test', 'We run the full move on a copy and compare counts and totals. Your team checks real records of its own choice.'],
  ['Switch', 'The final move runs in an agreed window. The old system stays available until the new one passes every check.'],
  ['Back up', 'We compare both systems again after the switch, then set up encrypted backups and test that they can be restored.'],
];

export default function Migration() {
  return (
    <section className="mm" id="migration">
      <div className="mm-pin">
        <div className="mm-head">
          <h2>Data migration and backup.</h2>
          <p className="lead">
            A new system is only as good as the data you load into it. We move it in five checked steps, and nothing is
            deleted from the old system until you approve the result.
          </p>
        </div>
        <div className="mm-track">
          <svg
            className="mm-stream"
            viewBox={`0 0 ${S.W} ${S.H}`}
            role="img"
            aria-label="Loose records of different sizes leave the old system. Duplicates drop out, and the rest arrive in the new system as an even grid."
          >
            <path d={S.good} fill="#0a14ff" />
            <path d={S.bad} fill="#e81ebe" />
          </svg>
          <ol>
            {POINTS.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
