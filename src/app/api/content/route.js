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

export async function PUT(request) {
  try {
    const body = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return NextResponse.json(
        { ok: false, error: 'Invalid content payload.' },
        { status: 400 }
      );
    }

    const contentPath = path.join(process.cwd(), 'content.json');
    await fs.writeFile(contentPath, `${JSON.stringify(body, null, 2)}\n`, 'utf8');

    return NextResponse.json(
      { ok: true, data: body },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Failed to save content.json:', err);
    return NextResponse.json(
      { ok: false, error: 'Could not save site content.' },
      { status: 500 }
    );
  }
}
