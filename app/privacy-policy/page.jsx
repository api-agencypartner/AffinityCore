import { meta } from '@/lib/site';
import { PRIVACY } from '@/lib/legal';
import Legal from '@/components/legal/Legal';

const path = '/privacy-policy/';
export const metadata = meta({ title: 'Privacy Policy | AffinityCore', description: 'What AffinityCore collects on this website, why, who can see it and how you can ask to see, correct or delete your information.', path });

export default function Page() {
  return <Legal doc={PRIVACY} name="Privacy policy" path={path} />;
}
