/* The matching bench: real matching rules on twelve sample rows. */
export const ROWS = [
  { id: 'a1', name: 'City Hospital', address: '100 Main Street', source: 'Salesforce' },
  { id: 'b1', name: 'Main Street Clinic', address: '22 Hill Avenue', source: 'Oracle' },
  { id: 'c1', name: 'Heart Center', address: '8 Park Avenue', source: 'Salesforce' },
  { id: 'a2', name: 'CITY HOSPITAL', address: '', source: 'Oracle' },
  { id: 'd1', name: 'Eye Care Group', address: '41 Lake Road', source: 'IQVIA' },
  { id: 'b2', name: 'Main St. Clinic', address: '', source: 'Salesforce' },
  { id: 'c2', name: 'heart center', address: '', source: 'IQVIA' },
  { id: 'a3', name: 'City Hosp.', address: '', source: 'IQVIA' },
  { id: 'd2', name: 'Eye Care Gruop', address: '', source: 'Oracle' },
  { id: 'c3', name: 'Cardiology Dept.', address: '8 Park Avenue', source: 'Oracle' },
  { id: 'b3', name: 'Main Street Clinc', address: '', source: 'IQVIA' },
  { id: 'd3', name: 'Vision Office', address: '41 Lake Road', source: 'Salesforce' },
];

const SHORT = { hosp: 'hospital', st: 'street', dept: 'department' };

function normalize(name, rules) {
  let s = name;
  if (rules.short)
    s = s.replace(/\b(\w+)\./g, (all, w) => {
      const full = SHORT[w.toLowerCase()];
      if (!full) return all;
      return w[0] === w[0].toUpperCase() ? full[0].toUpperCase() + full.slice(1) : full;
    });
  if (rules.caps) s = s.toLowerCase().replace(/[.,]/g, '');
  return s;
}

/* number of single-letter slips between two names; swapped neighbors count as one */
function distance(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 0; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
  return d[a.length][b.length];
}

/* Returns the rows grouped into customers under the rules that are switched on. */
export function match(rules) {
  const names = ROWS.map((r) => normalize(r.name, rules));
  const parent = ROWS.map((_, i) => i);
  const find = (i) => (parent[i] === i ? i : (parent[i] = find(parent[i])));
  const join = (i, j) => {
    const [a, b] = [find(i), find(j)].sort((x, y) => x - y);
    parent[b] = a;
  };
  for (let i = 0; i < ROWS.length; i++)
    for (let j = i + 1; j < ROWS.length; j++) {
      const same = names[i] === names[j];
      const slip = rules.spelling && distance(names[i], names[j]) === 1;
      const place = rules.address && ROWS[i].address && ROWS[i].address === ROWS[j].address;
      if (same || slip || place) join(i, j);
    }
  const groups = new Map();
  ROWS.forEach((r, i) => {
    const k = find(i);
    if (!groups.has(k)) groups.set(k, []);
    groups.get(k).push(r);
  });
  return [...groups.values()];
}
