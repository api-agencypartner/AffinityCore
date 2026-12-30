import { url } from '@/lib/site';
import Arrow from '@/components/Arrow';

const DOORS = [
  ['management', 'Manage', 'Data management', 'Clean, connect, protect and move your data. You get one accurate record for every customer, product and supplier.', 'tray', 'A steel sorting tray filled with equal cubes'],
  ['analytics', 'Analyze', 'Data analytics and visualization', 'Dashboards, reports and forecasts in Power BI, Tableau and Looker, built around the decisions you make.', 'bars', 'Steel columns that rise like a bar chart'],
  ['operations', 'Operate', 'Data operations', 'A trained team for backlogs, change requests, product data and daily checks, working in your own systems.', 'conveyor', 'A conveyor moving cubes through an inspection gate'],
];

export default function Doors() {
  return (
    <section className="sd" id="top">
      <h1>Healthcare data services.</h1>
      <div className="sd-row">
        {DOORS.map(([key, verb, name, text, map, alt]) => (
          <a key={key} href={url(key)}>
            <div className="sd-pic" data-dots={map} role="img" aria-label={alt} />
            <div className="sd-text">
              <h2 data-plain="">{verb}</h2>
              <p>
                <b>{name}</b>
                {text}
              </p>
              <Arrow />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
