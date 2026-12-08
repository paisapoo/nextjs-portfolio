import type { NextConfig } from 'next';

/**
 * The Firebase web config lives in .env with plain names (API_KEY, …).
 * The admin page runs in the browser, so expose those same values under
 * NEXT_PUBLIC_* names here. (A Firebase web config is safe to expose —
 * access is controlled by Firestore / Storage security rules.)
 */
const nextConfig: NextConfig = {
  env: {
    NEXT_PUBLIC_FB_API_KEY: process.env.API_KEY ?? '',
    NEXT_PUBLIC_FB_AUTH_DOMAIN: process.env.AUTH_DOMAIN ?? '',
    NEXT_PUBLIC_FB_PROJECT_ID: process.env.PROJECT_ID ?? '',
    NEXT_PUBLIC_FB_STORAGE_BUCKET: process.env.STORAGE_BUCKET ?? '',
    NEXT_PUBLIC_FB_MESSAGING_SENDER_ID: process.env.MESSAGING_SENDER_ID ?? '',
    NEXT_PUBLIC_FB_APP_ID: process.env.APP_ID ?? '',
    // Comma-separated list of emails allowed into /admin (UI check only —
    // the real protection is in firestore.rules / storage.rules).
    NEXT_PUBLIC_ADMIN_EMAILS: process.env.ADMIN_EMAILS ?? 'paisapoo@gmail.com',
  },
};

export default nextConfig;
