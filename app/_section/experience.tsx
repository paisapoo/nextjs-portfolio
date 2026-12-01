import { education, jobs, process } from '../_data/profile';
import { Reveal } from '../_components/motion';

export default function Experience() {
  return (
    <section id='experience' className='mx-auto max-w-7xl px-6 py-16 md:px-8'>
      <div className='flex flex-wrap gap-6'>
        <Reveal className='min-w-0 flex-[999_1_560px] rounded-[28px] border-[2.5px] border-ink bg-white p-8 md:p-11'>
          <h2 className='font-display text-[clamp(34px,4vw,48px)] leading-[1.05] font-extrabold'>
            Where I’ve worked
          </h2>
          <ol className='mt-6'>
            {jobs.map((j, i) => (
              <li
                key={j.role}
                className={`flex flex-wrap gap-x-7 gap-y-1.5 border-t-2 border-ink pt-6 ${i < jobs.length - 1 ? 'pb-6' : ''}`}
              >
                <span className='flex-[0_0_140px]'>
                  <span className={`${j.color} inline-block rounded-full border-[1.8px] border-ink px-3 py-1 text-[13px] font-bold`}>
                    {j.years}
                  </span>
                </span>
                <div className='min-w-0 flex-[999_1_320px]'>
                  <h3 className='font-display text-2xl font-extrabold'>{j.role}</h3>
                  <p className='mt-0.5 font-medium'>{j.company}</p>
                  {j.points.length > 0 && (
                    <ul className='mt-3 flex list-disc flex-col gap-1.5 pl-5 text-base text-muted'>
                      {j.points.map((p) => (
                        <li key={p}>{p}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </Reveal>

        <div className='flex flex-[1_1_340px] flex-col gap-6'>
          <Reveal delay={0.1} className='rounded-[28px] border-[2.5px] border-ink bg-sun p-9'>
            <h2 className='font-display mb-5 text-[32px] leading-[1.05] font-extrabold'>Education</h2>
            <div className='flex flex-col gap-3.5'>
              {education.map((e) => (
                <div key={e.title} className='rounded-2xl border-2 border-ink bg-cream px-4.5 py-4'>
                  <p className='text-[13px] font-bold'>
                    {e.years} · GPA {e.gpa}
                  </p>
                  <p className='mt-1 leading-snug font-bold'>{e.title}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.2} className='rounded-[28px] border-[2.5px] border-ink bg-ink p-9 text-cream'>
            <h2 className='font-display mb-5 text-[28px] font-extrabold'>How I work</h2>
            <ol className='flex flex-col gap-4'>
              {process.map((p) => (
                <li key={p.no} className='flex gap-3.5'>
                  <span className={`font-display text-xl font-extrabold ${p.color}`}>{p.no}</span>
                  <span>
                    <strong>{p.title}</strong>
                    <br />
                    <span className='text-[15px] text-soft'>{p.body}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
