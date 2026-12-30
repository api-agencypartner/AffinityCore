import { meta } from '@/lib/site';
import SiteMotion from '@/components/SiteMotion';
import ContactForm from '@/components/ContactForm';
import Hero from '@/components/home/Hero';
import Clients from '@/components/home/Clients';
import CleanData from '@/components/home/CleanData';
import ServiceStack from '@/components/home/ServiceStack';
import DataFlow from '@/components/home/DataFlow';
import DashboardCase from '@/components/home/DashboardCase';
import Results from '@/components/home/Results';
import Testimonials from '@/components/home/Testimonials';
import ToolsSecurity from '@/components/home/ToolsSecurity';
import Audiences from '@/components/home/Audiences';
import InsightsTeaser from '@/components/home/InsightsTeaser';
import HomeFaq from '@/components/home/HomeFaq';
import './home.css';

export const metadata = meta({
  title: 'AffinityCore | Healthcare data management and analytics',
  description:
    'Healthcare data management, analytics, dashboards and managed data services for hospitals, clinics, treatment centers and MedTech companies.',
  path: '/',
});

export default function Home() {
  return (
    <main id="content">
      <Hero />
      <Clients />
      <CleanData />
      <ServiceStack />
      <DataFlow />
      <DashboardCase />
      <Results />
      <Testimonials />
      <ToolsSecurity />
      <Audiences />
      <InsightsTeaser />
      <HomeFaq />
      <ContactForm />
      <SiteMotion page="home" />
    </main>
  );
}
