import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';

/**
 * Called by /admin after a save so the public site shows the change right away
 * (instead of waiting for the hourly refresh). Only signed-in admins may call it:
 * the Firebase ID token is checked with Google's Identity Toolkit.
 */
export async function POST(req: Request) {
  const token = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '');
  const apiKey = process.env.API_KEY;
  if (!token || !apiKey) return NextResponse.json({ ok: false }, { status: 401 });

  let data: { users?: { email?: string }[] };
  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${apiKey}`,
      {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ idToken: token }),
        cache: 'no-store',
      }
    );
    if (!res.ok) return NextResponse.json({ ok: false }, { status: 401 });
    data = await res.json();
  } catch {
    // Couldn't reach Google to verify — the site will still refresh on its hourly schedule.
    return NextResponse.json({ ok: false }, { status: 503 });
  }
  const email = data.users?.[0]?.email?.toLowerCase();
  const allowed = (process.env.ADMIN_EMAILS ?? 'paisapoo@gmail.com')
    .split(',')
    .map((e) => e.trim().toLowerCase());
  if (!email || !allowed.includes(email)) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }

  revalidatePath('/', 'layout');
  return NextResponse.json({ ok: true });
}
