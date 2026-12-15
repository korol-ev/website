'use client';

import { useEffect, useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { Navbar } from './Navbar';
import { HeroScroll } from './HeroScroll';
import { StatsAndPartners } from './StatsAndPartners';
import { VehiclesSection } from './VehiclesSection';
import { ChargingSection } from './ChargingSection';
import { BusinessSection } from './BusinessSection';
import { AboutSection } from './AboutSection';
import { AppShowcase } from './AppShowcase';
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
      <Navbar activeSection={activeSection} />
      <main>
        <HeroScroll hero={content.home.hero} />
        <StatsAndPartners
          stats={content.home.stats}
          partners={content.home.partners}
          features={content.home.features}
        />
        <VehiclesSection
          vehicles={content.vehicles.hero}
          buttonLabel={content.home.vehicles?.buttonLabel || 'Partner with us →'}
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
    </>
  );
}
