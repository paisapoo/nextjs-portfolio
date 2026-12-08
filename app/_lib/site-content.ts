import { cache } from 'react';
import { withDefaults, type SiteContent } from '../_data/site';
import { firestoreDoc } from './firebase';

export const SITE_DOC = { collection: 'site', id: 'content' } as const;

/** Editable site content from Firestore `site/content`, merged over the defaults. */
export const getSiteContent = cache(async (): Promise<SiteContent> => {
  const doc = await firestoreDoc(SITE_DOC.collection, SITE_DOC.id);
  return withDefaults(doc as Partial<SiteContent> | null);
});
