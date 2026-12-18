'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

export function HeroScroll({ hero }) {
  const [cueHidden, setCueHidden] = useState(false);

  useEffect(() => {
    function onScroll() {
      setCueHidden(window.scrollY > 60);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <section id="home" className="hero-scroll-track" aria-label="KOROL Electric Mobility Hero">
      <div className="hero-sticky">
        <div className="hero__vignette" aria-hidden="true" />
        <div className="hero__container">
          <div className="hero__inner">
            <span className="hero__eyebrow" data-enter="1">
              {hero.eyebrow}
            </span>
            <h1 data-enter="2">{hero.title}</h1>
            {hero.subtitle && (
              <p className="hero__sub" data-enter="3">
                {hero.subtitle}
              </p>
            )}
            <div className="hero__actions" data-enter="3">
              <Link className="btn btn--lg" href="/charging">
                {hero.button1Label}
              </Link>
              <Link className="btn btn--lg btn--outline" href="/charging#solutions">
                {hero.button2Label}
              </Link>
            </div>
          </div>
        </div>

        <div className={`hero-scroll-cue${cueHidden ? ' is-hidden' : ''}`} aria-hidden="true">
          <div className="hero-scroll-cue__dot" />
          <span>Scroll</span>
        </div>
      </div>
    </section>
  );
}
