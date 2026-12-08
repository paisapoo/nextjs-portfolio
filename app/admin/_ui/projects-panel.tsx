'use client';

import { useEffect, useMemo, useState } from 'react';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  onSnapshot,
  query as fsQuery,
  serverTimestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { bucket, fb } from '../../_lib/firebase-client';
import {
  PROJECTS_COLLECTION,
  keyFor,
  normaliseProject,
  pick,
  slugify,
  sortProjects,
  str,
  FIELDS,
  type Doc,
  type FieldName,
} from '../../_lib/project-schema';
import { COLOR_OPTIONS } from '../../_data/site';
import type { Project } from '../../_data/projects';
import { Button, Card, Select, TextArea, TextField, Toggle, toLines, toTags } from './fields';
import { ImageField } from './image-field';

type Row = { id: string; raw: Doc; p: Project };

type Form = {
  title: string;
  slug: string;
  client: string;
  summary: string;
  year: string;
  role: string;
  tags: string;
  color: string;
  featured: boolean;
  liveUrl: string;
  thumb: string;
  cover: string;
  challenge: string;
  work: string;
  result: string;
};

const empty: Form = {
  title: '',
  slug: '',
  client: '',
  summary: '',
  year: String(new Date().getFullYear()),
  role: 'Front-end Developer',
  tags: '',
  color: 'bg-sun',
  featured: false,
  liveUrl: '',
  thumb: '',
  cover: '',
  challenge: '',
  work: '',
  result: '',
};

function toForm(r: Row): Form {
  const raw = r.raw;
  const rawStr = (f: FieldName) => {
    const v = pick(raw, FIELDS[f]);
    return Array.isArray(v) ? str(v[0]) : str(v);
  };
  return {
    title: r.p.title,
    slug: r.p.slug,
    client: r.p.client,
    summary: r.p.summary,
    year: r.p.year,
    role: r.p.role,
    tags: r.p.tags.join(', '),
    color: r.p.color,
    featured: !!r.p.featured,
    liveUrl: r.p.liveUrl ?? '',
    // keep the stored value (URL or Storage path) so we don't rewrite it needlessly
    thumb: rawStr('thumb'),
    cover: rawStr('cover'),
    challenge: r.p.challenge,
    work: r.p.work.join('\n'),
    result: r.p.result,
  };
}

/**
 * Build the Firestore update, writing each field under the key this document
 * already uses (e.g. `name` instead of `title`) and keeping its type
 * (string vs array) — so existing data stays in your own schema.
 */
function toUpdate(f: Form, raw?: Doc) {
  const out: Record<string, unknown> = {};
  const put = (field: FieldName, value: unknown) => {
    let key = keyFor(raw, field);
    const current = raw?.[key];
    // don't overwrite timestamps / maps with plain text — use the default key instead
    if (current && typeof current === 'object' && !Array.isArray(current)) key = FIELDS[field][0];
    out[key] = value;
  };
  const listValue = (field: FieldName, items: string[], sep: string) => {
    const current = raw?.[keyFor(raw, field)];
    return typeof current === 'string' ? items.join(sep) : items;
  };

  put('title', f.title.trim());
  put('slug', slugify(f.slug || f.title));
  put('client', f.client.trim());
  put('summary', f.summary.trim());
  put('year', /^\d+$/.test(f.year.trim()) && typeof raw?.[keyFor(raw, 'year')] === 'number' ? Number(f.year) : f.year.trim());
  put('role', f.role.trim());
  put('tags', listValue('tags', toTags(f.tags), ', '));
  put('color', f.color);
  put('featured', f.featured);
  put('liveUrl', f.liveUrl.trim());
  put('thumb', f.thumb.trim());
  put('cover', f.cover.trim());
  put('challenge', f.challenge.trim());
  put('work', listValue('work', toLines(f.work), '\n'));
  put('result', f.result.trim());
  out.updatedAt = serverTimestamp();
  return out;
}

// Same names the public site checks — the first one that has documents wins.
const CANDIDATES = [PROJECTS_COLLECTION, 'projects', 'project', 'Project'];

export default function ProjectsPanel({ onSaved }: { onSaved: (msg: string) => void }) {
  const [coll, setColl] = useState<string | null>(null);
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState('');
  const [editing, setEditing] = useState<string | 'new' | null>(null);
  const [form, setForm] = useState<Form>(empty);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [query, setQuery] = useState('');

  // Find which collection holds the projects.
  useEffect(() => {
    let cancelled = false;
    (async () => {
      let denied = 0;
      for (const name of CANDIDATES) {
        try {
          const snap = await getDocs(fsQuery(collection(fb().db, name), limit(1)));
          if (!snap.empty) {
            if (!cancelled) setColl(name);
            return;
          }
        } catch (e) {
          if ((e as { code?: string }).code === 'permission-denied') denied++;
        }
      }
      if (cancelled) return;
      if (denied === CANDIDATES.length) {
        setError('Firestore rules block reading the projects collection — publish firestore.rules (see ADMIN.md).');
        setRows([]);
      } else {
        setColl(PROJECTS_COLLECTION); // nothing yet — new projects go here
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!coll) return;
    return onSnapshot(
        collection(fb().db, coll),
        (snap) => {
          const list = snap.docs.map((d, i) => {
            const raw = { id: d.id, ...d.data() } as Doc;
            return { id: d.id, raw, p: normaliseProject(raw, i, bucket) };
          });
          list.sort((a, b) => sortProjects(a.p, b.p));
          setRows(list);
        },
        (e) => setError(e.code === 'permission-denied' ? `Firestore rules block reading “${coll}” (see ADMIN.md).` : e.message)
      );
  }, [coll]);

  // warn before leaving with unsaved changes
  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  const current = rows?.find((r) => r.id === editing);
  const shown = useMemo(
    () =>
      (rows ?? []).filter((r) =>
        `${r.p.title} ${r.p.client} ${r.p.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase())
      ),
    [rows, query]
  );

  const set = <K extends keyof Form>(k: K, v: Form[K]) => {
    setForm((f) => ({ ...f, [k]: v }));
    setDirty(true);
  };

  function open(id: string | 'new') {
    if (dirty && !window.confirm('Discard unsaved changes?')) return;
    const r = rows?.find((x) => x.id === id);
    setForm(r ? toForm(r) : { ...empty, color: COLOR_OPTIONS[(rows?.length ?? 0) % 4].value });
    setEditing(id);
    setDirty(false);
    setConfirmDelete(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function save() {
    if (!form.title.trim()) return setError('Title is required.');
    setSaving(true);
    setError('');
    try {
      if (editing === 'new') {
        const data = toUpdate(form);
        data[FIELDS.order[0]] = rows?.length ?? 0;
        const ref = await addDoc(collection(fb().db, coll!), { ...data, createdAt: serverTimestamp() });
        setEditing(ref.id);
      } else if (current) {
        await updateDoc(doc(fb().db, coll!, current.id), toUpdate(form, current.raw));
      }
      setDirty(false);
      onSaved(`Saved “${form.title.trim()}”`);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  async function remove() {
    if (!current) return;
    setSaving(true);
    try {
      await deleteDoc(doc(fb().db, coll!, current.id));
      setEditing(null);
      setDirty(false);
      onSaved(`Deleted “${current.p.title}”`);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  async function move(index: number, dir: -1 | 1) {
    if (!rows) return;
    const next = [...rows];
    const j = index + dir;
    if (j < 0 || j >= next.length) return;
    [next[index], next[j]] = [next[j], next[index]];
    setRows(next);
    const batch = writeBatch(fb().db);
    next.forEach((r, i) => batch.update(doc(fb().db, coll!, r.id), { [keyFor(r.raw, 'order')]: i }));
    await batch.commit();
    onSaved('Order updated');
  }

  async function toggleFeatured(r: Row) {
    await updateDoc(doc(fb().db, coll!, r.id), { [keyFor(r.raw, 'featured')]: !r.p.featured });
    onSaved(r.p.featured ? `“${r.p.title}” removed from home page` : `“${r.p.title}” shown on home page`);
  }

  /* ---------------- edit view ---------------- */
  if (editing) {
    const folder = `projects/${editing === 'new' ? 'new' : editing}`;
    return (
      <div className='flex flex-col gap-5'>
        <div className='flex flex-wrap items-center justify-between gap-3'>
          <Button variant='ghost' onClick={() => (dirty && !window.confirm('Discard unsaved changes?') ? null : (setEditing(null), setDirty(false)))}>
            ← All projects
          </Button>
          <div className='flex flex-wrap items-center gap-3'>
            {dirty && <span className='text-sm font-bold text-tangerine'>Unsaved changes</span>}
            {current && (
              <a href={`/projects/${current.p.slug}`} target='_blank' rel='noreferrer' className='text-sm font-bold underline underline-offset-4'>
                View on site ↗
              </a>
            )}
            <Button onClick={save} disabled={saving || !dirty}>
              {saving ? 'Saving…' : editing === 'new' ? 'Create project' : 'Save changes'}
            </Button>
          </div>
        </div>

        {error && <p role='alert' className='rounded-xl border-2 border-red-700 bg-red-50 p-3 font-bold text-red-800'>{error}</p>}

        <Card title={editing === 'new' ? 'New project' : 'Edit project'}>
          <div className='grid gap-4 md:grid-cols-2'>
            <TextField label='Title *' value={form.title} onChange={(v) => set('title', v)} className='md:col-span-2' />
            <TextField label='Client' value={form.client} onChange={(v) => set('client', v)} />
            <TextField label='Year' value={form.year} onChange={(v) => set('year', v)} />
            <TextField label='My role' value={form.role} onChange={(v) => set('role', v)} />
            <TextField label='Live URL' type='url' value={form.liveUrl} onChange={(v) => set('liveUrl', v)} placeholder='https://' />
            <TextField
              label='Tags / tech'
              hint='Comma separated — used for the filter on /projects'
              value={form.tags}
              onChange={(v) => set('tags', v)}
              className='md:col-span-2'
            />
            <Select label='Card colour' value={form.color} onChange={(v) => set('color', v)} options={COLOR_OPTIONS} />
            <TextField
              label='URL slug'
              hint={`/projects/${slugify(form.slug || form.title) || '…'}`}
              value={form.slug}
              onChange={(v) => set('slug', v)}
            />
            <div className='md:col-span-2'>
              <Toggle label='Feature on the home page' checked={form.featured} onChange={(v) => set('featured', v)} />
            </div>
          </div>
        </Card>

        <Card title='Images'>
          <ImageField
            label='Thumbnail (pre_img)'
            hint='Shown on project cards. Landscape works best, ~800×600.'
            value={form.thumb}
            onChange={(v) => set('thumb', v)}
            folder={folder}
            name='pre'
          />
          <ImageField
            label='Full image (full_img)'
            hint='Shown on the project page at full width — tall full-page screenshots are fine.'
            value={form.cover}
            onChange={(v) => set('cover', v)}
            folder={folder}
            name='full'
          />
        </Card>

        <Card title='Story'>
          <TextArea label='Summary' hint='1–2 sentences, shown on cards and at the top of the page.' rows={3} value={form.summary} onChange={(v) => set('summary', v)} />
          <TextArea label='The challenge' rows={4} value={form.challenge} onChange={(v) => set('challenge', v)} />
          <TextArea label='What I did' hint='One point per line.' rows={5} value={form.work} onChange={(v) => set('work', v)} />
          <TextArea label='The result' rows={3} value={form.result} onChange={(v) => set('result', v)} />
        </Card>

        {current && (
          <Card title='Danger zone'>
            {!confirmDelete ? (
              <Button variant='danger' onClick={() => setConfirmDelete(true)} className='self-start'>
                Delete this project…
              </Button>
            ) : (
              <div role='alert' className='flex flex-wrap items-center gap-3'>
                <span className='font-bold'>Delete “{current.p.title}” permanently? This can’t be undone.</span>
                <Button variant='danger' onClick={remove} disabled={saving}>
                  Yes, delete
                </Button>
                <Button variant='ghost' onClick={() => setConfirmDelete(false)}>
                  Cancel
                </Button>
              </div>
            )}
          </Card>
        )}
      </div>
    );
  }

  /* ---------------- list view ---------------- */
  return (
    <div className='flex flex-col gap-5'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <input
          aria-label='Search projects'
          placeholder='Search projects…'
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className='min-h-11 w-full max-w-xs rounded-xl border-2 border-ink bg-white px-3.5 outline-none focus:shadow-pop-sm'
        />
        <div className='flex items-center gap-3'>
          {coll && rows && (
            <span className='text-sm text-muted'>
              {rows.length} in Firestore “{coll}”
            </span>
          )}
          <Button onClick={() => open('new')} disabled={!coll}>+ New project</Button>
        </div>
      </div>

      {error && <p role='alert' className='rounded-xl border-2 border-red-700 bg-red-50 p-3 font-bold text-red-800'>{error}</p>}
      {!rows && !error && <p className='text-muted'>Loading projects…</p>}
      {rows?.length === 0 && <p className='text-muted'>No projects yet — create the first one.</p>}

      <ol className='flex flex-col gap-3'>
        {shown.map((r) => {
          const i = rows!.indexOf(r);
          return (
            <li key={r.id} className='flex flex-wrap items-center gap-4 rounded-2xl border-2 border-ink bg-white p-3 pr-4'>
              <div className={`${r.p.color} size-16 shrink-0 overflow-hidden rounded-xl border-2 border-ink`}>
                {r.p.thumb && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={r.p.thumb} alt='' className='size-full object-cover' />
                )}
              </div>
              <button type='button' onClick={() => open(r.id)} className='min-w-0 flex-1 text-left'>
                <span className='font-display block truncate text-lg font-extrabold hover:underline'>{r.p.title}</span>
                <span className='block truncate text-sm text-muted'>
                  {[r.p.client, r.p.year, r.p.tags.slice(0, 3).join(', ')].filter(Boolean).join(' · ')}
                </span>
              </button>
              <div className='flex items-center gap-1'>
                <button
                  type='button'
                  onClick={() => toggleFeatured(r)}
                  aria-pressed={!!r.p.featured}
                  className={`min-h-11 rounded-full border-2 border-ink px-3 text-sm font-bold ${r.p.featured ? 'bg-sun' : 'bg-white text-muted'}`}
                >
                  {r.p.featured ? '★ Home' : '☆ Home'}
                </button>
                <Button variant='ghost' aria-label={`Move ${r.p.title} up`} onClick={() => move(i, -1)} disabled={i === 0 || !!query}>
                  ↑
                </Button>
                <Button variant='ghost' aria-label={`Move ${r.p.title} down`} onClick={() => move(i, 1)} disabled={i === rows!.length - 1 || !!query}>
                  ↓
                </Button>
                <Button variant='secondary' onClick={() => open(r.id)}>
                  Edit
                </Button>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
