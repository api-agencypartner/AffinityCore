'use client';
import { useRef, useState } from 'react';
import { CONTACT } from '@/lib/site';
import Arrow from './Arrow';

const SERVICES = ['Data management', 'Data analytics and visualization', 'Data operations', 'Not sure yet'];

/* The closing form on every page. `service` adds a service choice, already set for that page. */
export default function ContactForm({
  service,
  lead = 'Tell us which service you need: data management, analytics, dashboards or managed data services. Or write to',
}) {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('');
  const form = useRef(null);

  const submit = (e) => {
    e.preventDefault();
    const found = {};
    let first = null;
    for (const field of form.current.querySelectorAll('input,textarea')) {
      if (field.checkValidity()) continue;
      found[field.id] = field.type === 'email' && field.value ? 'Check the email address' : 'Please fill this in';
      first ??= field;
    }
    setErrors(found);
    if (first) {
      setStatus('');
      first.focus();
      return;
    }
    // TODO before launch: send the message, then go to the thank-you page
    setStatus('Preview only: nothing was sent. The live site will confirm here.');
  };
  const state = (id) => ({ id, name: id, required: true, 'aria-invalid': !!errors[id], 'aria-describedby': `e-${id}` });
  const error = (id) => (
    <span className="er" id={`e-${id}`}>
      {errors[id]}
    </span>
  );

  return (
    <section className="tk" id="talk">
      <div className="tkg">
        <div>
          <h2>Talk to a healthcare data expert.</h2>
          <p className="lead">
            {lead}{' '}
            <a className="em" href={`mailto:${CONTACT.email}`}>
              {CONTACT.email}
            </a>
          </p>
          <address>
            {CONTACT.address[0]}
            <br />
            {CONTACT.address[1]}
          </address>
        </div>
        <form id="form" ref={form} onSubmit={submit} noValidate>
          {service && (
            <>
              <label htmlFor="sv">Service</label>
              <select id="sv" name="sv" defaultValue={service}>
                {SERVICES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
              <span className="er" />
            </>
          )}
          <label htmlFor="nm">Name</label>
          <input {...state('nm')} autoComplete="name" />
          {error('nm')}
          <label htmlFor="em">Work email</label>
          <input {...state('em')} type="email" autoComplete="email" />
          {error('em')}
          <label htmlFor="wh">What do you need help with?</label>
          <textarea {...state('wh')} rows="2" />
          {error('wh')}
          <button className="btn">
            Send
            <Arrow />
          </button>
          <p id="msg" role="status">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
