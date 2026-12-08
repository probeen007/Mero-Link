'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signIn, useSession } from 'next-auth/react';
import clsx from 'clsx';
import { PiArrowRightBold } from 'react-icons/pi';
import { SITE_HOST } from '@/libs/site';
import { Button } from '@/components/ui';
import '@/components/marketing/marketing.css';

// The address is the form: "host/" in muted type, then the name being typed.
// size "xl" sets it at headline scale (hero); "md" is a single row (page ends, secondary pages).
export default function HeroForm({ className, size = 'md', children }) {
  const router = useRouter();
  const { status } = useSession();
  const [value, setValue] = useState('');
  const xl = size === 'xl';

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
    <form onSubmit={onSubmit} className={clsx('w-full', className)}>
      <label className={clsx('flex flex-wrap items-baseline border-b-2 border-line pb-1 transition-colors focus-within:border-ink',
        xl ? 'font-display font-semibold leading-[1.1] tracking-[-0.04em] text-[clamp(1.625rem,6.2vw,5rem)]' : 'text-xl font-medium sm:text-2xl')}>
        <span className="text-muted [overflow-wrap:anywhere]">{SITE_HOST}/</span>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 30))}
          placeholder="yourname"
          aria-label="Pick your username"
          autoCapitalize="none" autoComplete="off" spellCheck={false} maxLength={30}
          className="peer order-2 min-w-[8ch] flex-1 bg-transparent py-1 caret-accent outline-none placeholder:text-muted/45"
        />
        {/* Blinking caret while the field is empty and unfocused; the real caret takes over on focus. */}
        <span aria-hidden className="ml-caret pointer-events-none order-1 -mr-[3px] hidden h-[0.85em] w-[3px] self-center rounded-full bg-accent peer-placeholder-shown:block peer-focus:!hidden" />
      </label>
      {children}
      <Button type="submit" variant="solid" size="lg" className="mt-6">Claim your link <PiArrowRightBold aria-hidden /></Button>
    </form>
  );
}
