// Shared by the public site (server) and the admin page (browser):
// how a Firestore project document maps to the site's Project shape.

import type { Project } from '../_data/projects';

export type Doc = Record<string, unknown> & { id: string };

export const PROJECTS_COLLECTION = 'Projects';

const COLORS: Project['color'][] = ['bg-sun', 'bg-bubblegum', 'bg-tangerine', 'bg-mint', 'bg-white'];

/**
 * Field aliases, first = the name the admin writes when a doc has none of them.
 * Existing docs keep whatever name they already use (see keyFor).
 */
export const FIELDS = {
  title: ['title', 'name', 'projectName', 'project_name'],
  slug: ['slug'],
  client: ['client', 'company', 'customer', 'brand', 'organization'],
  summary: ['summary', 'shortDescription', 'short_description', 'excerpt', 'subtitle', 'description', 'desc', 'detail'],
  year: ['year', 'date', 'startDate', 'createdAt', 'created_at', 'launched'],
  role: ['role', 'position', 'myRole'],
  tags: ['tags', 'stack', 'techStack', 'tech_stack', 'techs', 'technologies', 'technology', 'tech', 'skills', 'tools', 'category'],
  color: ['color', 'colour'],
  featured: ['featured', 'highlight', 'pinned', 'isFeatured'],
  liveUrl: ['liveUrl', 'live_url', 'url', 'link', 'website', 'demo', 'href', 'siteUrl'],
  thumb: ['pre_img', 'preImg', 'preview', 'thumbnail', 'thumb'],
  cover: ['full_img', 'fullImg', 'full_image', 'cover', 'coverImage', 'image', 'imageUrl', 'banner', 'photo', 'img'],
  gallery: ['gallery', 'images', 'screenshots', 'photos'],
  challenge: ['challenge', 'problem', 'brief', 'background'],
  work: ['work', 'whatIDid', 'tasks', 'responsibilities', 'highlights', 'features', 'details'],
  result: ['result', 'results', 'outcome', 'impact'],
  order: ['order', 'sort', 'index', 'position', 'priority'],
} as const;

export type FieldName = keyof typeof FIELDS;

/** The key this doc already uses for a field (so edits keep your schema), else the default. */
export function keyFor(doc: Record<string, unknown> | undefined, field: FieldName): string {
  const keys = FIELDS[field];
  if (doc) {
    const lower = new Map(Object.keys(doc).map((k) => [k.toLowerCase(), k]));
    for (const k of keys) {
      const real = lower.get(k.toLowerCase());
      if (real) return real;
    }
  }
  return keys[0];
}

export function pick(doc: Record<string, unknown>, keys: readonly string[]): unknown {
  const lower = new Map(Object.entries(doc).map(([k, v]) => [k.toLowerCase(), v]));
  for (const k of keys) {
    const v = lower.get(k.toLowerCase());
    if (v !== undefined && v !== null && v !== '') return v;
  }
  return undefined;
}

export const str = (v: unknown) =>
  typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '';

export function list(v: unknown): string[] {
  if (Array.isArray(v))
    return v
      .map((x) => (typeof x === 'object' && x ? str(pick(x as Doc, ['name', 'title', 'label', 'url'])) : str(x)))
      .filter(Boolean);
  if (v && typeof v === 'object') return list(Object.values(v));
  if (typeof v === 'string') return v.split(/\n|,|•/).map((s) => s.trim()).filter(Boolean);
  return [];
}

function yearOf(v: unknown): string {
  if (typeof v === 'number') return v > 3000 ? String(new Date(v).getFullYear()) : String(v);
  if (v && typeof v === 'object' && 'seconds' in (v as object))
    return String(new Date(Number((v as { seconds: number }).seconds) * 1000).getFullYear());
  const m = str(v).match(/(19|20)\d{2}/);
  return m ? m[0] : str(v);
}

export const slugify = (s: string) =>
  s.toLowerCase().normalize('NFKD').replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '').slice(0, 60);

/**
 * Turns a stored image value into a usable URL: full URLs and /local paths as-is;
 * gs://bucket/path or a plain Storage path → Firebase Storage download URL.
 */
export function resolveImage(v: unknown, bucket?: string): string | undefined {
  const raw = Array.isArray(v)
    ? str(v.find((x) => str(x)) ?? '')
    : v && typeof v === 'object'
      ? str(pick(v as Doc, ['url', 'src', 'downloadURL', 'path']))
      : str(v);
  if (!raw) return undefined;
  if (/^(https?:)?\/\//.test(raw) || raw.startsWith('/') || raw.startsWith('data:image/')) return raw;
  let b = bucket;
  let path = raw;
  const gs = raw.match(/^gs:\/\/([^/]+)\/(.+)$/);
  if (gs) [, b, path] = gs;
  if (!b) return undefined;
  return `https://firebasestorage.googleapis.com/v0/b/${b}/o/${encodeURIComponent(path)}?alt=media`;
}

export function normaliseProject(doc: Doc, i: number, bucket?: string): Project {
  const P = (f: FieldName) => pick(doc, FIELDS[f]);
  const title = str(P('title')) || `Project ${i + 1}`;
  const images = list(P('gallery')).map((x) => resolveImage(x, bucket)).filter((x): x is string => !!x);
  const fullRaw = P('cover');
  const fullList = (Array.isArray(fullRaw) ? fullRaw : [fullRaw])
    .map((x) => resolveImage(x, bucket))
    .filter((x): x is string => !!x);
  const thumbImg = resolveImage(P('thumb'), bucket);
  const cover = fullList[0] || thumbImg || images[0];
  const color = str(P('color')) as Project['color'];
  const order = Number(P('order'));
  const summary = str(P('summary'));
  const challenge = str(P('challenge'));

  return {
    slug: slugify(str(P('slug')) || title || doc.id) || doc.id,
    client: str(P('client')),
    title,
    summary,
    year: yearOf(P('year')),
    role: str(P('role')) || 'Front-end Developer',
    tags: list(P('tags')),
    color: COLORS.includes(color) ? color : COLORS[i % 4],
    featured: Boolean(P('featured')),
    liveUrl: str(P('liveUrl')) || undefined,
    thumb: thumbImg || cover,
    cover,
    gallery: [...fullList.slice(1), ...images].filter((x, n, arr) => x !== cover && arr.indexOf(x) === n),
    challenge: challenge === summary ? '' : challenge,
    work: list(P('work')),
    result: str(P('result')),
    order: Number.isFinite(order) ? order : undefined,
  };
}

export function sortProjects(a: Project, b: Project) {
  if (a.order !== undefined || b.order !== undefined) return (a.order ?? 999) - (b.order ?? 999);
  return (Number(b.year) || 0) - (Number(a.year) || 0);
}

/** Normalise + sort + give every project a unique slug. */
export function normaliseAll(docs: Doc[], bucket?: string): Project[] {
  const seen = new Set<string>();
  return docs
    .map((d, i) => normaliseProject(d, i, bucket))
    .sort(sortProjects)
    .map((p) => {
      let slug = p.slug;
      for (let n = 2; seen.has(slug); n++) slug = `${p.slug}-${n}`;
      seen.add(slug);
      return { ...p, slug };
    });
}
