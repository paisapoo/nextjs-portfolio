'use client';

// Firebase SDK for the browser — used only by the /admin page.
import { getApp, getApps, initializeApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { getFirestore, type Firestore } from 'firebase/firestore';
import { getStorage, type FirebaseStorage } from 'firebase/storage';

const config = {
  apiKey: process.env.NEXT_PUBLIC_FB_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FB_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FB_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FB_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FB_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FB_APP_ID,
};

export const firebaseReady = Boolean(config.apiKey && config.projectId);

export const bucket = config.storageBucket;

let services: { auth: Auth; db: Firestore; storage: FirebaseStorage } | null = null;

/** Firebase services, created on first use in the browser (never during build). */
export function fb() {
  if (!services) {
    const app = getApps().length ? getApp() : initializeApp(config);
    services = { auth: getAuth(app), db: getFirestore(app), storage: getStorage(app) };
  }
  return services;
}

export const adminEmails = (process.env.NEXT_PUBLIC_ADMIN_EMAILS ?? '')
  .split(',')
  .map((e) => e.trim().toLowerCase())
  .filter(Boolean);

export const isAdminEmail = (email?: string | null) =>
  !!email && (adminEmails.length === 0 || adminEmails.includes(email.toLowerCase()));
