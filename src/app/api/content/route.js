import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const contentPath = path.join(process.cwd(), 'content.json');
    const raw = await fs.readFile(contentPath, 'utf8');
    const data = JSON.parse(raw.replace(/^\uFEFF/, ''));
    return NextResponse.json(data, {
      headers: { 'Cache-Control': 'no-store' }
    });
  } catch (err) {
    console.error('Failed to read content.json:', err);
    return NextResponse.json(
      { ok: false, error: 'Could not load site content.' },
      { status: 500 }
    );
  }
}
