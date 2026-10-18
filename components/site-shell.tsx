'use client';

import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';

const links = [['/', 'Home'], ['/services', 'Services'], ['/about', 'About Us'], ['/contact', 'Contact Us']];
const termsLink = 'https://wa.me/918848645002?text=' + encodeURIComponent('Hello Raftude, please share the terms and conditions for custom and wholesale bag orders.');

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return <header className="site-header">
    <nav className="site-nav" aria-label="Main navigation" onKeyDown={event => {
      if (event.key === 'Escape') { setOpen(false); toggle.current?.focus(); }
    }}>
      <Link href="/" className="site-logo" aria-label="Raftude home" onClick={() => setOpen(false)}>
        <Image unoptimized src="/images/home/logo.webp" alt="Raftude Global Leather" width={80} height={86} priority />
      </Link>
      <button ref={toggle} className="site-menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>{open ? <X size={32} /> : <Menu size={32} />}</button>
      <div id="site-menu" className={`site-menu${open ? ' is-open' : ''}`}>
        {links.map(([href, label]) => <Link key={href} href={href} aria-current={path === href ? 'page' : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      </div>
    </nav>
  </header>;
}

export function Footer() {
  return <footer className="site-footer"><div className="site-footer-inner">
    <div className="footer-brand"><Link href="/" aria-label="Raftude home"><Image unoptimized src="/images/home/logo.webp" alt="Raftude Global Leather" width={90} height={96} /></Link><p>A one-stop solution for manufacturing<br className="desktop-break" /> and customizing all types of bags</p></div>
    <nav aria-label="Shop links"><h2>Shop</h2><Link href="/services">Services</Link><Link href="/about">About Us</Link><a className="terms-link" href={termsLink} target="_blank" rel="noopener noreferrer">Terms &amp; Conditions</a></nav>
    <nav aria-label="Support links"><h2>Support</h2><Link href="/contact">Contact Us</Link></nav>
  </div></footer>;
}

