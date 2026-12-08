'use client';

import { useEffect, useState, type FormEvent } from 'react';
import Image from 'next/image';
import {
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  type User,
} from 'firebase/auth';
import { firebaseReady, isAdminEmail, fb } from '../../_lib/firebase-client';
import { Button, TextField } from './fields';
import ProjectsPanel from './projects-panel';
import ContentPanel, { type ContentSection } from './content-panel';
import { publishSite } from './publish';

type Tab = 'projects' | ContentSection;
const TABS: { id: Tab; label: string }[] = [
  { id: 'projects', label: 'Projects' },
  { id: 'profile', label: 'Profile & About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'services', label: 'Services' },
];

export default function AdminApp() {
  // undefined = still checking; null = signed out
  const [user, setUser] = useState<User | null | undefined>(firebaseReady ? undefined : null);
  const [tab, setTab] = useState<Tab>('projects');
  const [toast, setToast] = useState<{ msg: string; ok: boolean } | null>(null);

  useEffect(() => {
    if (firebaseReady) return onAuthStateChanged(fb().auth, setUser);
  }, []);
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  async function onSaved(msg: string) {
    setToast({ msg: `${msg} · updating site…`, ok: true });
    const ok = await publishSite();
    setToast(ok ? { msg: `${msg} · live on the site`, ok: true } : { msg: `${msg} · site will update within the hour`, ok: true });
  }

  if (!firebaseReady) {
    return (
      <Centered>
        <h1 className='font-display text-3xl font-extrabold'>Firebase isn’t configured</h1>
        <p className='mt-3 text-muted'>Add the Firebase keys to <code>.env</code> in the project root and restart the dev server.</p>
      </Centered>
    );
  }
  if (user === undefined) return <Centered><p className='text-muted'>Loading…</p></Centered>;
  if (!user) return <Login />;
  if (!isAdminEmail(user.email)) {
    return (
      <Centered>
        <h1 className='font-display text-3xl font-extrabold'>No access</h1>
        <p className='mt-3 text-muted'>{user.email} isn’t an admin for this site.</p>
        <Button className='mt-6' onClick={() => signOut(fb().auth)}>Sign out</Button>
      </Centered>
    );
  }

  return (
    <>
      <header className='sticky top-0 z-20 border-b-2 border-ink bg-cream/90 backdrop-blur'>
        <div className='mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-3'>
          <div className='flex items-center gap-3'>
            <Image src='/_assets/logo.svg' alt='' width={88} height={114} className='h-10 w-auto' />
            <span className='font-display text-xl font-extrabold'>Admin</span>
          </div>
          <div className='flex items-center gap-2 text-sm'>
            <span className='hidden text-muted sm:inline'>{user.email}</span>
            <a href='/' target='_blank' rel='noreferrer' className='inline-flex min-h-11 items-center rounded-xl px-3 font-bold hover:bg-ink/5'>
              View site ↗
            </a>
            <Button variant='secondary' onClick={() => signOut(fb().auth)}>Sign out</Button>
          </div>
        </div>
        <nav aria-label='Admin sections' className='mx-auto flex max-w-6xl gap-1 overflow-x-auto px-5 pb-2'>
          {TABS.map((t) => (
            <button
              key={t.id}
              type='button'
              onClick={() => setTab(t.id)}
              aria-current={tab === t.id ? 'page' : undefined}
              className={`min-h-11 shrink-0 rounded-full px-4 text-[15px] font-bold transition-colors ${
                tab === t.id ? 'bg-ink text-cream' : 'hover:bg-ink/5'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </header>

      <main className='mx-auto max-w-6xl px-5 py-8'>
        <h1 className='sr-only'>{TABS.find((t) => t.id === tab)?.label}</h1>
        {tab === 'projects' ? <ProjectsPanel onSaved={onSaved} /> : <ContentPanel section={tab} onSaved={onSaved} />}
      </main>

      <div aria-live='polite' className='pointer-events-none fixed inset-x-0 bottom-6 z-30 flex justify-center px-4'>
        {toast && (
          <p className='pointer-events-auto rounded-2xl border-2 border-ink bg-sun px-5 py-3 font-bold shadow-pop'>{toast.msg}</p>
        )}
      </div>
    </>
  );
}

function Centered({ children }: { children: React.ReactNode }) {
  return (
    <main className='flex min-h-screen items-center justify-center px-5'>
      <div className='w-full max-w-md rounded-3xl border-[2.5px] border-ink bg-white p-8 text-center shadow-pop-lg'>{children}</div>
    </main>
  );
}

function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ text: string; error: boolean } | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg(null);
    try {
      await signInWithEmailAndPassword(fb().auth, email.trim(), password);
    } catch (err) {
      const code = (err as { code?: string }).code ?? '';
      setMsg({
        error: true,
        text:
          code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found'
            ? 'Email or password is incorrect.'
            : code === 'auth/too-many-requests'
              ? 'Too many attempts — try again in a few minutes.'
              : code === 'auth/operation-not-allowed'
                ? 'Email/password sign-in isn’t enabled in Firebase Authentication.'
                : 'Couldn’t sign in. Check your connection and try again.',
      });
    } finally {
      setBusy(false);
    }
  }

  async function reset() {
    if (!email.trim()) return setMsg({ error: true, text: 'Type your email first, then press “Forgot password”.' });
    try {
      await sendPasswordResetEmail(fb().auth, email.trim());
      setMsg({ error: false, text: 'If that email has an account, a reset link is on its way.' });
    } catch {
      setMsg({ error: true, text: 'Couldn’t send the reset email.' });
    }
  }

  return (
    <main className='flex min-h-screen items-center justify-center px-5'>
      <form onSubmit={submit} className='flex w-full max-w-sm flex-col gap-4 rounded-3xl border-[2.5px] border-ink bg-white p-8 shadow-pop-lg'>
        <Image src='/_assets/logo.svg' alt='' width={88} height={114} className='h-14 w-auto self-start' />
        <h1 className='font-display text-3xl font-extrabold'>Admin sign in</h1>
        <TextField label='Email' type='email' value={email} onChange={setEmail} />
        <TextField label='Password' type='password' value={password} onChange={setPassword} />
        {msg && (
          <p role={msg.error ? 'alert' : 'status'} className={`text-sm font-bold ${msg.error ? 'text-red-700' : 'text-green-800'}`}>
            {msg.text}
          </p>
        )}
        <Button type='submit' disabled={busy || !email || !password}>
          {busy ? 'Signing in…' : 'Sign in'}
        </Button>
        <button type='button' onClick={reset} className='min-h-11 self-start text-sm font-bold underline underline-offset-4'>
          Forgot password
        </button>
      </form>
    </main>
  );
}
