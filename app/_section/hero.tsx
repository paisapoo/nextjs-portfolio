import Image from 'next/image';
import { getSiteContent } from '../_lib/site-content';
import { yearsSince } from '../_data/site';
import { ArrowRight, Burst, Dashes, Sparkle } from '../_components/icons';
import {
  HeroDrift,
  Magnetic,
  Parallax,
  Reveal,
  Stagger,
  StaggerItem,
} from '../_components/motion';

export default async function Hero() {
  const { profile, hero } = await getSiteContent();
  const yearsOnWeb = yearsSince(profile.startedYear);
  return (
    <section
      id='top'
      className='mx-auto flex max-w-7xl flex-wrap items-center gap-12 px-6 pt-10 pb-20 md:px-8'
    >
      <HeroDrift className='min-w-0 flex-[999_1_520px]'>
        <Stagger onLoad gap={0.12}>
          {profile.openToWork && (
          <StaggerItem>
            <p className='mb-6 inline-flex items-center gap-2.5 rounded-full border-2 border-ink bg-white px-4 py-2 text-sm font-bold'>
              <span aria-hidden='true' className='relative flex size-2.5'>
                <span className='absolute inline-flex size-full animate-ping rounded-full bg-green-500 opacity-60 motion-reduce:hidden' />
                <span className='relative inline-flex size-2.5 rounded-full bg-green-600' />
              </span>
              {profile.openToWorkText}
            </p>
          </StaggerItem>
          )}
          <StaggerItem>
            <h1 className='font-display text-[clamp(48px,7vw,96px)] leading-[0.98] font-extrabold'>
              {hero.headline}{' '}
              {hero.highlight && (
                <span className='inline-block -rotate-2 rounded-[18px] bg-sun px-3.5 transition-transform duration-300 hover:rotate-2'>
                  {hero.highlight}
                </span>
              )}
            </h1>
          </StaggerItem>
          <StaggerItem>
            <p className='mt-8 max-w-xl text-xl whitespace-pre-line text-muted'>{hero.intro}</p>
          </StaggerItem>
          <StaggerItem className='mt-9 flex flex-wrap items-center gap-x-5 gap-y-3.5'>
            <Magnetic>
              <a
                href='#work'
                className='inline-flex min-h-13 items-center gap-2.5 rounded-[14px] border-2 border-ink bg-sun px-6 font-bold shadow-pop-sm transition-shadow hover:shadow-none'
              >
                See my work <ArrowRight />
              </a>
            </Magnetic>
            {profile.cvUrl && (
            <a
              href={profile.cvUrl}
              className='inline-flex min-h-13 items-center rounded-[14px] border-2 border-ink bg-white px-5.5 font-bold hover:bg-cream'
            >
              Download CV
            </a>
            )}
            <span className='text-sm leading-snug text-muted'>
              <strong className='text-lg text-ink'>{yearsOnWeb} years</strong>
              <br />
              building for the web
            </span>
          </StaggerItem>
        </Stagger>
      </HeroDrift>

      <Reveal from='pop' delay={0.25} className='relative mx-auto mt-10 w-full max-w-[500px] flex-[1_1_380px] md:mt-0'>
        <Parallax speed={-35} rotate={25} className='absolute -top-5 -left-2.5 z-10 w-20 md:w-[120px]'>
          <Burst className='w-full' />
        </Parallax>
        <Parallax speed={60} rotate={45} className='absolute top-[46%] -left-3 z-10 w-8 md:-left-10 md:w-10'>
          <Sparkle className='w-full' />
        </Parallax>
        <Parallax speed={-30} className='absolute top-2 right-2 z-10 w-12 md:w-16'>
          <Dashes className='w-full' />
        </Parallax>

        <Parallax speed={20}>
          <div className='flex aspect-[400/470] items-end justify-center overflow-hidden rounded-t-[240px] rounded-b-[36px] border-[2.5px] border-ink bg-tangerine'>
            <Parallax speed={-18}>
              {/* Pixel-art portrait: unoptimized + pixelated keeps the pixels crisp */}
              <Image
                src='/_assets/pai-pixel.png'
                alt={`Pixel-art portrait of ${profile.name}`}
                width={576}
                height={656}
                priority
                unoptimized
                className='block h-auto w-full scale-[1.06] [image-rendering:pixelated]'
              />
            </Parallax>
          </div>
        </Parallax>

        <Parallax speed={45} rotate={-15} className='absolute right-[-6px] bottom-16 z-10 md:right-[-14px]'>
          <p className='font-display flex size-26 -rotate-10 items-center justify-center rounded-full border-[2.5px] border-ink bg-white text-center text-base leading-[1.05] font-extrabold md:size-32 md:text-[19px]'>
            Design.
            <br />
            Code.
            <br />
            Ship.
          </p>
        </Parallax>
      </Reveal>
    </section>
  );
}
