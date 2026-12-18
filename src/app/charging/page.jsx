import { getSiteContent } from '../../lib/getSiteContent';
import { SiteShell } from '../../components/SiteShell';
import { ChargingSection } from '../../components/ChargingSection';

export const metadata = {
  title: 'Charging | KOROL'
};

export default async function ChargingPage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer}>
      <ChargingSection
        stations={content.home.chargingStations}
        charging={content.home.charging}
        process={content.charging.process}
        technology={content.home.technology}
      />
    </SiteShell>
  );
}
