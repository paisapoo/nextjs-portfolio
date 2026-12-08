import type { Metadata } from 'next';
import localFont from 'next/font/local';

import './globals.css';
import { ScrollProgress } from './_components/motion';

// Self-hosted variable fonts (public/_fonts) — no build-time network needed.
const bricolage = localFont({
  src: '../public/_fonts/Bricolage_Grotesque/BricolageGrotesque-Variable.woff2',
  weight: '200 800',
  variable: '--font-bricolage',
  display: 'swap',
});

const dmSans = localFont({
  src: '../public/_fonts/DM_Sans/DMSans-Variable.woff2',
  weight: '100 1000',
  variable: '--font-dm-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://paisapoo.me'),
  title: 'Pai Sapoo — Front-end Developer',
  description:
    'Pai Sapoo is a Front-end developer in Thailand building pixel-perfect, fully responsive websites and web apps.',
  openGraph: {
    title: 'Pai Sapoo — Front-end Developer',
    description: 'Pixel-perfect UIs that make people smile.',
    url: 'https://paisapoo.me',
    images: ['/_assets/pai.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='en' className={`${bricolage.variable} ${dmSans.variable}`}>
      <body className='bg-cream font-sans text-[17px] leading-relaxed text-ink antialiased'>
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
