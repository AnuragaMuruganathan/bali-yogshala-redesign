'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation } from '@/data/site';

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape' && open) {
        setOpen(false);
        toggleRef.current?.focus();
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  function isActive(href) {
    return href === '/' ? pathname === '/' : pathname.startsWith(href);
  }

  return (
    <header className={`site-header ${open ? 'menu-is-open' : ''}`}>
      <div className="header-main">
        <Link href="/" prefetch={false} className="brand" aria-label="Bali Yogshala home">
          <Image src="/images/bali-yogshala-logo.png" width={704} height={502} priority alt="Bali Yogshala" />
        </Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              prefetch={false}
              className={isActive(item.href) ? 'is-current' : ''}
              aria-current={isActive(item.href) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link href="/apply" prefetch={false} className="header-apply">Apply now</Link>
        <button
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="mobile-navigation"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          onClick={() => setOpen((value) => !value)}
          ref={toggleRef}
        >
          <span />
          <span />
        </button>
      </div>
      <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation" hidden={!open}>
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            prefetch={false}
            className={isActive(item.href) ? 'is-current' : ''}
            aria-current={isActive(item.href) ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            {item.label}
          </Link>
        ))}
        <Link href="/apply" prefetch={false} className="button button-primary" onClick={() => setOpen(false)}>Apply now</Link>
      </nav>
    </header>
  );
}
