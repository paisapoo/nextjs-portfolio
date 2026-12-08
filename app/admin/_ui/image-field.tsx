'use client';

import { useId, useState } from 'react';
import { getDownloadURL, ref, uploadBytesResumable } from 'firebase/storage';
import { bucket, fb } from '../../_lib/firebase-client';
import { resolveImage } from '../../_lib/project-schema';
import { Button } from './fields';

const MAX_MB = 10;

/**
 * Upload an image to Firebase Storage (or paste a URL / Storage path).
 * Stores the download URL in the field.
 */
export function ImageField({
  label,
  hint,
  value,
  onChange,
  folder,
  name,
}: {
  label: string;
  hint?: string;
  value: string;
  onChange: (v: string) => void;
  folder: string;
  name: string;
}) {
  const id = useId();
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState('');
  const preview = resolveImage(value, bucket);

  function upload(file: File) {
    setError('');
    if (!file.type.startsWith('image/')) return setError('Please choose an image file.');
    if (file.size > MAX_MB * 1024 * 1024) return setError(`Image is larger than ${MAX_MB} MB.`);
    const ext = file.name.split('.').pop()?.toLowerCase() || 'png';
    const task = uploadBytesResumable(ref(fb().storage, `${folder}/${name}-${Date.now()}.${ext}`), file, {
      contentType: file.type,
      cacheControl: 'public,max-age=31536000',
    });
    setProgress(0);
    task.on(
      'state_changed',
      (s) => setProgress(Math.round((s.bytesTransferred / s.totalBytes) * 100)),
      (e) => {
        setProgress(null);
        setError(e.code === 'storage/unauthorized' ? 'Upload blocked by Storage rules (see ADMIN.md).' : e.message);
      },
      async () => {
        onChange(await getDownloadURL(task.snapshot.ref));
        setProgress(null);
      }
    );
  }

  return (
    <div className='flex flex-col gap-2'>
      <span className='text-sm font-bold'>{label}</span>
      <div className='flex flex-wrap items-start gap-4'>
        <div className='flex h-32 w-44 shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-ink bg-cream text-center text-xs text-muted'>
          {preview ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt='' className='size-full object-cover' />
          ) : (
            'No image'
          )}
        </div>
        <div className='flex min-w-0 flex-1 flex-col gap-2'>
          <div className='flex flex-wrap gap-2'>
            <label
              htmlFor={id}
              className='inline-flex min-h-11 cursor-pointer items-center rounded-xl border-2 border-ink bg-sun px-4 text-[15px] font-bold focus-within:outline-3 focus-within:outline-tangerine hover:bg-white'
            >
              {progress !== null ? `Uploading… ${progress}%` : 'Upload image'}
              <input
                id={id}
                type='file'
                accept='image/*'
                className='sr-only'
                disabled={progress !== null}
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) upload(f);
                  e.target.value = '';
                }}
              />
            </label>
            {value && (
              <Button variant='ghost' onClick={() => onChange('')}>
                Remove
              </Button>
            )}
          </div>
          <input
            aria-label={`${label} URL`}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder='…or paste an image URL / Storage path'
            className='min-h-11 w-full rounded-xl border-2 border-ink bg-white px-3.5 text-sm outline-none focus:shadow-pop-sm'
          />
          {hint && <p className='text-[13px] text-muted'>{hint}</p>}
          {error && (
            <p role='alert' className='text-sm font-bold text-red-700'>
              {error}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
