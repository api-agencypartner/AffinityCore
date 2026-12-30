import { CONTACT, LIVE, crumbs, meta } from '@/lib/site';
import SiteMotion from '@/components/SiteMotion';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import Who from '@/components/about/Who';
import Values from '@/components/about/Values';
import Roles from '@/components/about/Roles';
import Protect from '@/components/about/Protect';
import Faq from '@/components/Faq';
import '../service.css';
import './about.css';

export const metadata = meta({
  title: 'About AffinityCore | Healthcare Data Company in Plano, Texas',
  description: 'AffinityCore is a healthcare data company in Plano, Texas. We manage, analyze and operate data for hospitals, clinics, treatment centers and MedTech companies.',
  path: '/about-us/',
});

const QUESTIONS = [
  ['What does AffinityCore do?', 'We manage, analyze and operate data for healthcare organizations. That includes cleaning and moving records, building dashboards and forecasts, and handling daily data work such as change requests, product data and quality checks.'],
  ['Which organizations do you work with?', 'Hospitals, clinics and medical groups, treatment centers and MedTech companies. Most of our projects involve several connected systems and several departments that depend on the same records.'],
  ['Which systems do you know?', 'Our projects have used Salesforce, Oracle JD Edwards, IQVIA, ePAC, LeanKit and SQMS for daily data work, and Power BI, Tableau, Looker, Snowflake, BigQuery and Redshift for reporting.'],
  ['Do you work with patient data?', 'Only when a project needs it, and then under HIPAA requirements. Many projects use product, supplier, purchasing or public data and do not involve patients at all.'],
  ['Where is the team?', 'Our office is in Plano, Texas, and we work with clients across the United States. For projects that need it, change requests can be processed around the clock.'],
];

export default function About() {
  return (
    <main id="content">
      <section className="bh" id="top">
        <div className="bh-text">
          <h1>A healthcare data company in Plano, Texas.</h1>
          <p className="lead">
            We manage, analyze and operate data for hospitals, clinics, treatment centers and MedTech companies across the
            United States.
          </p>
        </div>
        <div className="bh-map">
          <div data-dots="texas" data-raw="plano" data-fg="#8f9bff" data-raw-fg="#0a14ff" role="img" aria-label="Map of Texas with Plano marked in the north" />
          <p>
            <b>Plano</b>
            {CONTACT.address[0]}
          </p>
        </div>
      </section>
      <Who />
      <Values />
      <Roles />
      <Protect />
      <Faq title="Questions about AffinityCore." items={QUESTIONS} />
      <ContactForm service="Not sure yet" lead="Tell us about your organization and the data you work with. Or write to" />
      <JsonLd
        data={[
          crumbs(['About us', '/about-us/']),
          {
            '@context': 'https://schema.org',
            '@type': 'Organization',
            name: CONTACT.legal,
            url: LIVE,
            logo: `${LIVE}/img/logo.png`,
            email: CONTACT.email,
            telephone: `+1-${CONTACT.phone}`,
            foundingDate: '2023',
            address: { '@type': 'PostalAddress', streetAddress: CONTACT.address[0], addressLocality: 'Plano', addressRegion: 'TX', postalCode: '75024', addressCountry: 'US' },
          },
        ]}
      />
      <SiteMotion page="none" />
    </main>
  );
}
