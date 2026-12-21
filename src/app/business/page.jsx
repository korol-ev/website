import { getSiteContent } from '../../lib/getSiteContent';
import { SiteShell } from '../../components/SiteShell';
import { SubpageHero } from '../../components/SubpageHero';
import { BusinessSection } from '../../components/BusinessSection';
import { ContactSection } from '../../components/ContactSection';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Business | KOROL'
};

export default async function BusinessPage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer}>
      <SubpageHero
        crumb="Business"
        eyebrow={content.business.hero.eyebrow}
        title={content.business.hero.title}
        subtitle={content.business.hero.subtitle}
        actionHref="/contact"
        actionLabel="Become a partner"
      />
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
