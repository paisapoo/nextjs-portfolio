// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: 'Pai Sapoo',
  fullName: 'Sasirinkorn Sapoo',
  role: 'Front-end Developer',
  location: 'Thailand',
  email: 'paisapoo@gmail.com',
  phone: '+66 62 256 3446',
  phoneHref: 'tel:+66622563446',
  linkedin: 'https://www.linkedin.com/in/pai-sapoo-4b0411155/',
  website: 'https://paisapoo.me',
  // TODO: put your CV in /public and update this path
  cvUrl: '/cv.pdf',
  startedYear: 2016,
};

export const yearsOnWeb = new Date().getFullYear() - profile.startedYear;

export const services = [
  {
    title: 'Responsive UI',
    body: 'Websites and web apps that look right on every screen — HTML, CSS, JavaScript.',
    color: 'bg-sun',
    icon: 'screens',
  },
  {
    title: 'WordPress blocks',
    body: 'Custom Gutenberg blocks editors love to use, plus HubSpot pages.',
    color: 'bg-bubblegum',
    icon: 'blocks',
  },
  {
    title: 'Design to code',
    body: 'Figma and Zeplin files built to match the designer’s intent, detail for detail.',
    color: 'bg-white',
    icon: 'code',
  },
  {
    title: 'UI/UX support',
    body: 'Helping design teams spot technical pitfalls early, in agile sprints.',
    color: 'bg-tangerine',
    icon: 'team',
  },
] as const;

export const jobs = [
  {
    years: '2020 — Now',
    role: 'Front-end Developer',
    company: 'THIS IS! Digital Media Group GmbH · IT services & consulting',
    color: 'bg-tangerine',
    points: [
      'Build fully responsive websites and web apps from design references (HTML, CSS, JavaScript).',
      'Work with web designers to match the visual design intent.',
      'Support the UI/UX team in avoiding technical pitfalls.',
      'Develop custom WordPress blocks, in an agile team.',
    ],
  },
  {
    years: '2017 — 2020',
    role: 'Junior Front-end Developer',
    company: 'X2Globalmedia',
    color: 'bg-bubblegum',
    points: [],
  },
  {
    years: '2016 — 2017',
    role: 'Webmaster',
    company: 'Bikky, Chiang Mai',
    color: 'bg-sun',
    points: [],
  },
];

export const education = [
  {
    years: '2012 — 2015',
    gpa: '3.26',
    title: 'Bachelor of Business Administration — Computer Information Systems',
  },
  {
    years: '2009 — 2011',
    gpa: '3.59',
    title: 'Phrae Vocational College — Computer Business',
  },
];

export const process = [
  { no: '01', title: 'Read the design', body: 'Ask the right questions early.', color: 'text-sun' },
  { no: '02', title: 'Build it right', body: 'Clean, reusable, responsive code.', color: 'text-bubblegum' },
  { no: '03', title: 'Ship & support', body: 'Launch, test, keep improving.', color: 'text-tangerine' },
];

export const skills = [
  { group: 'Code', color: 'bg-sun', items: ['HTML', 'CSS', 'Sass', 'JavaScript', 'jQuery', 'React', 'Git'] },
  { group: 'UI & CMS', color: 'bg-bubblegum', items: ['WordPress', 'HubSpot', 'Material-UI', 'Ant Design', 'Bootstrap'] },
  { group: 'Design & team', color: 'bg-white', items: ['Figma', 'Zeplin', 'Photoshop', 'ClickUp', 'Jira'] },
];

export const toolCount = skills.reduce((n, s) => n + s.items.length, 0);

export const bandWords = ['HTML', 'CSS / Sass', 'JavaScript', 'React', 'WordPress', 'Figma', 'HubSpot', 'Material-UI'];
