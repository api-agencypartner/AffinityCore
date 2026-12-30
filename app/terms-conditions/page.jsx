import { meta } from '@/lib/site';
import { TERMS } from '@/lib/legal';
import Legal from '@/components/legal/Legal';

const path = '/terms-conditions/';
export const metadata = meta({ title: 'Terms and Conditions | AffinityCore', description: 'The rules for using the AffinityCore website, each with a short summary in plain words.', path });

export default function Page() {
  return <Legal doc={TERMS} name="Terms and conditions" path={path} />;
}
