import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '../_data/projects';

export default function ProjectCard({ project: p }: { project: Project }) {
  const img = p.thumb ?? p.cover;
  return (
    <Link
      href={`/projects/${p.slug}`}
      className={`${p.color} group flex h-full min-h-70 flex-wrap gap-6 rounded-3xl border-[2.5px] border-ink p-8 shadow-pop-lg transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none`}
    >
      <div className='flex min-w-0 flex-[999_1_220px] flex-col gap-3.5'>
        <span className='font-display flex justify-between gap-3 text-lg font-extrabold'>
          <span>{p.client}</span>
          <span className='text-sm font-bold'>{p.year}</span>
        </span>
        <strong className='font-display text-[32px] leading-[1.05] font-extrabold'>{p.title}</strong>
        {p.summary && <span className='line-clamp-3 text-base'>{p.summary}</span>}
        <span className='mt-auto flex flex-wrap gap-2'>
          {p.tags.map((t) => (
            <span key={t} className='rounded-full border-[1.8px] border-ink bg-cream px-3 py-1 text-[13px] font-bold'>
              {t}
            </span>
          ))}
        </span>
      </div>
      <div className='relative flex min-h-45 flex-[1_1_160px] items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-ink bg-cream p-3 text-center text-sm font-medium'>
        {img ? (
          <Image
            src={img}
            alt=''
            fill
            unoptimized={!img.startsWith('/')}
            sizes='(min-width: 768px) 25vw, 90vw'
            className='object-cover transition-transform duration-500 group-hover:scale-105'
          />
        ) : (
          '[Project screenshot]'
        )}
      </div>
    </Link>
  );
}
