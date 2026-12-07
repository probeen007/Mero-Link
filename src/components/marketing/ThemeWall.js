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
].map(([label, tags]) => ({ label, keys: THEME_KEYS.filter((k) => THEMES[k].for.some((f) => tags.includes(f))).slice(0, 6) })).filter((t) => t.keys.length);

export default function ThemeWall() {
  const [i, setI] = useState(0);
  const tab = TABS[i];
  return (
    <div className="grid gap-6">
      <div role="radiogroup" aria-label="Kind of page" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:overflow-visible lg:px-0">
        {TABS.map((t, n) => (
          <button key={t.label} type="button" role="radio" aria-checked={n === i} onClick={() => setI(n)}
            className={clsx('h-11 shrink-0 rounded-full px-4 text-left text-sm font-semibold transition-colors',
              n === i ? 'bg-ink text-bg' : 'border border-line hover:border-ink/40')}>
            {t.label}
          </button>
        ))}
      </div>
      <ul key={tab.label} className="no-scrollbar -mx-4 flex scroll-px-4 snap-x gap-5 overflow-x-auto px-4 pb-6 pt-4 lg:mx-0 lg:px-0">
        {tab.keys.map((key, n) => (
          <li key={key} className={clsx('shrink-0 snap-start', n % 2 ? 'lg:mt-8' : '')}>
            <Link href={`/themes#${key}`} className="group block">
              <div className={clsx('overflow-hidden rounded-tile border-2 border-ink shadow-sticker transition group-hover:-translate-y-1', n % 2 ? 'lg:rotate-1' : 'lg:-rotate-1')}>
                <ThemeThumb {...demoFor(key, n)} scale={0.44} />
              </div>
              <p className="mt-3 font-display font-bold">{THEMES[key].name}</p>
              <p className="max-w-[172px] text-sm text-muted">{THEMES[key].vibe}</p>
            </Link>
          </li>
        ))}
        <li className="grid shrink-0 snap-start place-items-center self-center px-4">
          <Link href="/themes" className="inline-flex items-center gap-1.5 whitespace-nowrap font-semibold text-accent-text hover:underline">
            All {THEME_KEYS.length} themes <PiArrowRightBold aria-hidden />
          </Link>
        </li>
      </ul>
    </div>
  );
}
