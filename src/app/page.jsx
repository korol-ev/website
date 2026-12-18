import { getSiteContent } from '../lib/getSiteContent';
import { SiteShell } from '../components/SiteShell';
import { HeroScroll } from '../components/HeroScroll';
import { StatsAndPartners } from '../components/StatsAndPartners';
import { AppShowcase } from '../components/AppShowcase';
import { ContactSection } from '../components/ContactSection';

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
      <AppShowcase app={content.home.app} />
      <ContactSection
        cta={content.home.cta}
        vehiclesCtaSubtitle={content.vehicles.cta.subtitle}
        formCopy={content.business.form}
      />
    </SiteShell>
  );
}
