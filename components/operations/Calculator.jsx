'use client';
import { useState } from 'react';
import Slider from '@/components/Slider';

const HOURS = 6; // focused hours in a working day

export default function Calculator() {
  const [items, setItems] = useState(5000);
  const [minutes, setMinutes] = useState(6);
  const [people, setPeople] = useState(2);
  const days = (n) => Math.max(1, Math.ceil((items * minutes) / 60 / HOURS / n));
  const now = days(people);
  const more = days(people + 4);
  const say = (d) => (d < 40 ? `${d} working ${d === 1 ? 'day' : 'days'}` : `about ${Math.round(d / 21)} months`);

  return (
    <section className="oc" id="calculator">
      <div className="oc-in">
        <h2>How long is your backlog?</h2>
        <Slider id="c-items" label="Records waiting" unit="records" value={items} min={500} max={20000} step={500} onChange={setItems} />
        <Slider id="c-min" label="Time for one record" unit="minutes" value={minutes} min={1} max={30} onChange={setMinutes} />
        <Slider id="c-people" label="People working on it" unit={people === 1 ? 'person' : 'people'} value={people} min={1} max={12} onChange={setPeople} />
        <p className="oc-note">
          Simple arithmetic with {HOURS} focused hours a day. It is an estimate, not an offer. Checks and approvals add
          time.
        </p>
      </div>
      <div className="oc-out" role="status">
        <p>
          <b className="scan">{now.toLocaleString('en-US')}</b>
          <span>working days with your {people === 1 ? 'one person' : `${people} people`}</span>
        </p>
        <div aria-hidden="true">
          <i style={{ '--v': 1 }} />
          <i style={{ '--v': more / now }} />
        </div>
        <p className="oc-more">
          With a team of four from us beside them: <strong>{say(more)}</strong>.
        </p>
      </div>
    </section>
  );
}
