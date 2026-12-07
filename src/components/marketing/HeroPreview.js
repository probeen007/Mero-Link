'use client';
import { useEffect, useState } from 'react';
import clsx from 'clsx';
import { motion, useReducedMotion } from 'framer-motion';
import { PiArrowRightBold, PiVideoCameraBold, PiMusicNotesBold, PiBriefcaseBold, PiGameControllerBold, PiHeartBold, PiBarbellBold, PiForkKnifeBold } from 'react-icons/pi';
import ProfileView from '@/components/profile/ProfileView';
import { Button, Segmented } from '@/components/ui';
import { THEMES } from '@/libs/themes';
import PhoneFrame from './PhoneFrame';
import { USES, parseWho, previewPage, claimHref } from './previewData';
import './marketing.css';

const ICONS = { creator: PiVideoCameraBold, music: PiMusicNotesBold, business: PiBriefcaseBold, gaming: PiGameControllerBold, wedding: PiHeartBold, fitness: PiBarbellBold, food: PiForkKnifeBold };
const OPTIONS = USES.map((u) => ({ value: u.key, label: u.label, icon: ICONS[u.key] }));

// The hero: headline (children), the name preview controls, and the real profile in a phone in front of an illustrated scene.
// Typing is debounced; the phone box has a fixed size so nothing shifts.
export default function HeroPreview({ children, scene }) {
  const reduce = useReducedMotion();
  const [raw, setRaw] = useState('');
  const [q, setQ] = useState('');
  const [useKey, setUseKey] = useState('creator');
  const [theme, setTheme] = useState(USES[0].themes[0]);

  useEffect(() => {
    const id = setTimeout(() => setQ(raw), 160);
    return () => clearTimeout(id);
  }, [raw]);

  const use = USES.find((u) => u.key === useKey);
  const who = parseWho(q);
  const pick = (key) => { setUseKey(key); setTheme(USES.find((u) => u.key === key).themes[0]); };
  const page = previewPage({ name: who.name, theme, use });

  return (
    <section className="shell grid items-center gap-10 pb-16 pt-8 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:gap-8 lg:pb-24 lg:pt-14">
      <div className="min-w-0">
        {children}
        <form onSubmit={(e) => { e.preventDefault(); window.location.assign(claimHref(who.handle, theme)); }}
          className="mt-8 grid max-w-xl gap-4 rounded-panel border-2 border-ink bg-surface p-4 shadow-sticker sm:p-5">
          <label className="grid gap-1.5 text-sm font-semibold">
            Your name or @handle
            <input
              value={raw}
              onChange={(e) => setRaw(e.target.value.slice(0, 40))}
              placeholder="Mira Gurung"
              autoCapitalize="none" autoComplete="off" spellCheck={false}
              className="h-12 w-full rounded-field border border-line bg-bg px-3.5 text-base font-semibold outline-none placeholder:font-normal placeholder:text-muted focus:border-ink"
            />
          </label>
          <div className="grid gap-1.5">
            <span className="text-sm font-semibold">What is your page for?</span>
            <Segmented value={useKey} onChange={pick} options={OPTIONS} label="What is your page for?" />
          </div>
          <div className="grid gap-1.5">
            <span className="text-sm font-semibold">Pick a look</span>
            <div role="radiogroup" aria-label="Pick a look" className="flex flex-wrap gap-2">
              {use.themes.map((key) => {
                const t = THEMES[key];
                const on = key === theme;
                return (
                  <button key={key} type="button" role="radio" aria-checked={on} onClick={() => setTheme(key)}
                    className={clsx('inline-flex h-11 items-center gap-2 rounded-full border-2 px-4 text-sm font-semibold transition-colors', on ? 'border-ink bg-surface-2' : 'border-line hover:border-ink/40')}>
                    <span aria-hidden className="h-5 w-5 rounded-full border border-ink/30" style={{ background: t.bg }} />
                    {t.name}
                  </button>
                );
              })}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <Button href={claimHref(who.handle, theme)} size="lg">Claim it <PiArrowRightBold aria-hidden /></Button>
            <p className="text-sm text-muted">merolink.me/<b className="text-ink">{who.handle || 'yourname'}</b>. Nothing is saved until you sign in.</p>
          </div>
        </form>
      </div>

      <div className="relative mx-auto w-full max-w-[34rem]">
        <div className="absolute inset-x-0 bottom-0">{scene}</div>
        <div className="relative flex justify-center">
          <p className="sr-only" aria-live="polite">Preview of merolink.me/{who.handle || 'yourname'} in the {THEMES[theme].name} theme.</p>
          <motion.div key={`${useKey}-${theme}`} initial={reduce ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
            className="ml-initials w-[17.5rem] max-w-full" style={{ '--ini': JSON.stringify(who.initials) }} aria-hidden>
            <PhoneFrame>
              <ProfileView page={page} user={{ image: '' }} uri={who.handle || 'yourname'} preview still />
            </PhoneFrame>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
