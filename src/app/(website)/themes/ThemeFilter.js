'use client';
import { useEffect, useState } from 'react';
import clsx from 'clsx';

// Chips filter the server-rendered cards (each <li data-g="ids">) with one CSS rule, so the thumbnails stay server components.
// The choice lives in ?for= so a filtered view can be linked.
export default function ThemeFilter({ groups, counts, total, children }) {
  const [active, setActive] = useState('all');
  useEffect(() => {
    const f = new URLSearchParams(window.location.search).get('for');
    if (f && groups.some((g) => g.id === f)) setActive(f);
  }, [groups]);

  const pick = (id) => {
    setActive(id);
    window.history.replaceState(null, '', id === 'all' ? window.location.pathname : `?for=${id}`);
  };
  const shown = active === 'all' ? total : counts[active];
  const chips = [{ id: 'all', label: 'All themes' }, ...groups];

  return (
    <div>
      {active !== 'all' && <style>{`.tgrid > li:not([data-g~="${active}"]){display:none}`}</style>}
      <div className="sticky top-16 z-10 -mx-4 border-b border-line bg-bg/95 px-4 py-3 sm:-mx-6 sm:px-6 lg:top-[72px]">
        <ul className="flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0" aria-label="Filter themes by use">
          {chips.map((c) => (
            <li key={c.id} className="shrink-0">
              <button
                type="button"
                aria-pressed={active === c.id}
                onClick={() => pick(c.id)}
                className={clsx(
                  'h-11 rounded-full border px-4 text-sm font-semibold transition-colors',
                  active === c.id ? 'border-ink bg-ink text-bg' : 'border-line bg-surface text-ink hover:border-ink',
                )}
              >
                {c.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <p className="mt-5 text-sm text-muted" aria-live="polite">{shown} {shown === 1 ? 'theme' : 'themes'}</p>
      <div className="mt-6">{children}</div>
    </div>
  );
}
