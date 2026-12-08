import { Fragment } from 'react';
import { getSiteContent } from '../_lib/site-content';
import { ScrollMarquee } from '../_components/motion';

const stars = ['text-sun', 'text-bubblegum', 'text-tangerine'];

export default async function SkillBand() {
  const { bandWords } = await getSiteContent();
  if (!bandWords.length) return null;
  // Repeat the words so the row is always wider than the screen while it slides.
  const words = [...bandWords, ...bandWords, ...bandWords];
  return (
    <div className='-mx-5 -rotate-[1.2deg] bg-ink py-4 text-cream'>
      <ScrollMarquee distance={35}>
        <p className='font-display flex items-center gap-8 pr-8 text-[22px] font-bold whitespace-nowrap'>
          {words.map((w, i) => (
            <Fragment key={i}>
              <span aria-hidden={i >= bandWords.length ? true : undefined}>{w}</span>
              <span aria-hidden='true' className={stars[i % stars.length]}>
                ✦
              </span>
            </Fragment>
          ))}
        </p>
      </ScrollMarquee>
    </div>
  );
}
