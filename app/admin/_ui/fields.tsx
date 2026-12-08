'use client';

import { useId, type ReactNode } from 'react';

const base =
  'w-full rounded-xl border-2 border-ink bg-white px-3.5 py-2.5 text-[15px] outline-none transition-shadow focus:shadow-pop-sm';

type Common = { label: string; hint?: string; className?: string };

function Wrap({ id, label, hint, className, children }: Common & { id: string; children: ReactNode }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className ?? ''}`}>
      <label htmlFor={id} className='text-sm font-bold'>
        {label}
      </label>
      {children}
      {hint && <p className='text-[13px] text-muted'>{hint}</p>}
    </div>
  );
}

export function TextField({
  value,
  onChange,
  type = 'text',
  placeholder,
  ...c
}: Common & { value: string | number; onChange: (v: string) => void; type?: string; placeholder?: string }) {
  const id = useId();
  return (
    <Wrap id={id} {...c}>
      <input id={id} type={type} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={`${base} min-h-11`} />
    </Wrap>
  );
}

export function TextArea({
  value,
  onChange,
  rows = 4,
  placeholder,
  ...c
}: Common & { value: string; onChange: (v: string) => void; rows?: number; placeholder?: string }) {
  const id = useId();
  return (
    <Wrap id={id} {...c}>
      <textarea id={id} rows={rows} value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className={`${base} resize-y leading-relaxed`} />
    </Wrap>
  );
}

export function Select({
  value,
  onChange,
  options,
  ...c
}: Common & { value: string; onChange: (v: string) => void; options: readonly { value: string; label: string }[] }) {
  const id = useId();
  return (
    <Wrap id={id} {...c}>
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={`${base} min-h-11`}>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </Wrap>
  );
}

export function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className='inline-flex min-h-11 cursor-pointer items-center gap-3 text-sm font-bold'>
      <input type='checkbox' checked={checked} onChange={(e) => onChange(e.target.checked)} className='peer sr-only' />
      <span
        aria-hidden='true'
        className='relative h-7 w-12 rounded-full border-2 border-ink bg-white transition-colors peer-checked:bg-tangerine peer-focus-visible:outline-3 peer-focus-visible:outline-tangerine after:absolute after:top-0.5 after:left-0.5 after:size-5 after:rounded-full after:bg-ink after:transition-transform peer-checked:after:translate-x-5'
      />
      {label}
    </label>
  );
}

export function Button({
  children,
  onClick,
  variant = 'primary',
  type = 'button',
  disabled,
  className,
  ...rest
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  type?: 'button' | 'submit';
  disabled?: boolean;
  className?: string;
  'aria-label'?: string;
}) {
  const styles = {
    primary: 'bg-ink text-cream hover:bg-muted',
    secondary: 'border-2 border-ink bg-white hover:bg-sun',
    ghost: 'hover:bg-ink/5',
    danger: 'border-2 border-ink bg-white text-red-700 hover:bg-red-50',
  }[variant];
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 text-[15px] font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${styles} ${className ?? ''}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export function Card({ title, children, actions }: { title?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className='rounded-3xl border-[2.5px] border-ink bg-white p-5 md:p-7'>
      {(title || actions) && (
        <div className='mb-5 flex flex-wrap items-center justify-between gap-3'>
          {title && <h2 className='font-display text-2xl font-extrabold'>{title}</h2>}
          {actions}
        </div>
      )}
      <div className='flex flex-col gap-4'>{children}</div>
    </section>
  );
}

/** Text helpers for list fields typed into a textarea/input */
export const toLines = (v: string) => v.split('\n').map((s) => s.trim()).filter(Boolean);
export const toTags = (v: string) => v.split(',').map((s) => s.trim()).filter(Boolean);
