import { getSiteContent } from '../../lib/getSiteContent';
import { SiteShell } from '../../components/SiteShell';
import { SubpageHero } from '../../components/SubpageHero';
import { AboutSection } from '../../components/AboutSection';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'About Us | KOROL'
};

export default async function AboutPage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer}>
      <SubpageHero
        crumb="About Us"
        eyebrow={content.about.hero.eyebrow}
        title={content.about.hero.title}
        subtitle={content.about.hero.subtitle}
        actionHref="/contact"
        actionLabel="Get in touch"
      />
      <AboutSection about={content.about} cta={content.home.cta} />
    </SiteShell>
  );
}
