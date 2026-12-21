import { getSiteContent } from '../../lib/getSiteContent';
import { SiteShell } from '../../components/SiteShell';
import { SubpageHero } from '../../components/SubpageHero';
import { ChargingSection } from '../../components/ChargingSection';
import { EvShowcaseSection } from '../../components/EvShowcaseSection';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Charging | KOROL'
};

export default async function ChargingPage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer}>
      <SubpageHero
        crumb="Charging"
        eyebrow={content.home.charging.eyebrow}
        title={content.home.charging.title}
        subtitle={content.home.charging.subtitle}
        actionHref="/contact"
        actionLabel="Host a charger"
      />
      <EvShowcaseSection />
      <ChargingSection
        stations={content.home.chargingStations}
        hideStations
        charging={content.home.charging}
        process={content.charging.process}
        technology={content.home.technology}
      />
    </SiteShell>
  );
}
