import { getSiteContent } from '../../lib/getSiteContent';
import { SiteShell } from '../../components/SiteShell';
import { SubpageHero } from '../../components/SubpageHero';
import { ContactSection } from '../../components/ContactSection';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Contact | KOROL'
};

export default async function ContactPage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer}>
      <SubpageHero
        crumb="Contact"
        eyebrow={content.home.cta.eyebrow}
        title={content.home.cta.title}
        subtitle={content.home.cta.subtitle}
      />
      <ContactSection
        cta={content.home.cta}
        vehiclesCtaSubtitle={content.vehicles.cta.subtitle}
        formCopy={content.business.form}
      />
    </SiteShell>
  );
}
