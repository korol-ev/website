'use client';

import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Navbar } from './Navbar';
import { FullPageFrameStage } from './FullPageFrameStage';
import { HeroScroll } from './HeroScroll';
import { ScrollInterlude } from './ScrollInterlude';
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

  // Silky-smooth scroll inertia locked 1:1 with GSAP ScrollTrigger
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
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
          interlude={
            <ScrollInterlude
              align="left"
              eyebrow="01 / Holster Release"
              title="Tap the tower. Unlock the cyan dock."
              text="The backlit touchscreen and NFC reader authorize your session in under a second, freeing the liquid-cooled gun from its glowing holster."
              tag="Touchscreen + NFC"
            />
          }
        />

        <ScrollInterlude
          align="right"
          eyebrow="02 / Effortless Reach"
          title="Built for SUVs, sedans & commercial fleets."
          text="A balanced, flexible cable sweeps cleanly across the covered bay to reach rear, side, or front-quarter ports with zero strain."
          tag="400V / 800V Ready"
          compact
        />

        <VehiclesSection
          vehicles={content.vehicles.hero}
          buttonLabel={content.home.vehicles?.buttonLabel || 'Partner with us →'}
        />

        <ScrollInterlude
          align="left"
          eyebrow="03 / Cyan Port Handshake"
          title="Precision lock. Instant thermal check."
          text="As the CCS2 connector seats into the SUV port, the cyan halo illuminates to confirm grounding, thermal balance, and peak kW negotiation."
          tag="CCS2 Smart Lock"
        />

        <ChargingSection
          stations={content.home.chargingStations}
          charging={content.home.charging}
          process={content.charging.process}
          technology={content.home.technology}
        />

        <ScrollInterlude
          align="right"
          eyebrow="04 / Live Cable Pulse"
          title="Watch 240 kW flow straight to the pack."
          text="High-amperage energy streams smoothly down the liquid-cooled cable while intelligent telemetry safeguards every cell."
          tag="Active Power Flow"
          compact
        />

        <BusinessSection
          business={content.business.hero}
          testimonials={content.home.testimonials}
        />

        <AboutSection about={content.about} cta={content.home.cta} />

        <ScrollInterlude
          align="center"
          eyebrow="05 / Sunset Canopy Hub"
          title="Tower, canopy, SUV & app — in sync."
          text="Track live kW speed, cyan port status, and digital receipts from your phone while your vehicle charges under the sheltered bay."
          tag="KOROL Connect"
          compact
        />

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
