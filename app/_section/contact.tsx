import { profile } from '../_data/profile';
import { ArrowRight, Sparkle } from '../_components/icons';
import { Parallax } from '../_components/motion';

export default function Contact() {
  return (
    <section id='contact' className='relative overflow-hidden border-y-[2.5px] border-ink bg-tangerine'>
      <Parallax speed={20} className='pointer-events-none absolute right-[4%] bottom-8 hidden w-12 md:block'>
        <Sparkle className='w-full' color='#FFF8EE' />
      </Parallax>
      <div className='mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-8 px-6 py-18 md:px-8'>
        <h2 className='font-display flex-[999_1_520px] text-[clamp(40px,5.4vw,72px)] leading-none font-extrabold'>
          Let’s build something you’ll be{' '}
          <span className='underline decoration-[6px] underline-offset-[10px]'>proud of.</span>
        </h2>
        <div className='flex flex-[1_1_280px] flex-col items-start gap-3'>
          <a
            href={`mailto:${profile.email}`}
            className='inline-flex min-h-14 items-center gap-2.5 rounded-[14px] bg-ink px-7 text-lg font-bold text-cream transition-transform hover:-translate-y-0.5'
          >
            {profile.email} <ArrowRight />
          </a>
          <a href={profile.phoneHref} className='font-medium underline-offset-4 hover:underline'>
            or call {profile.phone}
          </a>
        </div>
      </div>
    </section>
  );
}
