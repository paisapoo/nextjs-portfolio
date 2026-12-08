
/**
 * Tiny server-side Firebase reader (REST — no SDK, nothing shipped to the browser).
 * Reads the web config from .env (API_KEY, PROJECT_ID, DATABASE_URL).
 * Pages using it are re-generated at most once per REVALIDATE seconds, so
 * edits in Firebase show up on the site without a redeploy.
 */

export const REVALIDATE = 3600;

const env = {
  apiKey: process.env.API_KEY,
  projectId: process.env.PROJECT_ID,
  databaseUrl: process.env.DATABASE_URL?.replace(/\/$/, ''),
};

import type { Doc } from './project-schema';
export type { Doc };

/* ---------- Firestore ---------- */

type FsValue = {
  stringValue?: string;
  integerValue?: string;
  doubleValue?: number;
  booleanValue?: boolean;
  timestampValue?: string;
  nullValue?: null;
  referenceValue?: string;
  arrayValue?: { values?: FsValue[] };
  mapValue?: { fields?: Record<string, FsValue> };
  geoPointValue?: { latitude: number; longitude: number };
};

function decode(v: FsValue): unknown {
  if ('stringValue' in v) return v.stringValue;
  if ('integerValue' in v) return Number(v.integerValue);
  if ('doubleValue' in v) return v.doubleValue;
  if ('booleanValue' in v) return v.booleanValue;
  if ('timestampValue' in v) return v.timestampValue;
  if ('referenceValue' in v) return v.referenceValue;
  if ('geoPointValue' in v) return v.geoPointValue;
  if ('arrayValue' in v) return (v.arrayValue?.values ?? []).map(decode);
  if ('mapValue' in v) return decodeFields(v.mapValue?.fields ?? {});
  return null;
}

function decodeFields(fields: Record<string, FsValue>) {
  return Object.fromEntries(Object.entries(fields).map(([k, v]) => [k, decode(v)]));
}

export async function firestoreCollection(name: string): Promise<Doc[] | null> {
  if (!env.projectId || !env.apiKey) return null;
  const url =
    `https://firestore.googleapis.com/v1/projects/${env.projectId}` +
    `/databases/(default)/documents/${encodeURIComponent(name)}` +
    `?pageSize=300&key=${env.apiKey}`;
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE, tags: ['firebase'] } });
    if (!res.ok) return null;
    const json = (await res.json()) as {
      documents?: { name: string; fields?: Record<string, FsValue> }[];
    };
    if (!json.documents?.length) return null;
    return json.documents.map((d) => ({
      id: d.name.split('/').pop() ?? '',
      ...decodeFields(d.fields ?? {}),
    }));
  } catch {
    return null;
  }
}

/** A single Firestore document, e.g. firestoreDoc('site', 'content'). */
export async function firestoreDoc(collection: string, id: string): Promise<Doc | null> {
  if (!env.projectId || !env.apiKey) return null;
  const url =
    `https://firestore.googleapis.com/v1/projects/${env.projectId}` +
    `/databases/(default)/documents/${encodeURIComponent(collection)}/${encodeURIComponent(id)}` +
    `?key=${env.apiKey}`;
  try {
    const res = await fetch(url, { next: { revalidate: REVALIDATE, tags: ['firebase'] } });
    if (!res.ok) return null;
    const d = (await res.json()) as { fields?: Record<string, FsValue> };
    return { id, ...decodeFields(d.fields ?? {}) };
  } catch {
    return null;
  }
}

/* ---------- Realtime Database ---------- */

export async function realtimeList(path: string): Promise<Doc[] | null> {
  if (!env.databaseUrl) return null;
  try {
    const res = await fetch(`${env.databaseUrl}/${encodeURIComponent(path)}.json`, {
      next: { revalidate: REVALIDATE, tags: ['firebase'] },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as unknown;
    if (!data || typeof data !== 'object') return null;
    const entries = Array.isArray(data)
      ? data.map((v, i) => [String(i), v] as const)
      : Object.entries(data as Record<string, unknown>);
    const docs = entries
      .filter(([, v]) => v && typeof v === 'object')
      .map(([id, v]) => ({ id, ...(v as Record<string, unknown>) }));
    return docs.length ? docs : null;
  } catch {
    return null;
  }
}
