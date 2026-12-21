import { getSiteContent } from '../../lib/getSiteContent';
import { SiteShell } from '../../components/SiteShell';
import { SubpageHero } from '../../components/SubpageHero';
import { VehiclesSection } from '../../components/VehiclesSection';
import { ContactSection } from '../../components/ContactSection';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Our EVs | KOROL'
};

export default async function VehiclesPage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer}>
      <SubpageHero
        crumb="Our EVs"
        eyebrow={content.vehicles.hero.eyebrow}
        title={content.vehicles.hero.title}
        subtitle={content.vehicles.hero.subtitle}
        actionHref="/contact"
        actionLabel={content.home.vehicles?.buttonLabel || 'Become a partner'}
      />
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
