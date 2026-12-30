import { CONTACT, crumbs, meta } from '@/lib/site';
import SiteMotion from '@/components/SiteMotion';
import JsonLd from '@/components/JsonLd';
import '@/components/legal/legal.css';

export const metadata = meta({ title: 'Accessibility Statement | AffinityCore', description: 'How the AffinityCore website supports keyboard, screen reader and reduced motion users, what still has limits and how to report a problem.', path: '/accessibility/' });

const PARTS = [
  ['Our goal', 'WCAG 2.2, level AA.', ['We want everybody to be able to use this website. Our goal is to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at level AA.']],
  ['What we did', 'Keyboard, contrast, text descriptions, no forced motion.', [['Every page works with the keyboard, and the current position is always visible.', 'Text and controls have enough contrast, and color is never the only signal.', 'Pictures and charts have text descriptions. Important charts also have a table or the numbers in text.', 'Sliders have plus and minus buttons, so nothing has to be dragged.', 'Pages work at 400% zoom without scrolling sideways.', 'Forms name each error in words.']]],
  ['Motion', 'You can switch all animation off.', ['If your device is set to reduce motion, the website shows still versions. You can also use “Pause animations” at the bottom of every page. The website remembers your choice.']],
  ['How we test', 'Automatic scans and manual keyboard checks.', ['We scan every page with the axe rules for WCAG 2.2 AA and check it with the keyboard on ten screen sizes. Tests with screen readers on real devices are planned before launch.']],
  ['Known limits', 'Other websites are outside our control.', ['Some links lead to websites that we do not operate, and some older articles are still on our previous website. They may not meet the same standard.']],
];

export default function Page() {
  return (
    <main id="content" className="lg">
      <section className="lg-head" id="top">
        <h1>Accessibility statement.</h1>
        <div>
          <p className="lead">If something on this website does not work for you, tell us and we will help you get the information another way.</p>
          <p>
            <a href={`mailto:${CONTACT.email}?subject=Accessibility`} style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>
              {CONTACT.email}
            </a>{' '}
            or{' '}
            <a href={`tel:+1${CONTACT.phone.replaceAll('-', '')}`} style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>
              {CONTACT.phone}
            </a>
          </p>
        </div>
      </section>
      <div className="lg-body" style={{ gridTemplateColumns: '1fr' }}>
        <div>
          {PARTS.map(([title, short, parts]) => (
            <section key={title}>
              <h2 data-plain="">{title}</h2>
              <p className="lg-short">{short}</p>
              <div>
                {parts.map((p, k) =>
                  Array.isArray(p) ? (
                    <ul key={k}>
                      {p.map((x) => (
                        <li key={x}>{x}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={k}>{p}</p>
                  ),
                )}
              </div>
            </section>
          ))}
        </div>
      </div>
      <JsonLd data={crumbs(['Accessibility', '/accessibility/'])} />
      <SiteMotion page="none" />
    </main>
  );
}
