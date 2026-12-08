'use client';

import { fb } from '../../_lib/firebase-client';

/** Ask the site to refresh its cached pages now. Returns false if it couldn't. */
export async function publishSite(): Promise<boolean> {
  try {
    const token = await fb().auth.currentUser?.getIdToken();
    if (!token) return false;
    const res = await fetch('/api/revalidate', {
      method: 'POST',
      headers: { authorization: `Bearer ${token}` },
    });
    return res.ok;
  } catch {
    return false;
  }
}
