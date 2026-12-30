import { crumbs, meta, url } from '@/lib/site';
import { POSTS } from '@/lib/posts';
import { ARTICLES } from '@/lib/articles';
import SiteMotion from '@/components/SiteMotion';
import ContactForm from '@/components/ContactForm';
import JsonLd from '@/components/JsonLd';
import Library from '@/components/article/Library';
import Featured from '@/components/article/Featured';
import Paths from '@/components/article/Paths';
import './library.css';

export const metadata = meta({
  title: 'Healthcare Data Insights: Management, Analytics, Dashboards | AffinityCore',
  description: 'Practical articles about healthcare data: cleaning, migration, analytics, dashboards, automation and compliance. Search the library or start with a reading path.',
  path: '/blogs/',
});

export default function Blog() {
  const minutes = Object.fromEntries(ARTICLES.map((a) => [a.slug, a.minutes]));
  return (
    <main id="content">
      <Library posts={POSTS.map((p) => ({ ...p, minutes: minutes[p.slug] }))} />
      <Featured />
      <Paths />
      <ContactForm service="Not sure yet" lead="Did an article raise a question about your own data? Ask it here. Or write to" />
      <JsonLd data={crumbs(['Insights', '/blogs/'])} />
      <SiteMotion page="library" />
    </main>
  );
}
