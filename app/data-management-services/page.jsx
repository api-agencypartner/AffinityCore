import { LIVE, meta } from '@/lib/site';
import SiteMotion from '@/components/SiteMotion';
import ContactForm from '@/components/ContactForm';
import Faq from '@/components/Faq';
import Hero from '@/components/management/Hero';
import MatchingBench from '@/components/management/MatchingBench';
import Architecture from '@/components/management/Architecture';
import Integration from '@/components/management/Integration';
import Governance from '@/components/management/Governance';
import Migration from '@/components/management/Migration';
import Proof from '@/components/management/Proof';
import DataTypes from '@/components/management/DataTypes';
import Process from '@/components/management/Process';
import './management.css';

const path = '/data-management-services/';
const description =
  'We clean, connect, govern and migrate healthcare data for hospitals, clinics and MedTech companies. See how record matching works and read a real migration result.';

export const metadata = meta({ title: 'Healthcare Data Management Services | AffinityCore', description, path });

const schema = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'Healthcare data management services',
    serviceType: 'Data management',
    description,
    url: LIVE + path,
    provider: { '@type': 'Organization', name: 'AffinityCore Consulting LLC', url: LIVE },
    areaServed: 'US',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${LIVE}/` },
      { '@type': 'ListItem', position: 2, name: 'Data management services', item: LIVE + path },
    ],
  },
];

const QUESTIONS = [
  ['What are healthcare data management services?', 'They cover the work of keeping healthcare data accurate, connected and safe: designing how it is stored, joining systems, removing duplicates, setting rules and ownership, moving it to new platforms and backing it up. Good data management is what makes reports, dashboards and compliance checks reliable.'],
  ['Do we have to replace our current software?', 'No. We work with the systems you already have, such as Salesforce, Oracle, IQVIA and Snowflake. If a tool is holding your data back we will say so and show why, but the choice stays with you.'],
  ['How do you keep patient data safe?', 'We follow HIPAA requirements. Data is encrypted, access is limited to named people and activity is monitored. Where a task does not need patient details, we ask you to leave them out of the export.'],
  ['How long does a project take?', 'It depends on the number of systems and the state of the data. One migration with more than 500,000 entries was planned for four months and finished 30% faster. After we review a sample, you get a schedule with dates.'],
  ['What happens to records you are not sure about?', 'Nothing is merged on a guess. Uncertain matches go to a person who knows the data. The decision and the reason are logged, so you can trace or reverse a change later.'],
  ['Can you repair data that was already moved to a new system?', 'Yes. We compare the new system with the old one or with a backup, list what is missing or wrong and correct it on a copy first. The checks we set up then stop the same errors from coming back.'],
  ['Can you manage our data after the project?', 'Yes. The same people can stay on to run quality checks, answer change requests and connect new sources. You agree the scope and can change it as your needs change.'],
  ['What do you need from us to start?', 'A sample export, a short list of the problems you see and one contact person. That is enough for us to count duplicates, gaps and errors, and to tell you what fixing them involves.'],
];
const ARTICLES = [
  ['cleaning-healthcare-data', 'Cleaning healthcare data'],
  ['healthcare-data-migration-challenges', 'Healthcare data migration challenges'],
  ['healthcare-data-governance-framework-explained', 'Healthcare data governance frameworks explained'],
];

export default function DataManagement() {
  return (
    <main id="content">
      <Hero />
      <MatchingBench />
      <Architecture />
      <Integration />
      <Governance />
      <Migration />
      <Proof />
      <DataTypes />
      <Process />
      <Faq title="Questions about data management." items={QUESTIONS} articles={ARTICLES} />
      <ContactForm
        service="Data management"
        lead="Tell us which systems you use and what is going wrong. Please leave patient details out of the message. Or write to"
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteMotion page="management" />
    </main>
  );
}
