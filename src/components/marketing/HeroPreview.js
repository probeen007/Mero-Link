'use client';
import { SITE_HOST } from '@/libs/site';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { PiArrowRightBold, PiVideoCameraBold, PiMusicNotesBold, PiBriefcaseBold, PiGameControllerBold, PiHeartBold, PiBarbellBold, PiForkKnifeBold } from 'react-icons/pi';
import ProfileView from '@/components/profile/ProfileView';
import { Button } from '@/components/ui';
import PhoneFrame from './PhoneFrame';
import { USES, parseWho, previewPage, claimHref } from './previewData';
import './marketing.css';

const ICONS = { creator: PiVideoCameraBold, music: PiMusicNotesBold, business: PiBriefcaseBold, gaming: PiGameControllerBold, wedding: PiHeartBold, fitness: PiBarbellBold, food: PiForkKnifeBold };

// The hero: headline (children), the claim form, and a real profile page in a phone that follows the typed name.
// Typing is debounced; the stage has a fixed size so nothing shifts. Everything renders without JS.
export default function HeroPreview({ children }) {
  const [raw, setRaw] = useState('');
  const [q, setQ] = useState('');
  const [useKey, setUseKey] = useState('creator');

  useEffect(() => {
    const id = setTimeout(() => setQ(raw), 160);
    return () => clearTimeout(id);
  }, [raw]);

  const use = USES.find((u) => u.key === useKey);
  const theme = use.themes[0];
  const who = parseWho(q);
  const href = claimHref(who.handle, theme);
  const page = previewPage({ name: who.name, theme, use });

  return (
    <section className="shell grid items-center gap-12 pb-16 pt-10 sm:pt-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:gap-16 lg:pb-24 lg:pt-16">
      <div className="min-w-0">
        {children}
        <form onSubmit={(e) => { e.preventDefault(); window.location.assign(href); }} className="mt-8 max-w-lg">
          <label htmlFor="hero-name" className="text-sm font-medium">Your name or @handle</label>
          <div className="mt-2 flex flex-col gap-2 rounded-3xl border border-line bg-surface p-1.5 shadow-lift focus-within:border-ink/40 sm:flex-row sm:items-center sm:rounded-full">
            <input
              id="hero-name" value={raw} onChange={(e) => setRaw(e.target.value.slice(0, 40))}
              placeholder="Mira Clay" autoCapitalize="none" autoComplete="off" spellCheck={false}
              className="h-12 min-w-0 flex-1 rounded-full bg-transparent px-4 text-base font-medium outline-none placeholder:text-muted"
            />
            <Button href={href} variant="solid" size="lg" className="h-12">Claim it <PiArrowRightBold aria-hidden /></Button>
          </div>
          <p className="mt-3 text-sm text-muted">{SITE_HOST}/<b className="font-semibold text-ink">{who.handle || 'yourname'}</b>. Free. Nothing is saved until you sign in.</p>
        </form>
      </div>

      <div className="mx-auto w-full max-w-[32rem]">
        <p className="sr-only" aria-live="polite">Preview of {SITE_HOST}/{who.handle || 'yourname'} for a {use.label} page.</p>
        <div className="relative h-[27rem] overflow-hidden rounded-panel border border-line bg-surface-2 bg-[radial-gradient(60%_55%_at_50%_28%,rgb(var(--accent)/0.12),transparent)] sm:h-[33rem]">
          <div key={useKey} className="ml-initials absolute inset-x-0 top-8 flex animate-fade-up justify-center [mask-image:linear-gradient(to_bottom,black_78%,transparent)]"
            style={{ '--ini': JSON.stringify(who.initials) }} aria-hidden>
            <PhoneFrame width={300}>
              <ProfileView page={page} user={{ image: '' }} uri={who.handle || 'yourname'} preview still />
            </PhoneFrame>
          </div>
        </div>
        <div role="radiogroup" aria-label="Preview as" className="no-scrollbar -mx-4 mt-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {USES.map((u) => {
            const Icon = ICONS[u.key];
            const on = u.key === useKey;
            return (
              <button key={u.key} type="button" role="radio" aria-checked={on} onClick={() => setUseKey(u.key)}
                className={clsx('inline-flex h-11 shrink-0 items-center gap-1.5 rounded-full border px-4 text-sm font-medium transition-colors',
                  on ? 'border-ink bg-ink text-bg' : 'border-line text-muted hover:border-ink/40 hover:text-ink')}>
                <Icon className="h-4 w-4" aria-hidden />{u.label}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
