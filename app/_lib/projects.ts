import { cache } from 'react';
import { fallbackProjects, type Project } from '../_data/projects';
import { firestoreCollection, realtimeList } from './firebase';
import { PROJECTS_COLLECTION, normaliseAll } from './project-schema';

/**
 * Loads projects from Firebase (server side) and normalises them to the site's
 * Project shape. Tries Firestore first, then Realtime Database, under a few
 * common names. Falls back to app/_data/projects.ts if nothing is found.
 */

const NAMES = [PROJECTS_COLLECTION, 'projects', 'project', 'Project'];

export const getProjects = cache(async (): Promise<Project[]> => {
  const bucket = process.env.STORAGE_BUCKET;
  for (const [label, load] of [
    ['Firestore', firestoreCollection],
    ['Realtime Database', realtimeList],
  ] as const) {
    for (const name of NAMES) {
      const docs = await load(name);
      if (docs?.length) {
        const items = normaliseAll(docs, bucket);
        if (process.env.NODE_ENV !== 'production') {
          console.info(`[projects] ${items.length} loaded from ${label} “${name}”`);
        }
        return items;
      }
    }
  }
  if (process.env.NODE_ENV !== 'production') {
    console.warn('[projects] Firebase returned nothing — using app/_data/projects.ts fallback');
  }
  return fallbackProjects;
});

export async function getFeaturedProjects(limit = 2) {
  const all = await getProjects();
  const featured = all.filter((p) => p.featured);
  return (featured.length ? featured : all).slice(0, limit);
}

export async function getProject(slug: string) {
  return (await getProjects()).find((p) => p.slug === slug);
}

export function tagsOf(projects: Project[]) {
  return Array.from(new Set(projects.flatMap((p) => p.tags))).sort((a, b) => a.localeCompare(b));
}
