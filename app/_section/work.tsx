import Link from 'next/link';
import { getFeaturedProjects } from '../_lib/projects';
import ProjectCard from '../_components/project-card';
import { Reveal } from '../_components/motion';
import SectionTitle from './section-title';

export default async function Work() {
  const featuredProjects = await getFeaturedProjects();
  return (
    <section id='work' className='mx-auto max-w-7xl px-6 py-16 md:px-8'>
      <SectionTitle
        title='Selected work'
        sub='A few projects I’m proud of.'
        action={
          <Link href='/projects' className='font-bold underline underline-offset-5 hover:text-tangerine'>
            See all projects →
          </Link>
        }
      />
      <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-6'>
        {featuredProjects.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.1}>
            <ProjectCard project={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
