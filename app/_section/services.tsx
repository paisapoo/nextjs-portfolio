import { services } from '../_data/profile';
import { ServiceIcon } from '../_components/icons';
import { Reveal } from '../_components/motion';
import SectionTitle from './section-title';

export default function Services() {
  return (
    <section id='services' className='mx-auto max-w-7xl px-6 pt-26 pb-10 md:px-8'>
      <SectionTitle
        title='What I do'
        sub='From design file to live, responsive interface.'
        action={
          <a href='#experience' className='font-bold underline underline-offset-5 hover:text-tangerine'>
            How I’ve done it →
          </a>
        }
      />
      <div className='grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-5'>
        {services.map((s, i) => (
          <Reveal key={s.title} as='article' delay={i * 0.08}>
            <div
              className={`${s.color} h-full rounded-[22px] border-[2.5px] border-ink p-7 shadow-pop transition-transform duration-300 hover:-translate-y-1.5 hover:-rotate-1`}
            >
              <ServiceIcon name={s.icon} />
              <h3 className='font-display mt-4.5 mb-2 text-2xl font-extrabold'>{s.title}</h3>
              <p className='text-base'>{s.body}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
