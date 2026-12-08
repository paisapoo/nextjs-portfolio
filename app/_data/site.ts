// Shape of the editable site content (Firestore document `site/content`).
// Defaults below are used for anything not set in Firestore yet.

import {
  bandWords,
  education,
  jobs,
  process,
  profile,
  services,
  skills,
} from './profile';

// Listed literally so Tailwind generates these classes.
export const COLOR_OPTIONS = [
  { value: 'bg-sun', label: 'Yellow' },
  { value: 'bg-bubblegum', label: 'Pink' },
  { value: 'bg-tangerine', label: 'Orange' },
  { value: 'bg-mint', label: 'Mint' },
  { value: 'bg-white', label: 'White' },
] as const;
export type CardColor = (typeof COLOR_OPTIONS)[number]['value'];

export const ICON_OPTIONS = [
  { value: 'screens', label: 'Screens' },
  { value: 'blocks', label: 'Blocks' },
  { value: 'code', label: 'Code' },
  { value: 'team', label: 'Team' },
] as const;

export type SiteContent = {
  profile: {
    name: string;
    fullName: string;
    role: string;
    location: string;
    email: string;
    phone: string;
    linkedin: string;
    website: string;
    cvUrl: string;
    startedYear: number;
    openToWork: boolean;
    openToWorkText: string;
  };
  hero: { headline: string; highlight: string; intro: string };
  about: { hello: string; badge: string; title: string; body: string };
  bandWords: string[];
  services: { title: string; body: string; color: string; icon: string }[];
  jobs: { years: string; role: string; company: string; color: string; points: string[] }[];
  education: { years: string; gpa: string; title: string }[];
  process: { title: string; body: string }[];
  skills: { group: string; color: string; items: string[] }[];
};

export const defaultContent: SiteContent = {
  profile: {
    name: profile.name,
    fullName: profile.fullName,
    role: profile.role,
    location: profile.location,
    email: profile.email,
    phone: profile.phone,
    linkedin: profile.linkedin,
    website: profile.website,
    cvUrl: profile.cvUrl,
    startedYear: profile.startedYear,
    openToWork: true,
    openToWorkText: 'Open to Front-end UI roles',
  },
  hero: {
    headline: 'Pixel-perfect UIs that make people',
    highlight: 'smile.',
    intro:
      'Hi, I’m Pai — a Front-end Developer based in Thailand. I turn designs into fast, fully responsive websites and web apps, and I care about every pixel in the UI.',
  },
  about: {
    hello: 'Hi,\nI’m\nPai.',
    badge: 'Proud trans woman in tech',
    title: 'A developer built on curiosity.',
    body: 'I’m a transgender Front-end developer who loves the UI side of the web. I bring an open mind, a habit of learning new things fast, and the care to help a team grow — not just ship tickets.',
  },
  bandWords: [...bandWords],
  services: services.map((s) => ({ ...s })),
  jobs: jobs.map((j) => ({ ...j, points: [...j.points] })),
  education: education.map((e) => ({ ...e })),
  process: process.map(({ title, body }) => ({ title, body })),
  skills: skills.map((s) => ({ ...s, items: [...s.items] })),
};

/** Fill anything missing/empty in `data` from the defaults (one level deep for objects). */
export function withDefaults(data: Partial<SiteContent> | null | undefined): SiteContent {
  const d = data ?? {};
  const obj = <T extends object>(def: T, v: unknown): T =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? (Object.fromEntries(
          Object.entries(def).map(([k, dv]) => {
            const x = (v as Record<string, unknown>)[k];
            return [k, x === undefined || x === null || x === '' ? dv : x];
          })
        ) as T)
      : def;
  const arr = <T,>(def: T[], v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : def);
  return {
    profile: obj(defaultContent.profile, d.profile),
    hero: obj(defaultContent.hero, d.hero),
    about: obj(defaultContent.about, d.about),
    bandWords: arr(defaultContent.bandWords, d.bandWords),
    services: arr(defaultContent.services, d.services),
    jobs: arr(defaultContent.jobs, d.jobs),
    education: arr(defaultContent.education, d.education),
    process: arr(defaultContent.process, d.process),
    skills: arr(defaultContent.skills, d.skills),
  };
}

export const yearsSince = (year: number) => Math.max(0, new Date().getFullYear() - Number(year || 0));
export const phoneHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`;
