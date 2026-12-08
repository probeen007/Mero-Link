'use client';
import { useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { PiArrowRightBold } from 'react-icons/pi';
import ThemeThumb from '@/components/profile/ThemeThumb';
import { THEMES, THEME_KEYS } from '@/libs/themes';
import { demoFor } from '@/libs/demo';

// Each tab lists the themes whose `for` tags match, so new themes show up here without edits.
const TABS = [
  ['Music', ['music']], ['Business', ['business', 'professional', 'corporate']], ['Gaming', ['gaming', 'streamer']],
  ['Weddings and events', ['wedding', 'events']], ['Fitness and wellness', ['fitness', 'wellness']], ['Food and cafes', ['food', 'cafe']],
  ['Photography', ['photography']], ['Developers', ['developer']], ['Teachers', ['education', 'teacher']], ['Community', ['nonprofit', 'community']],
  ['Kids and family', ['kids', 'family']], ['Fashion and luxury', ['luxury', 'fashion']], ['Outdoors and travel', ['outdoor', 'travel']], ['Art and design', ['art', 'design']],
].map(([label, tags]) => ({ label, keys: THEME_KEYS.filter((k) => THEMES[k].for.some((f) => tags.includes(f))).slice(0, 8) })).filter((t) => t.keys.length);

// One theme large, the rest of the group as small pages you pick from.
export default function ThemeWall() {
  const [i, setI] = useState(0);
  const [pick, setPick] = useState(0);
  const tab = TABS[i];
  const key = tab.keys[pick] || tab.keys[0];
  const setTab = (n) => { setI(n); setPick(0); };
  return (
    <div className="grid gap-8">
      <div role="radiogroup" aria-label="Kind of page" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
        {TABS.map((t, n) => (
          <button key={t.label} type="button" role="radio" aria-checked={n === i} onClick={() => setTab(n)}
            className={clsx('h-11 shrink-0 rounded-full px-4 text-sm font-medium transition-colors', n === i ? 'bg-ink text-bg' : 'border border-line text-muted hover:border-ink/40 hover:text-ink')}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="grid gap-8 sm:grid-cols-[auto_1fr] sm:items-start lg:gap-14">
        <div>
          <div className="mx-auto w-fit overflow-hidden rounded-tile border border-line shadow-lift sm:mx-0"><div key={key} className="animate-[ml-fade_.45s_ease]"><ThemeThumb {...demoFor(key, pick)} scale={0.8} /></div></div>
          <p className="mt-4 font-display text-xl font-semibold">{THEMES[key].name}</p>
          <p className="max-w-[312px] text-muted">{THEMES[key].vibe}</p>
        </div>
        <div>
          <ul key={tab.label} className="grid grid-cols-[repeat(auto-fill,minmax(9.75rem,1fr))] content-start gap-3">
            {tab.keys.map((k, n) => (
              <li key={k}>
                <button type="button" aria-pressed={n === pick} aria-label={`Show the ${THEMES[k].name} theme`} onClick={() => setPick(n)}
                  className={clsx('block rounded-tile border p-1 transition-colors', n === pick ? 'border-ink' : 'border-transparent hover:border-line')}>
                  <span className="block overflow-hidden rounded-[10px]">
                    <ThemeThumb {...demoFor(k, n)} scale={0.4} />
                  </span>
                  <span className="mt-1.5 block truncate text-left text-xs font-medium">{THEMES[k].name}</span>
                </button>
              </li>
            ))}
          </ul>
          <Link href="/themes" className="mt-6 inline-flex items-center gap-1.5 font-semibold text-accent-text hover:underline">
            All {THEME_KEYS.length} themes <PiArrowRightBold aria-hidden />
          </Link>
        </div>
      </div>
    </div>
  );
}
