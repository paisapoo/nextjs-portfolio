import { getSiteContent } from '../_lib/site-content';
import { Reveal, Stagger, StaggerItem } from '../_components/motion';

export default async function Toolkit() {
  const { skills } = await getSiteContent();
  if (!skills.length) return null;
  return (
    <section id='skills' className='mx-auto max-w-7xl px-6 pt-16 pb-24 md:px-8'>
      <h2 className='font-display mb-7 text-[clamp(36px,4.4vw,56px)] leading-[1.05] font-extrabold'>
        My toolkit
      </h2>
      <div className='flex flex-col gap-5'>
        {skills.map((g, gi) => (
          <Reveal key={`${g.group}-${gi}`} delay={gi * 0.08} className='flex flex-wrap items-center gap-3'>
            <h3 className='flex-[0_0_120px] text-[15px] font-bold'>{g.group}</h3>
            <Stagger as='ul' gap={0.05} className='flex flex-wrap gap-3'>
              {g.items.map((s) => (
                <StaggerItem
                  as='li'
                  pop
                  key={s}
                  className={`${g.color} rounded-full border-2 border-ink px-4.5 py-2.5 text-[15px] font-bold transition-transform hover:-translate-y-1 hover:rotate-2`}
                >
                  {s}
                </StaggerItem>
              ))}
            </Stagger>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
