import { getSiteContent } from '../../lib/getSiteContent';
import { SiteShell } from '../../components/SiteShell';
import { VehiclesSection } from '../../components/VehiclesSection';
import { ContactSection } from '../../components/ContactSection';

export const metadata = {
  title: 'Our EVs | KOROL'
};

export default async function VehiclesPage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer}>
      <VehiclesSection
        vehicles={content.vehicles.hero}
        buttonLabel={content.home.vehicles?.buttonLabel || 'Become a partner'}
      />
      <ContactSection
        cta={content.home.cta}
        vehiclesCtaSubtitle={content.vehicles.cta.subtitle}
        formCopy={content.business.form}
      />
    </SiteShell>
  );
}
