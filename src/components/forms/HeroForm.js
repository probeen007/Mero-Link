'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn, useSession } from 'next-auth/react';
import clsx from 'clsx';
import { PiArrowRightBold } from 'react-icons/pi';
import { SITE_HOST } from '@/libs/site';
import '@/components/marketing/marketing.css';

// The claim field is one bar: the host in muted type, the name being typed, then the button.
// Typing is broadcast as the "ml:name" event so the hero stack and the live demo can show the visitor's name,
// and a small pixel burst plays at the end of the name once typing pauses.
export default function HeroForm({ className }) {
  const router = useRouter();
  const { status } = useSession();
  const [value, setValue] = useState('');
  const [burst, setBurst] = useState(null);
  const input = useRef(null);
  const mirror = useRef(null);
  const timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), []);

  function onChange(e) {
    const v = e.target.value.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 30);
    setValue(v);
    window.dispatchEvent(new CustomEvent('ml:name', { detail: v }));
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    input.current?.animate([{ transform: 'translateY(-3px)' }, { transform: 'none' }], { duration: 150, easing: 'ease-out' });
    clearTimeout(timer.current);
    if (v.length > 1) timer.current = setTimeout(() => setBurst((b) => ({ k: (b?.k || 0) + 1, x: mirror.current?.offsetWidth || 0 })), 700);
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    const name = value.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 30);
    if (status === 'authenticated') {
      router.push(`/account${name ? `?desiredUsername=${encodeURIComponent(name)}` : ''}`);
      return;
    }
    try { if (name) localStorage.setItem('desiredUsername', name); } catch {}
    await signIn('google', { callbackUrl: '/account' });
  }

  return (
    <form onSubmit={onSubmit} className={clsx('w-full max-w-xl', className)}>
      <div className="flex flex-col gap-2 rounded-3xl border border-line bg-surface p-1.5 shadow-lift transition-colors focus-within:border-ink/50 sm:flex-row sm:items-center sm:rounded-full">
        <label className="flex min-h-12 min-w-0 flex-1 items-center pl-4 text-lg">
          <span className="shrink-0 text-muted">{SITE_HOST}/</span>
          <span className="relative flex min-w-0 flex-1 items-center">
            <span ref={mirror} aria-hidden className="invisible absolute left-0 top-0 whitespace-pre font-medium">{value}</span>
            <input
              ref={input} value={value} onChange={onChange}
              placeholder="yourname" aria-label="Pick your username"
              autoCapitalize="none" autoComplete="off" spellCheck={false} maxLength={30}
              className="peer order-2 h-12 w-full min-w-0 bg-transparent font-medium caret-accent outline-none placeholder:text-ink/30"
            />
            {/* Blinking caret while the field is empty and unfocused; the real caret takes over on focus. */}
            <span aria-hidden className="ml-caret pointer-events-none order-1 -mr-[3px] hidden h-5 w-[3px] rounded-full bg-accent peer-placeholder-shown:block peer-focus:!hidden" />
            {burst && (
              <span key={burst.k} aria-hidden className="ml-spr pointer-events-none absolute top-1/2 z-10"
                style={{ left: burst.x, '--sheet': 'url(/fx/name-burst.png)', '--fw': '112px', '--fh': '108px', '--n': 36, '--dur': '1.2s' }} />
            )}
          </span>
        </label>
        <button type="submit" className="inline-flex h-12 shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full bg-accent px-6 font-semibold text-accent-ink transition-[filter] hover:brightness-95">
          Claim your link <PiArrowRightBold aria-hidden />
        </button>
      </div>
    </form>
  );
}
