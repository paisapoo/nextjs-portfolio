'use client';

import { Button, Select, TextArea, TextField } from './fields';

export type FieldDef<T> = {
  key: keyof T & string;
  label: string;
  type?: 'text' | 'textarea' | 'lines' | 'tags' | 'select';
  options?: readonly { value: string; label: string }[];
  hint?: string;
  wide?: boolean;
};

/**
 * Edit a list of objects: each item is a small form with move up/down/remove.
 * 'lines' and 'tags' fields are string[] edited as text (one per line / comma).
 */
export function ListEditor<T extends Record<string, unknown>>({
  items,
  onChange,
  fields,
  newItem,
  itemLabel,
  addLabel = 'Add item',
}: {
  items: T[];
  onChange: (items: T[]) => void;
  fields: FieldDef<T>[];
  newItem: () => T;
  itemLabel: (item: T, i: number) => string;
  addLabel?: string;
}) {
  const update = (i: number, key: string, value: unknown) =>
    onChange(items.map((it, n) => (n === i ? { ...it, [key]: value } : it)));
  const move = (i: number, d: -1 | 1) => {
    const next = [...items];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    onChange(next);
  };

  return (
    <div className='flex flex-col gap-3'>
      {items.map((item, i) => (
        <fieldset key={i} className='rounded-2xl border-2 border-ink/80 bg-cream p-4'>
          <legend className='sr-only'>{itemLabel(item, i)}</legend>
          <div className='mb-3 flex flex-wrap items-center justify-between gap-2'>
            <span className='font-display font-extrabold'>{itemLabel(item, i) || `Item ${i + 1}`}</span>
            <div className='flex items-center gap-1'>
              <Button variant='ghost' aria-label='Move up' onClick={() => move(i, -1)} disabled={i === 0}>↑</Button>
              <Button variant='ghost' aria-label='Move down' onClick={() => move(i, 1)} disabled={i === items.length - 1}>↓</Button>
              <Button variant='ghost' aria-label='Remove' onClick={() => onChange(items.filter((_, n) => n !== i))}>✕</Button>
            </div>
          </div>
          <div className='grid gap-3 md:grid-cols-2'>
            {fields.map((f) => {
              const v = item[f.key];
              const cls = f.wide || f.type === 'textarea' || f.type === 'lines' ? 'md:col-span-2' : '';
              if (f.type === 'select')
                return <Select key={f.key} label={f.label} value={String(v ?? '')} options={f.options ?? []} onChange={(x) => update(i, f.key, x)} className={cls} />;
              if (f.type === 'textarea')
                return <TextArea key={f.key} label={f.label} hint={f.hint} rows={3} value={String(v ?? '')} onChange={(x) => update(i, f.key, x)} className={cls} />;
              if (f.type === 'lines')
                return (
                  <TextArea
                    key={f.key}
                    label={f.label}
                    hint={f.hint ?? 'One per line'}
                    rows={4}
                    value={Array.isArray(v) ? v.join('\n') : String(v ?? '')}
                    onChange={(x) => update(i, f.key, x.split('\n'))}
                    className={cls}
                  />
                );
              if (f.type === 'tags')
                return (
                  <TextField
                    key={f.key}
                    label={f.label}
                    hint={f.hint ?? 'Comma separated'}
                    value={Array.isArray(v) ? v.join(',') : String(v ?? '')}
                    onChange={(x) => update(i, f.key, x.split(','))}
                    className={cls}
                  />
                );
              return <TextField key={f.key} label={f.label} hint={f.hint} value={String(v ?? '')} onChange={(x) => update(i, f.key, x)} className={cls} />;
            })}
          </div>
        </fieldset>
      ))}
      <Button variant='secondary' onClick={() => onChange([...items, newItem()])} className='self-start'>
        + {addLabel}
      </Button>
    </div>
  );
}
