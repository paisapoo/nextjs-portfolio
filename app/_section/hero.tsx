import Image from 'next/image';
import { profile, yearsOnWeb } from '../_data/profile';
import { ArrowRight, Burst, Dashes, Sparkle } from '../_components/icons';
import { Parallax, Reveal } from '../_components/motion';

export default function Hero() {
  return (
    <section
      id='top'
      className='mx-auto flex max-w-7xl flex-wrap items-center gap-12 px-6 pt-10 pb-20 md:px-8'
    >
      <Reveal className='min-w-0 flex-[999_1_520px]'>
        <p className='mb-6 inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold'>
          <span aria-hidden='true' className='size-2.5 rounded-full bg-green-600' />
          Open to Front-end UI roles
        </p>
        <h1 className='font-display text-[clamp(48px,7vw,96px)] leading-[0.98] font-extrabold'>
          Pixel-perfect UIs that make people{' '}
          <span className='inline-block -rotate-2 rounded-[18px] bg-sun px-3.5'>
            smile.
          </span>
        </h1>
        <p className='mt-8 max-w-xl text-xl text-muted'>
          Hi, I’m Pai — a {profile.role} based in {profile.location}. I turn
          designs into fast, fully responsive websites and web apps, and I care
          about every pixel in the UI.
        </p>
        <div className='mt-9 flex flex-wrap items-center gap-x-5 gap-y-3.5'>
          <a
            href='#work'
            className='inline-flex min-h-13 items-center gap-2.5 rounded-[14px] border-2 border-ink bg-sun px-6 font-bold shadow-pop-sm transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none'
          >
            See my work <ArrowRight />
          </a>
          <a
            href={profile.cvUrl}
            className='inline-flex min-h-13 items-center rounded-[14px] border-2 border-ink bg-white px-5.5 font-bold hover:bg-cream'
          >
            Download CV
          </a>
          <span className='text-sm leading-snug text-muted'>
            <strong className='text-lg text-ink'>{yearsOnWeb} years</strong>
            <br />
            building for the web
          </span>
        </div>
      </Reveal>

      <div className='relative mx-auto mt-10 w-full max-w-[500px] flex-[1_1_380px] md:mt-0'>
        <Parallax speed={-35} className='absolute -top-5 -left-2.5 z-10 w-20 md:w-[120px]'>
          <Burst className='w-full' />
        </Parallax>
        <Parallax speed={60} className='absolute top-[46%] -left-3 z-10 w-8 md:-left-10 md:w-10'>
          <Sparkle className='w-full' />
        </Parallax>
        <Parallax speed={-30} className='absolute top-2 right-2 z-10 w-12 md:w-16'>
          <Dashes className='w-full' />
        </Parallax>

        <Parallax speed={20}>
          <div className='flex aspect-[400/470] items-end justify-center overflow-hidden rounded-t-[240px] rounded-b-[36px] border-[2.5px] border-ink bg-tangerine'>
            <Image
              src='/_assets/pai.png'
              alt='Portrait of Pai Sapoo in a white shirt'
              width={400}
              height={453}
              priority
              className='block h-auto w-full'
            />
          </div>
        </Parallax>

        <Parallax speed={45} className='absolute right-[-6px] bottom-16 z-10 md:right-[-14px]'>
          <p className='font-display flex size-26 -rotate-10 md:size-32 items-center justify-center rounded-full border-[2.5px] border-ink bg-white text-center text-base leading-[1.05] md:text-[19px] font-extrabold'>
            Design.
            <br />
            Code.
            <br />
            Ship.
          </p>
        </Parallax>
      </div>
    </section>
  );
}
