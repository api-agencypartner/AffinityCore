import { asset } from '@/lib/site';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import './globals.css';

export const viewport = { width: 'device-width', initialScale: 1, themeColor: '#ffffff' };

const icon =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 8 8'%3E%3Cpath fill='%230a14ff' d='M0 0h8v8H0z'/%3E%3C/svg%3E";
const font = `@font-face{font-family:Host;src:url(${asset('/fonts/host.woff2')}) format("woff2");font-weight:300 800;font-display:swap}`;

/* Decides before first paint whether animations run: system setting first, then the footer switch. */
const motion = `(function(){var m;try{m=localStorage.getItem('motion')}catch(e){}if(m==='off'||(m!=='on'&&matchMedia('(prefers-reduced-motion: reduce)').matches))document.documentElement.dataset.motion='off'})()`;

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href={icon} />
        <link rel="preload" href={asset('/fonts/host.woff2')} as="font" type="font/woff2" crossOrigin="" />
        <style dangerouslySetInnerHTML={{ __html: font }} />
        <script dangerouslySetInnerHTML={{ __html: motion }} />
      </head>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
