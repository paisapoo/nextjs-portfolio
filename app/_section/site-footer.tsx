import Image from 'next/image';
import Link from 'next/link';
import { getSiteContent } from '../_lib/site-content';

export default async function SiteFooter() {
  const { profile } = await getSiteContent();
  return (
    <footer className='bg-ink text-cream'>
      <div className='mx-auto flex max-w-7xl flex-wrap gap-x-16 gap-y-10 px-6 pt-14 pb-8 md:px-8'>
        <div className='flex-[999_1_280px]'>
          <Image src='/_assets/logo.svg' alt='' width={88} height={114} className='mb-4 h-16 w-auto' />
          <p className='font-display text-[28px] font-extrabold'>{profile.name}</p>
          <p className='mt-2 text-soft'>
            {profile.role} · Based in {profile.location}
          </p>
        </div>
        <nav aria-label='Footer' className='flex flex-[1_1_160px] flex-col gap-1.5 text-[15px]'>
          <span className='mb-1 font-bold'>Explore</span>
          <Link href='/projects' className='text-soft hover:text-sun'>Projects</Link>
          <Link href='/#experience' className='text-soft hover:text-sun'>Experience</Link>
          <Link href='/#skills' className='text-soft hover:text-sun'>Skills</Link>
        </nav>
        <div className='flex flex-[1_1_200px] flex-col gap-1.5 text-[15px]'>
          <span className='mb-1 font-bold'>Find me</span>
          <a href={profile.linkedin} target='_blank' rel='noreferrer' className='text-soft hover:text-sun'>LinkedIn ↗</a>
          <a href={`mailto:${profile.email}`} className='text-soft hover:text-sun'>{profile.email}</a>
          <a href={profile.website} className='text-soft hover:text-sun'>{profile.website.replace(/^https?:\/\//, '')}</a>
        </div>
      </div>
      <div className='mx-auto flex max-w-7xl flex-wrap justify-between gap-2 border-t border-muted px-6 pt-5 pb-8 text-[13px] text-[#BDB6AB] md:px-8'>
        <span>© {new Date().getFullYear()} {profile.fullName}</span>
        <span>Built with Next.js</span>
      </div>
    </footer>
  );
}
