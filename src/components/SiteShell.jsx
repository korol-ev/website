'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Navbar } from './Navbar';
import { FullPageFrameStage } from './FullPageFrameStage';
import { WhatsAppWidget } from './WhatsAppWidget';
import { Footer } from './Footer';

export function SiteShell({ footer, showFrameStage = false, children }) {
  useScrollReveal([showFrameStage]);

  useEffect(() => {
    document.body.classList.add('is-ready');
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const isTouchOrSmall =
      window.matchMedia('(pointer: coarse)').matches || window.innerWidth <= 768;
    if (isTouchOrSmall) return;

    const lenis = new Lenis({
      lerp: 0.07,
      smoothWheel: true,
      wheelMultiplier: 0.9,
      anchors: true
    });

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
    };
  }, []);

  return (
    <>
      {showFrameStage && <FullPageFrameStage storySelector="#korol-story" />}
      <Navbar />
      <main
        id="korol-story"
        className={showFrameStage ? 'story-main' : 'story-main subpage-main'}
      >
        {children}
      </main>
      <Footer footer={footer} />
      <WhatsAppWidget />
    </>
  );
}
