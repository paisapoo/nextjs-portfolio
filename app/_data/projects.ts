// Projects shown on the home page (featured) and on /projects.
// TODO: replace every [placeholder] with your real project details.
// Images: put files in /public/_assets/projects/ and set `cover` / `gallery`
// to e.g. '/_assets/projects/my-project.png'.

export type Project = {
  slug: string;
  client: string;
  title: string;
  summary: string;
  year: string;
  role: string;
  tags: string[];
  color: 'bg-sun' | 'bg-bubblegum' | 'bg-tangerine' | 'bg-mint' | 'bg-white';
  featured?: boolean;
  liveUrl?: string;
  /** Small preview image for cards (Firebase: pre_img) */
  thumb?: string;
  /** Large image for the project detail page (Firebase: full_img) */
  cover?: string;
  gallery?: string[];
  challenge: string;
  work: string[];
  result: string;
  order?: number;
};

// Fallback data — used only when Firebase can't be reached or has no projects.
export const fallbackProjects: Project[] = [
  {
    slug: 'project-one',
    client: '[Client name]',
    title: '[Project title — one punchy line]',
    summary: '[What was the problem, what did you build, what changed?]',
    year: '[2025]',
    role: 'Front-end Developer',
    tags: ['WordPress', 'Custom blocks'],
    color: 'bg-sun',
    featured: true,
    liveUrl: undefined,
    challenge:
      '[What did the client need? What was hard about it — tight deadline, complex design, legacy code?]',
    work: [
      '[What you built — e.g. 12 custom Gutenberg blocks for the marketing team]',
      '[How you worked with design — e.g. matched the Figma file down to spacing tokens]',
      '[A technical decision you are proud of]',
    ],
    result:
      '[The outcome, ideally with a number — faster page load, fewer support tickets, launched on time]',
  },
  {
    slug: 'project-two',
    client: '[Client name]',
    title: '[Project title — one punchy line]',
    summary: '[What was the problem, what did you build, what changed?]',
    year: '[2024]',
    role: 'Front-end Developer',
    tags: ['React', 'Material-UI'],
    color: 'bg-bubblegum',
    featured: true,
    challenge: '[What did the client need?]',
    work: ['[What you built]', '[How you built it]'],
    result: '[The outcome]',
  },
  {
    slug: 'project-three',
    client: '[Client name]',
    title: '[Project title — one punchy line]',
    summary: '[One sentence summary]',
    year: '[2023]',
    role: 'Front-end Developer',
    tags: ['HubSpot', 'Sass'],
    color: 'bg-tangerine',
    challenge: '[What did the client need?]',
    work: ['[What you built]'],
    result: '[The outcome]',
  },
  {
    slug: 'project-four',
    client: '[Client name]',
    title: '[Project title — one punchy line]',
    summary: '[One sentence summary]',
    year: '[2019]',
    role: 'Junior Front-end Developer',
    tags: ['Bootstrap', 'jQuery'],
    color: 'bg-mint',
    challenge: '[What did the client need?]',
    work: ['[What you built]'],
    result: '[The outcome]',
  },
];

