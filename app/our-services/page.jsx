import { meta } from '@/lib/site';
import SiteMotion from '@/components/SiteMotion';
import ContactForm from '@/components/ContactForm';
import Doors from '@/components/services/Doors';
import Chooser from '@/components/services/Chooser';
import Together from '@/components/services/Together';
import './services.css';

export const metadata = meta({
  title: 'Healthcare Data Services: Manage, Analyze, Operate | AffinityCore',
  description:
    'Healthcare data management, analytics and data operations for hospitals, clinics and MedTech companies. Find the service that fits your problem.',
  path: '/our-services/',
});

export default function Services() {
  return (
    <main id="content">
      <Doors />
      <Chooser />
      <Together />
      <ContactForm service="Not sure yet" lead="Describe the problem in your own words and we will tell you which service fits. Or write to" />
      <SiteMotion page="services" />
    </main>
  );
}
