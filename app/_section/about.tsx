import { getSiteContent } from '../_lib/site-content';
import { yearsSince } from '../_data/site';
import { Smiley } from '../_components/icons';
import { CountUp, Parallax, ScrollScale, SpinOnScroll } from '../_components/motion';

export default async function About() {
  const { profile, about, jobs, skills } = await getSiteContent();
  const stats = [
    { label: 'Years on the web', value: yearsSince(profile.startedYear) },
    { label: 'Companies', value: jobs.length },
    { label: 'Tools in my kit', value: skills.reduce((n, s) => n + s.items.length, 0) },
  ];
  return (
    <section id='about' className='mx-auto max-w-7xl px-6 py-16 md:px-8'>
      <ScrollScale className='flex flex-wrap overflow-hidden rounded-[28px] border-[2.5px] border-ink'>
        <div className='relative flex min-h-90 flex-[1_1_420px] flex-col justify-between gap-8 bg-sun p-8 md:p-12'>
          <Parallax speed={30}>
          <p className='font-display text-[clamp(56px,7vw,104px)] leading-[0.9] font-extrabold whitespace-pre-line'>
            {about.hello}
          </p>
          </Parallax>
          {about.badge && (
            <p className='inline-flex -rotate-3 self-start rounded-[14px] border-2 border-ink bg-bubblegum px-4.5 py-2.5 font-bold'>
              {about.badge}
            </p>
          )}
          <SpinOnScroll degrees={50} className='absolute top-9 right-7 w-[110px] md:w-[140px]'>
            <Smiley className='w-full' />
          </SpinOnScroll>
        </div>
        <div className='min-w-0 flex-[999_1_480px] border-ink bg-bubblegum p-8 max-md:border-t-[2.5px] md:border-l-[2.5px] md:p-12'>
          <p className='mb-3 text-[13px] font-bold tracking-[0.12em]'>ABOUT ME</p>
          <h2 className='font-display text-[clamp(34px,4vw,52px)] leading-[1.05] font-extrabold'>
            {about.title}
          </h2>
          <p className='mt-5 max-w-xl text-lg whitespace-pre-line'>{about.body}</p>
          <dl className='mt-9 flex flex-wrap gap-x-12 gap-y-6'>
            {stats.map((s) => (
              <div key={s.label}>
                <dt className='text-sm font-medium'>{s.label}</dt>
                <dd className='font-display text-5xl leading-none font-extrabold'>
                  <CountUp value={s.value} />
                </dd>
              </div>
            ))}
          </dl>
          <a
            href='#experience'
            className='mt-9 inline-flex min-h-12 items-center gap-2.5 rounded-xl bg-ink px-5.5 font-bold text-cream hover:bg-muted'
          >
            My story →
          </a>
        </div>
      </ScrollScale>
    </section>
  );
}
