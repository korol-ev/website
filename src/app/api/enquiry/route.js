import { NextResponse } from 'next/server';
import fs from 'node:fs/promises';
import path from 'node:path';

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON payload.' }, { status: 400 });
  }

  const { firstName, lastName, workEmail, organisation, partnerType, projectDetails } = body || {};
  const cleanFirst = String(firstName || '').trim();
  const cleanLast = String(lastName || '').trim();
  const cleanEmail = String(workEmail || '').trim();

  if (!cleanFirst || !cleanLast || !cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
    return NextResponse.json(
      {
        ok: false,
        error: 'Please provide your first name, last name, and a valid work email.'
      },
      { status: 400 }
    );
  }

  const entry = {
    id: `enq_${Date.now()}`,
    firstName: cleanFirst,
    lastName: cleanLast,
    workEmail: cleanEmail,
    organisation: String(organisation || '').trim(),
    partnerType: String(partnerType || 'Other').trim(),
    projectDetails: String(projectDetails || '').trim(),
    submittedAt: new Date().toISOString()
  };

  try {
    const dataDir = path.join(process.cwd(), 'data');
    const enquiriesPath = path.join(dataDir, 'enquiries.json');
    await fs.mkdir(dataDir, { recursive: true });

    let list = [];
    try {
      const existing = await fs.readFile(enquiriesPath, 'utf8');
      list = JSON.parse(existing);
      if (!Array.isArray(list)) list = [];
    } catch {
      list = [];
    }

    list.push(entry);
    await fs.writeFile(enquiriesPath, JSON.stringify(list, null, 2), 'utf8');

    return NextResponse.json(
      {
        ok: true,
        id: entry.id,
        message: "✓ Received — we'll be in touch"
      },
      { status: 201 }
    );
  } catch (err) {
    console.error('Failed to save enquiry:', err);
    return NextResponse.json(
      { ok: false, error: 'Unable to save enquiry right now.' },
      { status: 500 }
    );
  }
}
