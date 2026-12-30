'use client';
import { useEffect, useState } from 'react';
import { CONTACT, caseUrl, url } from '@/lib/site';
import Arrow from '@/components/Arrow';

const MATCH = {
  'Data management': ['data-optimization-for-system-migration', '500,000 entries moved with zero critical errors'],
  'Data analytics and visualization': ['compliance-transparency-with-advanced-analytics', 'From 30 hours a week to under 3 a month'],
  'Data operations': ['optimizing-healthcare-inventory-distribution', 'Six months of work finished in three'],
};

export default function Thanks() {
  const [brief, setBrief] = useState({});
  useEffect(() => {
    try {
      setBrief(JSON.parse(sessionStorage.getItem('brief')) || {});
    } catch {}
  }, []);
  const [slug, title] = MATCH[brief.service] || MATCH['Data management'];
  const rows = [
    ['Name', brief.name],
    ['Organization', brief.company],
    ['Service', brief.service],
    ['Systems', brief.systems],
    ['Problem', brief.problem],
    ['Reply to', brief.email],
  ].filter(([, v]) => v);

  return (
    <section className="ty">
      <div>
        <h1>Thank you.</h1>
        {brief.preview ? (
          <p className="ty-preview">Preview: this form is not connected yet, so nothing was sent.</p>
        ) : (
          <p className="lead">We received your message and will answer by email.</p>
        )}
        <p>
          Is it urgent? Call <a href={`tel:+1${CONTACT.phone.replaceAll('-', '')}`}>{CONTACT.phone}</a>.
        </p>
        <a className="ty-case" href={caseUrl(slug)}>
          <span>While you wait, read a similar project</span>
          <strong>{title}</strong>
          <Arrow />
        </a>
      </div>
      <div className="ty-brief">
        <h2 data-plain="">Your message</h2>
        {rows.length ? (
          <dl>
            {rows.map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        ) : (
          <p>
            There is no message in this browser. <a href={url('contact')}>Write to us</a>
          </p>
        )}
      </div>
    </section>
  );
}
