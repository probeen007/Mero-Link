'use client';
import { useEffect, useRef, useState } from 'react';
import { SITE_HOST } from '@/libs/site';
import { useRouter } from 'next/navigation';
import { PiCheckCircleFill, PiXCircleFill, PiCircleNotchBold, PiArrowRightBold } from 'react-icons/pi';
import grabUsername, { checkUsername } from '@/actions/grabUsername';
import { Button, Logo } from '@/components/ui';
import { Character, Pattern, Print, InRegister } from '@/components/art';
import ThemeThumb from '@/components/profile/ThemeThumb';
import { THEMES } from '@/libs/themes';
import { demoFor } from '@/libs/demo';
import { markThemePicked } from './storage';

const NAME_OK = /^[a-z0-9_-]{3,30}$/;

function Sign({ value, className = '' }) {
  return (
    <div className={`-rotate-3 border-2 border-ink bg-white px-6 py-4 text-on-sticker shadow-sticker ${className}`}>
      <p className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{SITE_HOST}/</p>
      <p className="break-all font-display text-2xl font-extrabold tracking-tight text-accent-text sm:text-3xl">{value || 'you'}</p>
    </div>
  );
}

export default function ClaimUsername({ name }) {
  const router = useRouter();
  const [value, setValue] = useState('');
  const [theme, setTheme] = useState('');
  const [check, setCheck] = useState(null); // null | 'checking' | { available, message }
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const timer = useRef(null);

  // Prefill from ?name (and the older landing-page box), start in ?theme if it is a real theme.
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get('theme');
    if (t && Object.hasOwn(THEMES, t)) setTheme(t);
    const n = q.get('name');
    let stored = null;
    try {
      stored = localStorage.getItem('desiredUsername');
      localStorage.removeItem('desiredUsername');
    } catch {}
    const initial = n && NAME_OK.test(n) ? n : (q.get('desiredUsername') || stored || '').replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 30);
    if (initial) onChange(initial);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function onChange(next) {
    setValue(next);
    setError('');
    clearTimeout(timer.current);
    if (!next) return setCheck(null);
    setCheck('checking');
    timer.current = setTimeout(async () => setCheck(await checkUsername(next)), 350);
  }

  async function onSubmit(ev) {
    ev.preventDefault();
    setSubmitting(true);
    const res = await grabUsername(new FormData(ev.currentTarget));
    if (res.success) {
      if (theme && res.uri) markThemePicked(res.uri);
      router.replace('/appearance?welcome=1');
      router.refresh();
    } else {
      setError(res.message);
      setSubmitting(false);
    }
  }

  const ok = check && check !== 'checking' && check.available;
  const firstName = (name || '').split(' ')[0];
  const demo = theme ? demoFor(theme) : null;

  return (
    <main className="grid min-h-[100dvh] lg:grid-cols-2">
      <section className="flex flex-col px-5 py-6 sm:px-12 sm:py-8">
        <Logo />
        <div className="my-auto max-w-md py-8 sm:py-12">
          <div className="mb-6 flex items-end gap-4 lg:hidden" aria-hidden>
            <Character who="illustrator" className="h-28 w-24 shrink-0 text-ink" />
            <Sign value={value} className="mb-2 min-w-0 flex-1 !px-4 !py-3 !shadow-sticker-sm" />
          </div>
          <h1 className="font-display text-4xl font-extrabold tracking-tight text-balance sm:text-5xl">
            {firstName ? `Hey ${firstName}, this is your link` : 'This is your link'}
          </h1>
          <p className="mt-3 text-muted">It is you, on one address. Put it in every bio and everything you do online is one tap away.</p>
          {theme && <p className="mt-3 rounded-full bg-butter px-4 py-2 text-sm font-semibold text-on-sticker">Your page will start with the {THEMES[theme].name} theme. You can change it any time.</p>}

          <form onSubmit={onSubmit} className="mt-8">
            <input type="hidden" name="theme" value={theme} />
            <label htmlFor="username" className="text-sm font-medium">Your username</label>
            <div className="mt-1.5 flex items-center rounded-2xl border-2 border-ink bg-surface pl-4 shadow-sticker focus-within:ring-4 focus-within:ring-accent/25">
              <span className="text-sm font-semibold text-muted sm:text-base">{SITE_HOST}/</span>
              <input
                id="username"
                name="username"
                value={value}
                onChange={(e) => onChange(e.target.value.replace(/\s/g, ''))}
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                autoFocus
                maxLength={30}
                className="h-14 min-w-0 flex-1 bg-transparent pr-3 font-semibold outline-none"
                aria-describedby="username-status"
                aria-invalid={check && check !== 'checking' && !check.available ? true : undefined}
              />
              <span className="pr-4 text-xl" aria-hidden>
                {check === 'checking' && <PiCircleNotchBold className="animate-spin text-muted" />}
                {ok && <PiCheckCircleFill className="text-emerald-600" />}
                {check && check !== 'checking' && !check.available && <PiXCircleFill className="text-red-500" />}
              </span>
            </div>
            <p id="username-status" className="mt-2 min-h-5 text-sm" role="status">
              {error ? <span className="text-red-600 dark:text-red-400">{error}</span>
                : ok ? <span className="text-emerald-700 dark:text-emerald-400">{SITE_HOST}/{value} is free. It can be yours.</span>
                : check && check !== 'checking' ? <span className="text-red-600 dark:text-red-400">{check.message}</span>
                : <span className="text-muted">3 to 30 letters, numbers, dashes or underscores.</span>}
            </p>
            <Button type="submit" size="lg" className="mt-6 w-full" disabled={!ok || submitting}>
              {submitting ? 'Claiming' : 'Claim your link'} <PiArrowRightBold aria-hidden />
            </Button>
          </form>
        </div>
      </section>

      <section className="relative hidden overflow-hidden bg-butter text-ink lg:block" aria-hidden>
        <Pattern kind="dot-grid" className="absolute inset-0 h-full w-full opacity-25" />
        <Print className="absolute inset-0 grid place-items-center">
          <InRegister className="relative flex items-center gap-6">
            {demo ? (
              <div className="overflow-hidden rounded-[22px] border-[6px] border-ink shadow-sticker">
                <ThemeThumb {...demo} scale={0.55} />
              </div>
            ) : (
              <Character who="illustrator" className="h-80 w-64 shrink-0" />
            )}
            <div className="grid gap-6">
              <Sign value={value} />
              {demo && <Character who="illustrator" className="h-52 w-44 justify-self-center" />}
            </div>
          </InRegister>
        </Print>
      </section>
    </main>
  );
}
