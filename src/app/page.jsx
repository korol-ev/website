import fs from 'node:fs/promises';
import path from 'node:path';
import { FALLBACK_CONTENT } from '../data/fallbackContent';
import { KorolHomeClient } from '../components/KorolHomeClient';

async function getSiteContent() {
  try {
    const filePath = path.join(process.cwd(), 'content.json');
    const raw = await fs.readFile(filePath, 'utf8');
    const parsed = JSON.parse(raw.replace(/^\uFEFF/, ''));
    return { ...FALLBACK_CONTENT, ...parsed };
  } catch {
    return FALLBACK_CONTENT;
  }
}

export default async function HomePage() {
  const content = await getSiteContent();
  return <KorolHomeClient initialContent={content} />;
}
