import { getSiteContent } from '../lib/getSiteContent';
import { SiteShell } from '../components/SiteShell';
import { HeroScroll } from '../components/HeroScroll';
import { StatsAndPartners } from '../components/StatsAndPartners';
import { ChargingSection } from '../components/ChargingSection';
import { AppShowcase } from '../components/AppShowcase';
import { CalculatorSection } from '../components/CalculatorSection';
import { ImpactSection } from '../components/ImpactSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { ContactSection } from '../components/ContactSection';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer} showFrameStage>
      <HeroScroll hero={content.home.hero} />
      <StatsAndPartners
        stats={content.home.stats}
        partners={content.home.partners}
        features={content.home.features}
      />
      <ChargingSection stations={content.home.chargingStations} homePreview />
      <AppShowcase app={content.home.app} />
      <CalculatorSection />
      <ImpactSection impact={content.home.technology} />
      <TestimonialsSection testimonials={content.home.testimonials} />
      <ContactSection
        cta={content.home.cta}
        vehiclesCtaSubtitle={content.vehicles.cta.subtitle}
        formCopy={content.business.form}
      />
    </SiteShell>
  );
}
