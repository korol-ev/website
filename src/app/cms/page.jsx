import { getSiteContent } from '../../lib/getSiteContent';
import { CmsEditor } from '../../components/CmsEditor';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'CMS | KOROL'
};

export default async function CmsPage() {
  const content = await getSiteContent();
  return <CmsEditor initialContent={content} />;
}
