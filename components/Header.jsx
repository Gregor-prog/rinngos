"use client";

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { navigation } from '@/lib/navigation';
import { ChevronDownIcon, MenuIcon, CloseIcon, SearchIcon } from '@/components/Icons';

export default function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const closeMenus = () => {
    headerRef.current?.querySelectorAll('details[open]').forEach((node) => { node.open = false; });
  };
  useEffect(() => {
    const outside = (event) => { if (!headerRef.current?.contains(event.target)) { closeMenus(); setMobileOpen(false); } };
    document.addEventListener('pointerdown', outside);
    return () => document.removeEventListener('pointerdown', outside);
  }, []);
  const navigate = () => { setMobileOpen(false); closeMenus(); };
  return (
    <header className="ref-header" ref={headerRef} onKeyDown={(event) => {
      if (event.key === 'Escape') {
        const details = event.target.closest('details');
        if (details?.open) { details.open = false; details.querySelector('summary')?.focus(); }
        else { setMobileOpen(false); toggleRef.current?.focus(); }
      }
    }}>
      <div className="ref-topbar"><div className="container ref-topbar-inner">
        <div className="ref-topbar-left"><span>Rivers State, Nigeria</span><a href="tel:+2348033402265">+234 803 340 2265</a><a href="mailto:riversngonetwork@gmail.com">riversngonetwork@gmail.com</a></div>
        <div className="topbar-links"><Link href="/feedback">Feedback</Link><Link href="/contact">Secretariat support</Link></div>
      </div></div>
      <div className="ref-brandbar"><div className="container ref-brandbar-inner">
        <div className="ref-brand-left"><Link href="/" onClick={navigate} className="ref-logo-link"><Image src="/assets/img/rinngos-logo.png" alt="RINNGOS Rivers Network of NGOs" width={210} height={70} className="ref-logo-img" priority /></Link><div className="ref-brand-tagline"><strong>People | Partnerships | Solutions</strong><span>A harmonised NGO sector</span><span>for a more prosperous Rivers State</span></div></div>
        <form action="/search" role="search" className="ref-search-form"><label className="sr-only" htmlFor="site-search">Search RINNGOS</label><input id="site-search" type="search" name="q" placeholder="Search RINNGOS…" className="ref-search-input" /><button type="submit" className="ref-search-btn" aria-label="Search RINNGOS"><SearchIcon size={18} /></button></form>
        <div className="ref-brand-right"><Link href="/membership#register" className="btn-ref-register" onClick={navigate}>Join RINNGOS</Link><button ref={toggleRef} className="ref-mobile-toggle" onClick={() => setMobileOpen(!mobileOpen)} aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={mobileOpen} aria-controls="primary-navigation">{mobileOpen ? <CloseIcon size={24} /> : <MenuIcon size={24} />}</button></div>
      </div></div>
      <nav id="primary-navigation" aria-label="Primary navigation" className={'ref-navbar ' + (mobileOpen ? 'is-open' : '')}><div className="container ref-nav-list">
        <Link href="/" className={'ref-nav-tab ' + (pathname === '/' ? 'active' : '')} aria-current={pathname === '/' ? 'page' : undefined} onClick={navigate}>Home</Link>
        {navigation.map((group) => <details key={group.title} className="ref-nav-item nav-group" onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) event.currentTarget.open = false; }}>
          <summary className="ref-nav-link">{group.title}<ChevronDownIcon size={12} /></summary>
          <div className="ref-dropdown-menu">{group.children.map((link) => <Link key={link.href} href={link.href} className="ref-dropdown-link" aria-current={pathname === link.href ? 'page' : undefined} onClick={navigate}>{link.label}</Link>)}</div>
        </details>)}
        <Link href="/clinic-ai" className="ref-nav-tab" onClick={navigate}>Get Support</Link><Link href="/partner-with-us" className="ref-nav-tab" onClick={navigate}>Partner</Link>
        <form action="/search" role="search" className="mobile-site-search"><label className="sr-only" htmlFor="mobile-search">Search RINNGOS</label><input id="mobile-search" type="search" name="q" placeholder="Search RINNGOS…" /><button type="submit" aria-label="Search RINNGOS"><SearchIcon size={18} /></button></form>
      </div></nav>
    </header>
  );
}
