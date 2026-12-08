import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import SiteHeader from '../../_section/site-header';
import SiteFooter from '../../_section/site-footer';
import Contact from '../../_section/contact';
import { ArrowRight, Burst } from '../../_components/icons';
import { Parallax, Reveal, ScrollScale } from '../../_components/motion';
import { getProject, getProjects } from '../../_lib/projects';

type Props = { params: Promise<{ slug: string }> };

// New projects added in Firebase get their page on first visit.
export const dynamicParams = true;
export const revalidate = 3600;

export async function generateStaticParams() {
  return (await getProjects()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) return {};
  return {
    title: `${p.title} — Pai Sapoo`,
    description: p.summary,
    openGraph: p.cover ? { images: [p.cover] } : undefined,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = await getProject(slug);
  if (!p) notFound();
  const projects = await getProjects();

  const index = projects.findIndex((x) => x.slug === p.slug);
  const next = projects[(index + 1) % projects.length];
  const gallery = p.gallery ?? [];
  const facts = [
    { label: 'Client', value: p.client },
    { label: 'Year', value: p.year },
    { label: 'My role', value: p.role },
    { label: 'Stack', value: p.tags.join(', ') },
  ].filter((f) => f.value);
  const remote = (src?: string) => !!src && !src.startsWith('/');

  return (
    <div className='overflow-x-clip'>
      <SiteHeader />
      <main>
        <section className='mx-auto max-w-7xl px-6 pt-8 md:px-8'>
          <Link href='/projects' className='inline-flex min-h-11 items-center gap-2 font-bold hover:text-tangerine'>
            <ArrowRight className='rotate-180' /> All projects
          </Link>
        </section>

        {/* Hero */}
        <section className='mx-auto max-w-7xl px-6 pt-6 pb-12 md:px-8'>
          <div className={`${p.color} relative overflow-hidden rounded-[32px] border-[2.5px] border-ink p-8 md:p-14`}>
            <Parallax speed={-40} className='absolute -top-4 right-6 hidden w-28 md:block'>
              <Burst className='w-full' />
            </Parallax>
            {p.client && <p className='font-display text-lg font-extrabold'>{p.client}</p>}
            <h1 className='font-display mt-3 max-w-4xl text-[clamp(40px,6vw,80px)] leading-[0.98] font-extrabold'>
              {p.title}
            </h1>
            {p.summary && <p className='mt-6 max-w-2xl text-xl whitespace-pre-line'>{p.summary}</p>}
            {p.liveUrl && (
              <a
                href={p.liveUrl}
                target='_blank'
                rel='noreferrer'
                className='mt-8 inline-flex min-h-13 items-center gap-2.5 rounded-[14px] bg-ink px-6 font-bold text-cream hover:-translate-y-0.5'
              >
                Visit live site <ArrowRight />
              </a>
            )}
          </div>
        </section>

        {/* Facts */}
        <section className='mx-auto max-w-7xl px-6 md:px-8'>
          <dl className='grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] overflow-hidden rounded-3xl border-[2.5px] border-ink bg-white'>
            {facts.map((f, i) => (
              <div
                key={f.label}
                className={`p-6 ${i > 0 ? 'border-ink max-sm:border-t-2 sm:border-l-2' : ''}`}
              >
                <dt className='text-sm font-medium text-muted'>{f.label}</dt>
                <dd className='font-display mt-1 text-xl font-extrabold'>{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* Cover */}
        {p.cover && (
        <section className='mx-auto max-w-7xl px-6 py-12 md:px-8'>
          {/* full_img — shown at its natural proportions (works for tall full-page screenshots) */}
          <ScrollScale from={0.88} className='overflow-hidden rounded-[28px] border-[2.5px] border-ink bg-white'>
            <Image
              src={p.cover}
              alt={`${p.title} — full design`}
              width={1600}
              height={1000}
              priority
              unoptimized={remote(p.cover)}
              sizes='(min-width: 1280px) 1216px, 100vw'
              className='block h-auto w-full'
            />
          </ScrollScale>
        </section>
        )}

        {/* Story */}
        {(p.challenge || p.work.length > 0) && (
        <section className='mx-auto flex max-w-7xl flex-wrap gap-x-16 gap-y-10 px-6 py-8 md:px-8'>
          {p.challenge && (
          <Reveal className='min-w-0 flex-[1_1_320px]'>
            <h2 className='font-display text-[clamp(30px,3.4vw,44px)] leading-[1.05] font-extrabold'>The challenge</h2>
            <p className='mt-4 text-lg whitespace-pre-line text-muted'>{p.challenge}</p>
          </Reveal>
          )}
          {p.work.length > 0 && (
          <Reveal delay={0.1} className='min-w-0 flex-[999_1_480px]'>
            <h2 className='font-display text-[clamp(30px,3.4vw,44px)] leading-[1.05] font-extrabold'>What I did</h2>
            <ol className='mt-5 flex flex-col gap-4'>
              {p.work.map((w, i) => (
                <li key={i} className='flex gap-4 rounded-2xl border-2 border-ink bg-white p-5'>
                  <span className='font-display text-xl font-extrabold text-tangerine'>
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className='text-[17px]'>{w}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          )}
        </section>
        )}

        {/* Result */}
        {p.result && (
        <section className='mx-auto max-w-7xl px-6 py-12 md:px-8'>
          <Reveal className='rounded-[28px] border-[2.5px] border-ink bg-ink p-8 text-cream md:p-12'>
            <p className='text-[13px] font-bold tracking-[0.12em] text-sun'>THE RESULT</p>
            <p className='font-display mt-3 max-w-4xl text-[clamp(26px,3vw,40px)] leading-[1.15] font-extrabold'>
              {p.result}
            </p>
          </Reveal>
        </section>
        )}

        {/* Gallery */}
        {gallery.length > 0 && (
        <section className='mx-auto max-w-7xl px-6 pb-12 md:px-8'>
          <div className='grid grid-cols-[repeat(auto-fit,minmax(min(100%,320px),1fr))] gap-6'>
            {gallery.map((src, i) => (
              <Reveal
                key={src}
                delay={i * 0.1}
                className='relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-3xl border-[2.5px] border-ink bg-white text-center text-sm font-medium'
              >
                <Image src={src} alt={`${p.title} — screen ${i + 1}`} fill unoptimized={remote(src)} sizes='(min-width: 768px) 50vw, 100vw' className='object-cover' />
              </Reveal>
            ))}
          </div>
        </section>
        )}

        {/* Next */}
        <section className='mx-auto max-w-7xl px-6 pb-20 md:px-8'>
          <Link
            href={`/projects/${next.slug}`}
            className={`${next.color} group flex flex-wrap items-center justify-between gap-6 rounded-[28px] border-[2.5px] border-ink p-8 shadow-pop-lg transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none md:p-10`}
          >
            <span>
              <span className='block text-sm font-bold'>Next project</span>
              <span className='font-display mt-1 block text-[clamp(26px,3vw,40px)] leading-[1.05] font-extrabold'>
                {next.title}
              </span>
            </span>
            <span className='flex size-16 items-center justify-center rounded-full border-[2.5px] border-ink bg-cream transition-transform group-hover:translate-x-1'>
              <ArrowRight size={26} />
            </span>
          </Link>
        </section>

        <Contact />
      </main>
      <SiteFooter />
    </div>
  );
}
