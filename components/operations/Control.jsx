import { CONTACT } from '@/lib/site';
import Arrow from '@/components/Arrow';

const RULES = [
  ['Your systems, your rules', 'We work inside your software with named accounts. Data stays where it is, and you can remove access at any time.'],
  ['Least access', 'Each person sees only what the task needs. Access is reviewed when somebody joins, leaves or changes role.'],
  ['A record of every change', 'Who changed what, when and why. You can trace a value back months later.'],
  ['A second pair of eyes', 'Samples are checked by another person, and critical fields are always checked twice.'],
  ['HIPAA requirements', 'Encryption, monitoring and training wherever protected health information is involved.'],
  ['One contact person', 'You speak to one lead who knows your project, not to a ticket queue.'],
];

export default function Control() {
  return (
    <section className="ok" id="control">
      <h2>Control and security.</h2>
      <ul>
        {RULES.map(([title, text]) => (
          <li key={title}>
            <h3>{title}</h3>
            <p>{text}</p>
          </li>
        ))}
      </ul>
      <a className="tl" href={CONTACT.trust}>
        See our live HIPAA trust page
        <Arrow />
      </a>
    </section>
  );
}
