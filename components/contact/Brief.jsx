'use client';
import { useEffect, useRef, useState } from 'react';
import { CONTACT } from '@/lib/site';
import { check, send } from '@/lib/send';
import Arrow from '@/components/Arrow';

const SERVICES = [
  ['Manage', 'Data management', 'clean, connect or move data'],
  ['Analyze', 'Data analytics and visualization', 'build dashboards, reports or forecasts'],
  ['Operate', 'Data operations', 'take over daily data work or a backlog'],
  ['Not sure', 'Not sure yet', 'find out which service fits'],
];
const SYSTEMS = ['Salesforce', 'Oracle', 'IQVIA', 'Power BI', 'Tableau', 'Snowflake', 'Excel files', 'Other'];

/* The form on the left writes the brief on the right */
export default function Brief() {
  const [service, setService] = useState(3);
  const [systems, setSystems] = useState([]);
  const [text, setText] = useState({ name: '', company: '', email: '', problem: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const [today, setToday] = useState('');
  const form = useRef(null);

  useEffect(() => {
    setToday(new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }));
    const asked = new URLSearchParams(location.search).get('service');
    const i = SERVICES.findIndex(([short]) => short.toLowerCase() === asked);
    if (i >= 0) setService(i);
  }, []);

  const field = (id) => ({
    id,
    name: id,
    value: text[id],
    onChange: (e) => {
      setText({ ...text, [id]: e.target.value });
      if (errors[id]) setErrors({ ...errors, [id]: '' });
    },
    'aria-invalid': !!errors[id],
    'aria-describedby': `e-${id}`,
  });
  const error = (id) => (
    <span className="er" id={`e-${id}`}>
      {errors[id]}
    </span>
  );
  const submit = (e) => {
    e.preventDefault();
    const { errors: found, first } = check(form.current);
    setErrors(found);
    if (first) return first.focus();
    setStatus('Sending');
    send({ service: SERVICES[service][1], systems: systems.join(', '), ...text }).catch(() =>
      setStatus(`The message could not be sent. Please write to ${CONTACT.email}.`),
    );
  };
  const blank = (words) => <span className="bf-blank">{words}</span>;

  return (
    <section className="bf" id="top">
      <div className="bf-form">
        <h1>Talk to a healthcare data expert.</h1>
        <p className="bf-direct">
          Or call <a href={`tel:+1${CONTACT.phone.replaceAll('-', '')}`}>{CONTACT.phone}</a>, or write to{' '}
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
        <form ref={form} onSubmit={submit} noValidate>
          <fieldset>
            <legend>What do you need?</legend>
            <div className="bf-pick">
              {SERVICES.map(([short, long], i) => (
                <label key={short}>
                  <input type="radio" name="service" checked={service === i} onChange={() => setService(i)} />
                  <span>{short}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <fieldset>
            <legend>Which systems do you use? (optional)</legend>
            <div className="bf-pick small">
              {SYSTEMS.map((s) => (
                <label key={s}>
                  <input type="checkbox" checked={systems.includes(s)} onChange={(e) => setSystems(e.target.checked ? [...systems, s] : systems.filter((x) => x !== s))} />
                  <span>{s}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label htmlFor="problem">What is the problem?</label>
          <textarea {...field('problem')} rows="2" required />
          {error('problem')}
          <div className="bf-two">
            <div>
              <label htmlFor="name">Name</label>
              <input {...field('name')} autoComplete="name" required />
              {error('name')}
            </div>
            <div>
              <label htmlFor="company">Organization (optional)</label>
              <input {...field('company')} autoComplete="organization" />
              {error('company')}
            </div>
          </div>
          <label htmlFor="email">Work email</label>
          <input {...field('email')} type="email" autoComplete="email" required />
          {error('email')}
          <p className="bf-note">Please do not include patient information.</p>
          <button className="btn">
            Send the brief
            <Arrow />
          </button>
          <p role="status">{status}</p>
        </form>
      </div>
      <div className="bf-side">
        <div className="bf-paper" aria-label="Preview of the brief we will receive" role="region">
          <p className="bf-top">
            <b>Project brief</b>
            <span>{today}</span>
          </p>
          <p className="bf-say">
            {text.name.trim() || blank('Your name')}
            {text.company.trim() ? ` from ${text.company.trim()}` : ''} would like to {SERVICES[service][2]}.
          </p>
          <dl>
            <div>
              <dt>Service</dt>
              <dd>{SERVICES[service][1]}</dd>
            </div>
            <div>
              <dt>Systems</dt>
              <dd>{systems.length ? systems.join(', ') : blank('Not selected')}</dd>
            </div>
            <div>
              <dt>Problem</dt>
              <dd className="bf-problem">{text.problem.trim() || blank('Describe it in two or three sentences')}</dd>
            </div>
            <div>
              <dt>Reply to</dt>
              <dd>{text.email.trim() || blank('Your work email')}</dd>
            </div>
          </dl>
          <button type="button" onClick={() => print()}>
            Print this brief
          </button>
        </div>
      </div>
    </section>
  );
}
