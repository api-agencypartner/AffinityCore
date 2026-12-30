import { CONTACT, asset } from '@/lib/site';
import Arrow from '@/components/Arrow';

export default function Protect() {
  return (
    <section className="bp" id="security">
      <h2>How we protect your data.</h2>
      <div className="bp-item">
        <img src={asset('/img/hipaa.png')} alt="HIPAA compliant" width="132" height="132" loading="lazy" />
        <h3>HIPAA compliance</h3>
        <p>
          Our HIPAA program is verified by Accountable, an outside company. The current status is public, so you can check
          it before you talk to us.
        </p>
        <a className="tl" href={CONTACT.trust}>
          See our live HIPAA trust page
          <Arrow />
        </a>
      </div>
      <div className="bp-item">
        <img src={asset('/img/cdmp.png')} alt="Certified Data Management Professional" width="132" height="132" loading="lazy" />
        <h3>Certified data management</h3>
        <p>
          CDMP stands for Certified Data Management Professional, a certification by DAMA International. It covers data
          quality, governance, architecture and security.
        </p>
      </div>
      <ul>
        <li>
          <h3>Access</h3>
          <p>Each person sees only what the task needs. Access ends when the task ends.</p>
        </li>
        <li>
          <h3>Encryption</h3>
          <p>Protected health information is encrypted when it is stored and when it is sent.</p>
        </li>
        <li>
          <h3>Your systems</h3>
          <p>We prefer to work inside your environment, so that data does not have to leave it.</p>
        </li>
      </ul>
    </section>
  );
}
