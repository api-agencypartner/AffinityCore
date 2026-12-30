import { meta } from '@/lib/site';
import SiteMotion from '@/components/SiteMotion';
import Thanks from '@/components/contact/Thanks';
import './thanks.css';

export const metadata = { ...meta({ title: 'Thank you | AffinityCore', description: 'Your message to AffinityCore.', path: '/thank-you/' }), robots: { index: false } };

export default function Page() {
  return (
    <main id="content">
      <Thanks />
      <SiteMotion page="none" />
    </main>
  );
}
