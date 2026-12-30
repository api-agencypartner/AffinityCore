import { meta, serviceSchema } from '@/lib/site';
import SiteMotion from '@/components/SiteMotion';
import ContactForm from '@/components/ContactForm';
import Faq from '@/components/Faq';
import Process from '@/components/Process';
import Hero from '@/components/analytics/Hero';
import Questions from '@/components/analytics/Questions';
import Dashboards from '@/components/analytics/Dashboards';
import Consulting from '@/components/analytics/Consulting';
import Forecast from '@/components/analytics/Forecast';
import Clinical from '@/components/analytics/Clinical';
import Tools from '@/components/analytics/Tools';
import Proof from '@/components/analytics/Proof';
import '../service.css';
import './analytics.css';

const path = '/data-analytics-visualization/';
const description =
  'Healthcare data analytics, dashboards and forecasting in Power BI, Tableau and Looker. See how 16 million payment records became four clear answers.';

export const metadata = meta({ title: 'Healthcare Data Analytics and Visualization Services | AffinityCore', description, path });

const STEPS = [
  ['Define', 'Agree the decisions, the measures and who will use them', 'One hour with the people who decide', 'A one-page list of measures with definitions'],
  ['Connect', 'Read the sources, check quality and build the data model', 'Read access or sample exports', 'One checked data set for every report'],
  ['Design', 'Build a first version with your real data', 'Honest comments from two or three users', 'A working dashboard you can try, not a drawing'],
  ['Launch', 'Set access rights, schedule updates and train your team', 'A list of users and their roles', 'Live dashboards, documentation and support'],
];
const QUESTIONS = [
  ['What are healthcare data analytics services?', 'They turn the data your organization already collects into answers: reports, dashboards, forecasts and alerts. That covers operations, spending, stock, compliance and clinical results. The aim is simple: the right person sees the right number in time to act on it.'],
  ['What is the difference between analytics and visualization?', 'Analytics finds the answer. Visualization makes it easy to see. A strong analysis in a confusing chart is ignored, and a beautiful chart on weak data is misleading, so we do both together.'],
  ['Which tool should we choose, Power BI, Tableau or Looker?', 'Usually the one your organization already pays for. Power BI fits Microsoft environments, Tableau is strong in exploration and Looker helps when many teams share definitions. We work in all three and can tell you if a change is worth the cost.'],
  ['Can you improve dashboards we already have?', 'Yes. We often start there. We check whether the numbers are right, remove what nobody uses, speed up slow pages and agree one definition for each measure.'],
  ['Our data is messy. Can we still start?', 'Yes. We look at quality first and tell you which questions the data can answer today. Cleaning can run in parallel through our data management service, so you do not wait for perfect data.'],
  ['How often are the dashboards updated?', 'As often as the decision needs. Daily is enough for most reports. Stock levels or patient flow may need updates through the day. We set the schedule with you and show the time of the last update on every page.'],
  ['Is patient data safe in a dashboard?', 'We follow HIPAA requirements. Data is encrypted, access is limited to named people and activity is monitored. Most management reports do not need patient details at all, so we leave them out.'],
  ['Who looks after the reports later?', 'You choose. We document everything and train your team, or our data operations team keeps the reports running and handles change requests.'],
];
const ARTICLES = [
  ['build-a-healthcare-analytics-dashboard', 'How to build a healthcare analytics dashboard'],
  ['power-bi-vs-tableau', 'Power BI vs Tableau'],
  ['clinical-vs-operational-analytics-in-healthcare', 'Clinical vs operational analytics in healthcare'],
];

export default function Analytics() {
  return (
    <main id="content">
      <Hero />
      <Questions />
      <Dashboards />
      <Consulting />
      <Forecast />
      <Clinical />
      <Tools />
      <Proof />
      <Process rows={STEPS}>
        A first dashboard is rarely the last. Once people trust the numbers they ask better questions, so we plan a review
        after the first weeks and adjust what is not used.
      </Process>
      <Faq title="Questions about analytics." items={QUESTIONS} articles={ARTICLES} />
      <ContactForm
        service="Data analytics and visualization"
        lead="Tell us which question your team cannot answer today. Please leave patient details out of the message. Or write to"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema({ name: 'Data analytics and visualization', description, path })) }}
      />
      <SiteMotion page="analytics" />
    </main>
  );
}
