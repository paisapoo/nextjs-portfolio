import Link from 'next/link';
import { profile } from '../_data/profile';
import { ArrowRight } from '../_components/icons';

const links = [
  { href: '/#services', label: 'Services' },
  { href: '/#about', label: 'About' },
  { href: '/projects', label: 'Projects' },
  { href: '/#experience', label: 'Experience' },
  { href: '/#skills', label: 'Skills' },
];

export default function SiteHeader() {
  return (
    <header className='mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-8 gap-y-4 px-6 py-5 md:px-8'>
      <Link href='/' className='font-display text-[22px] leading-none font-extrabold'>
        {profile.name}
        <span className='text-tangerine'>*</span>
      </Link>
      <nav aria-label='Main' className='order-3 flex w-full flex-wrap gap-x-5 gap-y-1 text-sm md:gap-x-7 md:text-[15px] font-medium md:order-none md:w-auto'>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className='hover:text-tangerine'>
            {l.label}
          </Link>
        ))}
      </nav>
      <a
        href={`mailto:${profile.email}`}
        className='inline-flex min-h-11 items-center gap-2 rounded-full bg-ink px-5 text-[15px] font-bold text-cream transition-transform hover:-translate-y-0.5'
      >
        Hire me <ArrowRight size={16} />
      </a>
    </header>
  );
}
