import { url } from '@/lib/site';
import Arrow from '@/components/Arrow';

export default function Together() {
  return (
    <section className="sg" id="together">
      <h2>Three services, one team.</h2>
      <div>
        <p>
          The services build on each other. Management gives you data you can trust. Analytics turns that data into answers.
          Operations keeps both working every day. You can start with any of them and stop there, or add the next one when
          you need it.
        </p>
        <p>
          One contact person stays with you across all three. What we learn while cleaning your records goes straight into
          the dashboards, and errors found in daily work are fixed at the source.
        </p>
        <p>
          We work for hospitals, clinics and medical groups, treatment centers and MedTech companies, inside the software
          they already use. Data is handled under HIPAA requirements.
        </p>
        <h3>Looking for medical billing?</h3>
        <p>Billing and coding have their own team and their own site.</p>
        <a className="tl" href={url('billing')}>
          Visit AffinityCore Billers
          <Arrow />
        </a>
      </div>
    </section>
  );
}
