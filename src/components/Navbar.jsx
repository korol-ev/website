'use client';

import { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'vehicles', label: 'Our EVs' },
  { id: 'charging', label: 'Charging' },
  { id: 'business', label: 'Business' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' }
];

export function Navbar({ activeSection }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [drawerOpen, setDrawerOpen] = useState(false);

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
          <a className="logo" href="#home" aria-label="KOROL Home">
            <b>K</b>OROL
          </a>
          <nav className="nav__links" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                className={`nav__link${activeSection === item.id ? ' is-active' : ''}`}
                href={`#${item.id}`}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <a className="btn" href="#app">
            Explore the App ↗
          </a>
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
        {NAV_ITEMS.map((item) => (
          <a
            key={item.id}
            className={`nav__link${activeSection === item.id ? ' is-active' : ''}`}
            href={`#${item.id}`}
            onClick={() => setDrawerOpen(false)}
          >
            {item.label}
          </a>
        ))}
        <a className="btn" href="#app" onClick={() => setDrawerOpen(false)}>
          Explore the App ↗
        </a>
      </div>
    </>
  );
}
