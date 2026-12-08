import Image from 'next/image';
import Link from 'next/link';
import { getSiteContent } from '../_lib/site-content';
import { ArrowRight } from '../_components/icons';
import { HideOnScroll, Magnetic } from '../_components/motion';

const links = [
  { href: '/#services', label: 'Services' },
  { href: '/#about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#skills', label: 'Skills' },
];

export default async function SiteHeader() {
  const { profile } = await getSiteContent();
  return (
    <HideOnScroll>
    <header className='mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 md:px-8'>
      <Link href='/' aria-label={`${profile.name} — home`} className='inline-flex items-center gap-3 transition-transform hover:-rotate-3'>
        <Image src='/_assets/logo.svg' alt='' width={88} height={114} priority className='h-12 w-auto' />
        <span className='font-display hidden text-lg leading-tight font-extrabold sm:block'>
          {profile.name}
          <span className='block text-[13px] font-medium text-muted'>{profile.role}</span>
        </span>
      </Link>
      <nav aria-label='Main' className='order-3 flex w-full flex-wrap gap-x-5 gap-y-1 text-sm md:gap-x-7 md:text-[15px] font-medium md:order-none md:w-auto'>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className='hover:text-tangerine'>
            {l.label}
          </Link>
        ))}
      </nav>
      <Magnetic strength={0.2}>
      <a
        href={`mailto:${profile.email}`}
        className='inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-bold text-cream transition-transform hover:-translate-y-0.5'
      >
        Hire me <ArrowRight size={16} />
      </a>
      </Magnetic>
    </header>
    </HideOnScroll>
  );
}
