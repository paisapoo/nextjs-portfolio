'use client';

import { useEffect, useState } from 'react';
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore';
import { fb } from '../../_lib/firebase-client';
import { COLOR_OPTIONS, ICON_OPTIONS, withDefaults, type SiteContent } from '../../_data/site';
import { Button, Card, TextArea, TextField, Toggle } from './fields';
import { ListEditor } from './list-editor';

export type ContentSection = 'profile' | 'experience' | 'skills' | 'services';

const SITE_DOC = ['site', 'content'] as const;

/** Trim strings and drop empty entries from string arrays before saving. */
function clean<T>(v: T): T {
  if (typeof v === 'string') return v.trim() as T;
  if (Array.isArray(v)) {
    const out = v.map(clean);
    return (out.every((x) => typeof x === 'string') ? out.filter(Boolean) : out) as T;
  }
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, clean(x)])) as T;
  return v;
}

export default function ContentPanel({ section, onSaved }: { section: ContentSection; onSaved: (msg: string) => void }) {
  const [c, setC] = useState<SiteContent | null>(null);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    getDoc(doc(fb().db, ...SITE_DOC))
      .then((snap) => setC(withDefaults(snap.exists() ? (snap.data() as Partial<SiteContent>) : null)))
      .catch((e) => {
        setError(e.code === 'permission-denied' ? 'Firestore rules block reading site/content (see ADMIN.md).' : e.message);
        setC(withDefaults(null));
      });
  }, []);

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', h);
    return () => window.removeEventListener('beforeunload', h);
  }, [dirty]);

  if (!c) return <p className='text-muted'>Loading content…</p>;

  function patch<K extends keyof SiteContent>(k: K, v: SiteContent[K]) {
    setC((x) => (x ? { ...x, [k]: v } : x));
    setDirty(true);
  }
  const profile = <K extends keyof SiteContent['profile']>(k: K, v: SiteContent['profile'][K]) => patch('profile', { ...c.profile, [k]: v });
  const hero = <K extends keyof SiteContent['hero']>(k: K, v: string) => patch('hero', { ...c.hero, [k]: v });
  const about = <K extends keyof SiteContent['about']>(k: K, v: string) => patch('about', { ...c.about, [k]: v });

  async function save() {
    if (!c) return;
    setSaving(true);
    setError('');
    try {
      const data = clean({ ...c, profile: { ...c.profile, startedYear: Number(c.profile.startedYear) || 2016 } });
      await setDoc(doc(fb().db, ...SITE_DOC), { ...data, updatedAt: serverTimestamp() });
      setC(data);
      setDirty(false);
      onSaved('Content saved');
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className='flex flex-col gap-5'>
      <div className='sticky top-[120px] z-10 flex flex-wrap items-center justify-end gap-3 rounded-2xl bg-cream/90 py-2 backdrop-blur'>
        {dirty && <span className='text-sm font-bold text-tangerine'>Unsaved changes</span>}
        <Button onClick={save} disabled={saving || !dirty}>
          {saving ? 'Saving…' : 'Save changes'}
        </Button>
      </div>
      {error && <p role='alert' className='rounded-xl border-2 border-red-700 bg-red-50 p-3 font-bold text-red-800'>{error}</p>}

      {section === 'profile' && (
        <>
          <Card title='Profile & contact'>
            <div className='grid gap-4 md:grid-cols-2'>
              <TextField label='Display name' value={c.profile.name} onChange={(v) => profile('name', v)} />
              <TextField label='Full name (footer ©)' value={c.profile.fullName} onChange={(v) => profile('fullName', v)} />
              <TextField label='Role' value={c.profile.role} onChange={(v) => profile('role', v)} />
              <TextField label='Location' value={c.profile.location} onChange={(v) => profile('location', v)} />
              <TextField label='Email' type='email' value={c.profile.email} onChange={(v) => profile('email', v)} />
              <TextField label='Phone' value={c.profile.phone} onChange={(v) => profile('phone', v)} hint='Leave empty to hide' />
              <TextField label='LinkedIn URL' type='url' value={c.profile.linkedin} onChange={(v) => profile('linkedin', v)} />
              <TextField label='Website' type='url' value={c.profile.website} onChange={(v) => profile('website', v)} />
              <TextField label='CV link' value={c.profile.cvUrl} onChange={(v) => profile('cvUrl', v)} hint='Leave empty to hide the Download CV button' />
              <TextField label='Started working on the web (year)' type='number' value={c.profile.startedYear} onChange={(v) => profile('startedYear', Number(v))} hint='Used for “X years”' />
            </div>
            <div className='flex flex-wrap items-end gap-4'>
              <Toggle label='Show “open to work” badge' checked={c.profile.openToWork} onChange={(v) => profile('openToWork', v)} />
              <TextField label='Badge text' value={c.profile.openToWorkText} onChange={(v) => profile('openToWorkText', v)} className='min-w-60 flex-1' />
            </div>
          </Card>
          <Card title='Hero'>
            <TextField label='Headline' value={c.hero.headline} onChange={(v) => hero('headline', v)} />
            <TextField label='Highlighted word' hint='The word on the yellow sticker' value={c.hero.highlight} onChange={(v) => hero('highlight', v)} />
            <TextArea label='Intro' rows={3} value={c.hero.intro} onChange={(v) => hero('intro', v)} />
            <TextArea
              label='Words in the black band'
              hint='One per line'
              rows={5}
              value={c.bandWords.join('\n')}
              onChange={(v) => patch('bandWords', v.split('\n'))}
            />
          </Card>
          <Card title='About'>
            <TextArea label='Big hello (yellow box)' hint='Line breaks are kept' rows={3} value={c.about.hello} onChange={(v) => about('hello', v)} />
            <TextField label='Pink badge' hint='Leave empty to hide' value={c.about.badge} onChange={(v) => about('badge', v)} />
            <TextField label='Title' value={c.about.title} onChange={(v) => about('title', v)} />
            <TextArea label='Text' rows={5} value={c.about.body} onChange={(v) => about('body', v)} />
          </Card>
        </>
      )}

      {section === 'experience' && (
        <>
          <Card title='Where I’ve worked'>
            <ListEditor
              items={c.jobs}
              onChange={(v) => patch('jobs', v)}
              itemLabel={(j) => [j.role, j.company].filter(Boolean).join(' — ')}
              addLabel='Add job'
              newItem={() => ({ years: '', role: '', company: '', color: 'bg-sun', points: [] })}
              fields={[
                { key: 'role', label: 'Role' },
                { key: 'company', label: 'Company' },
                { key: 'years', label: 'Years', hint: 'e.g. 2020 — Now' },
                { key: 'color', label: 'Tag colour', type: 'select', options: COLOR_OPTIONS },
                { key: 'points', label: 'What I did', type: 'lines' },
              ]}
            />
          </Card>
          <Card title='Education'>
            <ListEditor
              items={c.education}
              onChange={(v) => patch('education', v)}
              itemLabel={(e) => e.title}
              addLabel='Add education'
              newItem={() => ({ years: '', gpa: '', title: '' })}
              fields={[
                { key: 'title', label: 'School / degree', wide: true },
                { key: 'years', label: 'Years' },
                { key: 'gpa', label: 'GPA', hint: 'Leave empty to hide' },
              ]}
            />
          </Card>
          <Card title='How I work'>
            <ListEditor
              items={c.process}
              onChange={(v) => patch('process', v)}
              itemLabel={(p, i) => `${String(i + 1).padStart(2, '0')} ${p.title}`}
              addLabel='Add step'
              newItem={() => ({ title: '', body: '' })}
              fields={[
                { key: 'title', label: 'Step' },
                { key: 'body', label: 'Short description' },
              ]}
            />
          </Card>
        </>
      )}

      {section === 'skills' && (
        <Card title='Toolkit'>
          <ListEditor
            items={c.skills}
            onChange={(v) => patch('skills', v)}
            itemLabel={(s) => s.group}
            addLabel='Add group'
            newItem={() => ({ group: '', color: 'bg-white', items: [] })}
            fields={[
              { key: 'group', label: 'Group name' },
              { key: 'color', label: 'Chip colour', type: 'select', options: COLOR_OPTIONS },
              { key: 'items', label: 'Skills', type: 'tags', wide: true },
            ]}
          />
        </Card>
      )}

      {section === 'services' && (
        <Card title='What I do'>
          <ListEditor
            items={c.services}
            onChange={(v) => patch('services', v)}
            itemLabel={(s) => s.title}
            addLabel='Add service'
            newItem={() => ({ title: '', body: '', color: 'bg-white', icon: 'code' })}
            fields={[
              { key: 'title', label: 'Title' },
              { key: 'icon', label: 'Icon', type: 'select', options: ICON_OPTIONS },
              { key: 'color', label: 'Card colour', type: 'select', options: COLOR_OPTIONS },
              { key: 'body', label: 'Text', type: 'textarea' },
            ]}
          />
        </Card>
      )}
    </div>
  );
}
