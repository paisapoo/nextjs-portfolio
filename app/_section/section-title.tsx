import type { ReactNode } from 'react';

export default function SectionTitle({
  title,
  sub,
  action,
}: {
  title: string;
  sub?: string;
  action?: ReactNode;
}) {
  return (
    <div className='mb-9 flex flex-wrap items-end justify-between gap-4'>
      <div>
        <h2 className='font-display text-[clamp(36px,4.4vw,56px)] leading-[1.05] font-extrabold'>
          {title}
        </h2>
        {sub && <p className='mt-2.5 text-muted'>{sub}</p>}
      </div>
      {action}
    </div>
  );
}
