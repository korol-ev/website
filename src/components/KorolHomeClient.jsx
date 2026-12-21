'use client';

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Navbar } from './Navbar';
import { FullPageFrameStage } from './FullPageFrameStage';
import { HeroScroll } from './HeroScroll';
import { StatsAndPartners } from './StatsAndPartners';
import { VehiclesSection } from './VehiclesSection';
import { ChargingSection } from './ChargingSection';
import { BusinessSection } from './BusinessSection';
import { AboutSection } from './AboutSection';
import { AppShowcase } from './AppShowcase';
import { WhatsAppWidget } from './WhatsAppWidget';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';

const SECTION_IDS = ['home', 'vehicles', 'charging', 'business', 'about', 'app', 'contact'];

export function KorolHomeClient({ initialContent }) {
  const [content] = useState(initialContent);
  const [activeSection, setActiveSection] = useState('home');

  useScrollReveal([content]);

  useEffect(() => {
    document.body.classList.add('is-ready');
  }, []);

  // Silky-smooth scroll inertia locked 1:1 with GSAP ScrollTrigger (desktop only; mobile uses native touch momentum)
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

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window) || els.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [content]);

  return (
    <>
      <FullPageFrameStage storySelector="#korol-story" />
      <Navbar activeSection={activeSection} />
      <main id="korol-story" className="story-main">
        <HeroScroll hero={content.home.hero} />

        <StatsAndPartners
          stats={content.home.stats}
          partners={content.home.partners}
          features={content.home.features}
        />

        <VehiclesSection
          vehicles={content.vehicles.hero}
          buttonLabel={content.home.vehicles?.buttonLabel || 'Become a partner'}
        />

        <ChargingSection
          stations={content.home.chargingStations}
          charging={content.home.charging}
          process={content.charging.process}
          technology={content.home.technology}
        />

        <BusinessSection
          business={content.business.hero}
          testimonials={content.home.testimonials}
        />

        <AboutSection about={content.about} cta={content.home.cta} />

        <AppShowcase app={content.home.app} />

        <ContactSection
          cta={content.home.cta}
          vehiclesCtaSubtitle={content.vehicles.cta.subtitle}
          formCopy={content.business.form}
        />
      </main>
      <Footer footer={content.footer} />
      <WhatsAppWidget />
    </>
  );
}
