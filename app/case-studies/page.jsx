import { crumbs, meta } from '@/lib/site';
import SiteMotion from '@/components/SiteMotion';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import Wall from '@/components/cases/Wall';
import Finder from '@/components/cases/Finder';
import Words from '@/components/cases/Words';
import './cases.css';

export const metadata = meta({
  title: 'Healthcare Data Case Studies | AffinityCore',
  description: 'Seven healthcare data projects with real results: system migration, compliance reporting, supply spend, stock forecasting, product data and more.',
  path: '/case-studies/',
});

export default function Cases() {
  return (
    <main id="content">
      <Wall />
      <Finder />
      <Words />
      <ContactForm service="Not sure yet" lead="Tell us which of these projects is closest to yours and what is different. Or write to" />
      <JsonLd data={crumbs(['Case studies', '/case-studies/'])} />
      <SiteMotion page="cases" />
    </main>
  );
}
