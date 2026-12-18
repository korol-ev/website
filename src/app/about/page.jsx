import { getSiteContent } from '../../lib/getSiteContent';
import { SiteShell } from '../../components/SiteShell';
import { AboutSection } from '../../components/AboutSection';

export const metadata = {
  title: 'About Us | KOROL'
};

export default async function AboutPage() {
  const content = await getSiteContent();

  return (
    <SiteShell footer={content.footer}>
      <AboutSection about={content.about} cta={content.home.cta} />
    </SiteShell>
  );
}
