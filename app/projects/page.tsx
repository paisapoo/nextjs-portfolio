import type { Metadata } from 'next';
import SiteHeader from '../_section/site-header';
import SiteFooter from '../_section/site-footer';
import Contact from '../_section/contact';
import { Sparkle } from '../_components/icons';
import { Parallax } from '../_components/motion';
import { getProjects, tagsOf } from '../_lib/projects';
import ProjectGrid from './project-grid';

export const metadata: Metadata = {
  title: 'Projects — Pai Sapoo',
  description: 'Websites, web apps and WordPress builds by Front-end developer Pai Sapoo.',
};

export const revalidate = 3600; // keep in sync with REVALIDATE

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <div className='overflow-x-clip'>
      <SiteHeader />
      <main>
        <section className='relative mx-auto max-w-7xl px-6 pt-12 pb-10 md:px-8 md:pt-16'>
          <Parallax speed={-30} className='absolute top-6 right-8 hidden w-14 md:block'>
            <Sparkle className='w-full' color='#FF8AD8' />
          </Parallax>
          <p className='mb-5 inline-flex rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold'>
            {projects.length} projects · 2016 — now
          </p>
          <h1 className='font-display max-w-4xl text-[clamp(44px,6.5vw,88px)] leading-[0.98] font-extrabold'>
            Things I’ve{' '}
            <span className='inline-block -rotate-2 rounded-[18px] bg-bubblegum px-3.5'>built.</span>
          </h1>
          <p className='mt-6 max-w-xl text-xl text-muted'>
            Responsive websites, web apps and custom WordPress builds — each one
            turned from a design file into something real people use.
          </p>
        </section>
        <ProjectGrid projects={projects} tags={tagsOf(projects)} />
        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
