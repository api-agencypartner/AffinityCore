'use client';
import { useRef } from 'react';
import { usePathname } from 'next/navigation';
import { PAGES, asset, hasForm, url } from '@/lib/site';
import Arrow from './Arrow';

const SERVICES = [
  ['management', 'Data Management Services'],
  ['analytics', 'Data Analytics & Visualization'],
  ['operations', 'Data Operations'],
  ['billing', 'Revenue Cycle Management'],
];
const INSIGHTS = [
  ['blog', 'Blogs'],
  ['cases', 'Case Studies'],
];

/* Menus open on hover and keyboard focus. Escape closes them; on touch the first tap opens. */
const drop = {
  onKeyDown: (e) => e.key === 'Escape' && e.currentTarget.classList.add('shut'),
  onPointerLeave: (e) => e.currentTarget.classList.remove('shut'),
  onBlur: (e) => !e.currentTarget.contains(e.relatedTarget) && e.currentTarget.classList.remove('shut', 'tapped'),
  onClick: (e) => {
    const top = e.currentTarget;
    if (!matchMedia('(hover: none)').matches || e.target.closest('.sub') || top.classList.contains('tapped')) return;
    e.preventDefault();
    top.classList.add('tapped');
    top.querySelector('a').focus();
  },
};

export default function Header() {
  const path = usePathname();
  const menu = useRef(null);
  const here = (key) => (PAGES[key]?.path === path ? 'page' : undefined);
  const home = path === '/' ? '#top' : url('home');
  // pages with their own form scroll to it
  const contact = hasForm(path) ? '#talk' : url('contact');
  const items = (list) =>
    list.map(([key, label]) => (
      <a key={key} href={url(key)} aria-current={here(key)}>
        {label}
      </a>
    ));

  return (
    <>
      <a className="skip" href="#content">
        Skip to content
      </a>
      <header>
        <a className="logo" href={home} aria-label="AffinityCore, home">
          <img src={asset('/img/logo.png')} alt="AffinityCore" width="162" height="30" />
        </a>
        <nav aria-label="Main">
          <a href={home} aria-current={here('home')}>
            Home
          </a>
          <div className="dd" {...drop}>
            <a href={url('services')} aria-current={here('services')}>
              Our Services
              <i className="car" />
            </a>
            <div className="sub">{items(SERVICES)}</div>
          </div>
          <a href={url('about')} aria-current={here('about')}>
            About Us
          </a>
          <div className="dd" {...drop}>
            <a href={url('blog')}>
              Insights
              <i className="car" />
            </a>
            <div className="sub">{items(INSIGHTS)}</div>
          </div>
        </nav>
        <a className="go" href={contact}>
          Contact Us
          <Arrow />
        </a>
        <button id="burger" type="button" aria-haspopup="dialog" onClick={() => menu.current.showModal()}>
          Menu
        </button>
      </header>
      <dialog id="menu" ref={menu} aria-label="Menu">
        <button id="mx" type="button" onClick={() => menu.current.close()}>
          Close
        </button>
        <a href={home}>Home</a>
        <a href={url('services')}>Our Services</a>
        <div className="ms">{items(SERVICES)}</div>
        <a href={url('about')}>About Us</a>
        <a href={url('blog')}>Insights</a>
        <div className="ms">{items(INSIGHTS)}</div>
        <a href={contact}>Contact Us</a>
      </dialog>
    </>
  );
}
