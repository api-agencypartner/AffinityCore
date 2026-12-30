'use client';
import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { url } from '@/lib/site';

/* Pauses or restarts every animation on the site and remembers the choice. */
function MotionSwitch() {
  const [off, setOff] = useState(null);
  useEffect(() => setOff(document.documentElement.dataset.motion === 'off'), []);
  const toggle = () => {
    try {
      localStorage.setItem('motion', off ? 'on' : 'off');
      sessionStorage.setItem('motion-y', String(scrollY));
    } catch {}
    location.reload();
  };
  return (
    <button type="button" onClick={toggle}>
      {off ? 'Play animations' : 'Pause animations'}
    </button>
  );
}

export default function Footer() {
  const path = usePathname();
  return (
    <footer>
      <div className="fr">
        <a href={path === '/' ? '#top' : url('home')}>Home</a>
        <a href={url('services')}>Our Services</a>
        <a href={url('about')}>About Us</a>
        <a href={url('blog')}>Insights</a>
        <a href={path === '/contact-us/' ? url('contact') : '#talk'}>Contact Us</a>
        <a href={url('privacy')}>Privacy Policy</a>
        <a href={url('terms')}>Terms</a>
        <MotionSwitch />
        <span>© 2026 AffinityCore</span>
      </div>
      <div className="nm" data-dots="name" data-bottom="" role="img" aria-label="affinitycore" />
    </footer>
  );
}
