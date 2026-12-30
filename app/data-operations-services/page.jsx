import { meta, serviceSchema } from '@/lib/site';
import SiteMotion from '@/components/SiteMotion';
import ContactForm from '@/components/ContactForm';
import Faq from '@/components/Faq';
import Process from '@/components/Process';
import Hero from '@/components/operations/Hero';
import Backlog from '@/components/operations/Backlog';
import Request from '@/components/operations/Request';
import Work from '@/components/operations/Work';
import Calculator from '@/components/operations/Calculator';
import Team from '@/components/operations/Team';
import Control from '@/components/operations/Control';
import Proof from '@/components/operations/Proof';
import '../service.css';
import './operations.css';

const path = '/data-operations-services/';
const description =
  'Managed healthcare data operations: backlog clearing, change requests, product data, data entry and quality checks by a trained team in your own systems.';

export const metadata = meta({ title: 'Healthcare Data Operations Services | AffinityCore', description, path });

const STEPS = [
  ['Scope', 'Count the work, agree priorities and define what done means', 'A sample of the backlog and your current steps', 'A plan with team size, dates and targets'],
  ['Set up', 'Create named accounts, train the team and test on a copy', 'System access and one process owner', 'A trained team and a written guide'],
  ['Run', 'Process batches, check quality and report every week', 'Answers to open questions within a day', 'Finished work and one clear report'],
  ['Improve', 'Find what causes the work and remove it', 'A short review each month', 'Fewer requests, not only faster ones'],
];
const QUESTIONS = [
  ['What are data operations services?', 'They cover the daily work that keeps data usable: entering, checking, updating, approving and reporting. Instead of hiring for it, you use a trained team that follows your rules, works in your systems and reports to you.'],
  ['How is this different from data management?', 'Data management designs and repairs the foundation: structure, rules, connections and moves. Data operations keeps it running every day. Many clients start with a clean-up project and keep a smaller team for the daily work.'],
  ['How fast can a team start?', 'After access is ready, training took five days on one project and two weeks on a more complex one. The first small batches follow directly after that.'],
  ['Do you work in our systems or in yours?', 'In yours. We have worked in Salesforce, Oracle JD Edwards, IQVIA and other business systems. Data stays in your environment.'],
  ['How do you control quality?', 'New work starts in small batches with a full review. Later we check samples, hold audits every two weeks and report the error rate. One product project held 99% accuracy with errors below 1%.'],
  ['Can we use the team for a short project?', 'Yes. A backlog has an end date and so can the team. If daily work continues, you can keep one or two people who already know it.'],
  ['What if the amount of work changes?', 'We agree a range with you in advance, then add or release people as volume changes. The written guide keeps quality steady when the team grows.'],
  ['Who owns the process and the data?', 'You do. The guides, logs and reports belong to you, so you can bring the work back in-house whenever you want.'],
];
const ARTICLES = [
  ['automation-reduces-manual-data-errors-healthcare', 'How automation reduces manual data errors'],
  ['healthcare-data-management-why-it-fails', 'Why healthcare data management fails'],
  ['healthcare-data-entry-outsourcing-business-growth', 'Healthcare data entry outsourcing'],
];

export default function Operations() {
  return (
    <main id="content">
      <Hero />
      <Backlog />
      <Request />
      <Work />
      <Calculator />
      <Team />
      <Control />
      <Proof />
      <Process rows={STEPS}>
        The best result is less work. Every month we show which errors keep coming back and where a rule, a form or an
        automatic check would stop them.
      </Process>
      <Faq title="Questions about data operations." items={QUESTIONS} articles={ARTICLES} />
      <ContactForm
        service="Data operations"
        lead="Tell us what is piling up and roughly how much of it there is. Please leave patient details out of the message. Or write to"
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema({ name: 'Data operations', description, path })) }}
      />
      <SiteMotion page="operations" />
    </main>
  );
}
