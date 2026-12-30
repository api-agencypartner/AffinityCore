import { CONTACT, crumbs, meta, url } from '@/lib/site';
import SiteMotion from '@/components/SiteMotion';
import JsonLd from '@/components/JsonLd';
import Arrow from '@/components/Arrow';
import Brief from '@/components/contact/Brief';
import Copy from '@/components/contact/Copy';
import './contact.css';

export const metadata = meta({
  title: 'Contact AffinityCore | Talk to a Healthcare Data Expert',
  description: 'Contact AffinityCore in Plano, Texas about healthcare data management, analytics or data operations. Call 214-609-4505 or send a short message.',
  path: '/contact-us/',
});

const NEXT = [
  ['We read your message', 'Someone from the data team reads it and checks which service fits.'],
  ['We talk', 'A first call to understand your systems, the size of the work and your deadline. Bring your questions.'],
  ['You get a plan', 'A short written proposal with scope, team, dates and price. Then you decide.'],
];
const ASK = [
  ['What does a project cost?', 'It depends on the number of records, systems and people. After the first call you receive a price for a defined scope, so you know the cost before the work starts.'],
  ['Is our data safe during the first talks?', 'Yes, because we do not need any. Please describe the problem without patient details. If we look at real data later, the agreements for it are signed first.'],
  ['How quickly can you start?', 'That depends on access to your systems. On past projects, training took between five days and two weeks once access was ready.'],
  ['Do we need to prepare anything?', 'No. It helps to know roughly how many records you have, which systems hold them and what should be different at the end.'],
];

export default function Contact() {
  return (
    <main id="content">
      <Brief />
      <section className="cn" id="next">
        <div>
          <h2>What happens next.</h2>
          <div className="cn-pic" data-dots="desk_set" data-fg="#0a14ff" role="img" aria-label="A steel tray with one card and a desk telephone" />
        </div>
        <ol>
          {NEXT.map(([title, text], i) => (
            <li key={title}>
              <b className="scan" aria-hidden="true">
                {i + 1}
              </b>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
      <section className="cd" id="direct">
        <h2>Contact us directly.</h2>
        <dl>
          <div>
            <dt>Phone</dt>
            <dd>
              <a href={`tel:+1${CONTACT.phone.replaceAll('-', '')}`}>{CONTACT.phone}</a>
              <Copy text={CONTACT.phone} what="phone number" />
            </dd>
          </div>
          <div>
            <dt>Email</dt>
            <dd>
              <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
              <Copy text={CONTACT.email} what="email address" />
            </dd>
          </div>
          <div>
            <dt>Office</dt>
            <dd>
              <span>
                {CONTACT.address[0]}
                <br />
                {CONTACT.address[1]}
              </span>
              <Copy text={CONTACT.address.join(', ')} what="address" />
            </dd>
          </div>
          <div>
            <dt>Medical billing</dt>
            <dd>
              <a href={url('billing')}>
                AffinityCore Billers <Arrow />
              </a>
            </dd>
          </div>
        </dl>
      </section>
      <section className="ck" id="before">
        <h2>Before you write.</h2>
        <div>
          {ASK.map(([q, a]) => (
            <div key={q}>
              <h3>{q}</h3>
              <p>{a}</p>
            </div>
          ))}
        </div>
      </section>
      <JsonLd data={crumbs(['Contact', '/contact-us/'])} />
      <SiteMotion page="none" />
    </main>
  );
}
