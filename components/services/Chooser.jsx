import { url } from '@/lib/site';
import Arrow from '@/components/Arrow';

const NEEDS = [
  ['The same customer appears three times', 'management', 'Data management'],
  ['Our reports take days to prepare', 'analytics', 'Analytics'],
  ['Requests pile up faster than we can process them', 'operations', 'Data operations'],
  ['We are moving to a new system', 'management', 'Data management'],
  ['Two departments show two different numbers', 'analytics', 'Analytics'],
  ['We run out of stock without warning', 'analytics', 'Analytics'],
  ['Our product records are outdated', 'operations', 'Data operations'],
  ['Nobody knows who owns the data', 'management', 'Data management'],
];

export default function Chooser() {
  return (
    <section className="sc" id="choose">
      <div className="sc-head">
        <h2>Which service do you need?</h2>
        <p className="lead">Start with the problem. If two of these sound familiar, that is normal. Most projects use more than one service.</p>
      </div>
      <ul>
        {NEEDS.map(([need, key, name]) => (
          <li key={need}>
            <a href={url(key)}>
              <span>{need}</span>
              <b>{name}</b>
              <Arrow />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
