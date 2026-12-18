import { getSiteContent } from '../../lib/getSiteContent';
import { SiteShell } from '../../components/SiteShell';
import { ContactSection } from '../../components/ContactSection';

export const metadata = {
  title: 'Contact | KOROL'
};

export default async function ContactPage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer}>
      <ContactSection
        cta={content.home.cta}
        vehiclesCtaSubtitle={content.vehicles.cta.subtitle}
        formCopy={content.business.form}
      />
    </SiteShell>
  );
}
