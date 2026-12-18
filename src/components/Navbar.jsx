'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { KorolLogo } from './KorolLogo';

const NAV_ITEMS = [
  { href: '/', label: 'Home' },
  { href: '/vehicles', label: 'Our EVs' },
  { href: '/charging', label: 'Charging' },
  { href: '/business', label: 'Business' },
  { href: '/about', label: 'About Us' },
  { href: '/contact', label: 'Contact' }
];

export function Navbar() {
  const pathname = usePathname() || '/';
  const [isScrolled, setIsScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    setDrawerOpen(false);
  }, [pathname]);

  useEffect(() => {
    function onScroll() {
      const y = window.scrollY;
      setIsScrolled(y > 24);
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docH > 0 ? Math.min(1, Math.max(0, y / docH)) : 0);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header className={`nav${isScrolled ? ' is-scrolled' : ''}`} id="siteNav">
        <div className="nav__inner">
          <Link className="logo" href="/" aria-label="KOROL Home">
            <KorolLogo height={34} />
          </Link>
          <nav className="nav__links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => {
              const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  className={`nav__link${isActive ? ' is-active' : ''}`}
                  href={item.href}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <button
            className="menu-btn"
            type="button"
            aria-label="Toggle Menu"
            aria-expanded={drawerOpen}
            aria-controls="navDrawer"
            onClick={() => setDrawerOpen((prev) => !prev)}
          >
            ☰
          </button>
        </div>
        <div
          className="nav__progress"
          style={{ transform: `scaleX(${progress})` }}
          aria-hidden="true"
        />
      </header>

      <div className={`drawer${drawerOpen ? ' is-open' : ''}`} id="navDrawer" aria-label="Mobile Navigation">
        {NAV_ITEMS.map((item) => {
          const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              className={`nav__link${isActive ? ' is-active' : ''}`}
              href={item.href}
              onClick={() => setDrawerOpen(false)}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </>
  );
}
