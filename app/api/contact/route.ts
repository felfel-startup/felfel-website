import { NextResponse } from 'next/server';
import { getMessages } from '@/lib/db';
import { notify } from '@/lib/notify';

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const get = (k: string) => (typeof body?.[k] === 'string' ? body[k].trim().slice(0, 3000) : '');
  const data = { name: get('name'), email: get('email'), company: get('company'), service: get('service'), message: get('message') };
  if (!data.name || !data.message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) return NextResponse.json({ error: 'Invalid input' }, { status: 400 });
  try {
    await (await getMessages()).insertOne({ ...data, status: 'new', createdAt: new Date() });
    await notify(data);
    return NextResponse.json({ ok: true }, { status: 201 });
  } catch (e) {
    console.error('Contact save failed', e instanceof Error ? e.message : e);
    return NextResponse.json({ error: 'Unavailable' }, { status: 503 });
  }
}
