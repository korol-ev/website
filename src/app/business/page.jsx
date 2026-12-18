import { getSiteContent } from '../../lib/getSiteContent';
import { SiteShell } from '../../components/SiteShell';
import { BusinessSection } from '../../components/BusinessSection';
import { ContactSection } from '../../components/ContactSection';

export const metadata = {
  title: 'Business | KOROL'
};

export default async function BusinessPage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer}>
      <BusinessSection
        business={content.business.hero}
        testimonials={content.home.testimonials}
      />
      <ContactSection
        cta={content.home.cta}
        vehiclesCtaSubtitle={content.vehicles.cta.subtitle}
        formCopy={content.business.form}
      />
    </SiteShell>
  );
}
