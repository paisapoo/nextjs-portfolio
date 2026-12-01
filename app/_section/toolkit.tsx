import { skills } from '../_data/profile';
import { Reveal } from '../_components/motion';

export default function Toolkit() {
  return (
    <section id='skills' className='mx-auto max-w-7xl px-6 pt-16 pb-24 md:px-8'>
      <h2 className='font-display mb-7 text-[clamp(36px,4.4vw,56px)] leading-[1.05] font-extrabold'>
        My toolkit
      </h2>
      <div className='flex flex-col gap-5'>
        {skills.map((g, gi) => (
          <Reveal key={g.group} delay={gi * 0.08} className='flex flex-wrap items-center gap-3'>
            <h3 className='flex-[0_0_120px] text-[15px] font-bold'>{g.group}</h3>
            <ul className='flex flex-wrap gap-3'>
              {g.items.map((s) => (
                <li
                  key={s}
                  className={`${g.color} rounded-full border-2 border-ink px-4.5 py-2.5 text-[15px] font-bold transition-transform hover:-translate-y-1 hover:rotate-2`}
                >
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
