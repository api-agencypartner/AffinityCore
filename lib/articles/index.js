import outsourcing from './outsourcing';
import migration from './migration';
import cleaning from './cleaning';
import powerbi from './powerbi';
import dashboard from './dashboard';
import automation from './automation';
import { post } from '@/lib/posts';

const words = (v) => (Array.isArray(v) ? v.map(words).join(' ') : v && typeof v === 'object' ? words(Object.values(v)) : String(v ?? ''));

export const ARTICLES = [outsourcing, migration, cleaning, powerbi, dashboard, automation].map((a) => ({
  ...a,
  ...post(a.slug),
  minutes: Math.round(words([a.short, a.body, a.faq]).split(/\s+/).length / 220),
}));
export const article = (slug) => ARTICLES.find((a) => a.slug === slug);
