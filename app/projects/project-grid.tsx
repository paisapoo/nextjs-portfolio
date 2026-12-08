'use client';

import { useState } from 'react';
import type { Project } from '../_data/projects';
import ProjectCard from '../_components/project-card';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';

export default function ProjectGrid({
  projects,
  tags,
}: {
  projects: Project[];
  tags: string[];
}) {
  const [active, setActive] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const shown = active ? projects.filter((p) => p.tags.includes(active)) : projects;
  const chips = [null, ...tags];

  return (
    <section aria-label='Project list' className='mx-auto max-w-7xl px-6 pb-24 md:px-8'>
      <div role='group' aria-label='Filter by technology' className='mb-9 flex flex-wrap gap-2.5'>
        {chips.map((t) => {
          const on = active === t;
          return (
            <button
              key={t ?? 'all'}
              type='button'
              aria-pressed={on}
              onClick={() => setActive(t)}
              className={`min-h-11 rounded-full border-2 border-ink px-4.5 text-[15px] font-bold transition-all ${
                on ? 'bg-ink text-cream' : 'bg-white hover:-translate-y-0.5 hover:bg-sun'
              }`}
            >
              {t ?? 'All'}
            </button>
          );
        })}
      </div>

      <p className='sr-only' aria-live='polite'>
        Showing {shown.length} projects
      </p>

      <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,380px),1fr))] gap-6'>
        <AnimatePresence mode='popLayout' initial={false}>
          {shown.map((p) => (
            <motion.div
              key={p.slug}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.9 }}
              transition={{ type: 'spring', stiffness: 260, damping: 26 }}
            >
              <ProjectCard project={p} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
