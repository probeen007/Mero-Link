'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import clsx from 'clsx';
import { PiCheckBold, PiArrowRightBold } from 'react-icons/pi';
import { Button } from '@/components/ui';
import { useEditor } from './EditorProvider';
import { read, write } from './storage';

// "Theme chosen": the model default is sticker, so anything else counts, or a pick made in Appearance or at claim.
function useItems() {
  const { draft, uri } = useEditor();
  const [picked, setPicked] = useState(false);
  useEffect(() => setPicked(read(`ml.theme.${uri}`) === '1'), [uri, draft.theme]);
  const links = draft.links.filter((l) => l.type !== 'header' && l.url?.trim()).length;
  const socials = Object.values(draft.buttons).filter((v) => v?.trim()).length;
  return [
    { id: 'photo', label: 'Add a photo', done: !!draft.avatar, href: '/settings', cta: 'Add photo' },
    { id: 'bio', label: 'Write a short bio', done: !!draft.bio.trim(), href: '/settings', cta: 'Write bio' },
    { id: 'links', label: links >= 3 ? 'Add 3 links' : `Add 3 links (${links} so far)`, done: links >= 3, href: '/account', cta: 'Add links' },
    { id: 'theme', label: 'Choose a theme', done: picked || draft.theme !== 'sticker', href: '/appearance', cta: 'Pick theme' },
    { id: 'social', label: 'Add a social icon', done: socials >= 1, href: '/account#socials-h', cta: 'Add social' },
  ];
}

export default function Checklist() {
  const { uri } = useEditor();
  const items = useItems();
  const left = items.filter((i) => !i.done);
  const [hidden, setHidden] = useState(true); // true until storage is read, so a finished card never flashes
  useEffect(() => setHidden(read(`ml.checklist.${uri}`) === '1'), [uri]);

  if (left.length === 0) {
    if (hidden) return null;
    return (
      <div className="flex items-center gap-3 rounded-panel bg-lime p-4 text-on-sticker">
        <PiCheckBold className="h-5 w-5 shrink-0" aria-hidden />
        <p className="flex-1 font-semibold">Your page is complete. Everything people need is on it.</p>
        <Button size="sm" variant="secondary" onClick={() => { write(`ml.checklist.${uri}`, '1'); setHidden(true); }}>Dismiss</Button>
      </div>
    );
  }

  return (
    <section aria-labelledby="check-h" className="rounded-panel border border-line bg-surface p-4 sm:p-5">
      <h2 id="check-h" className="font-display text-lg font-bold">Finish your page</h2>
      <p className="text-sm text-muted">{left.length} {left.length === 1 ? 'thing' : 'things'} left so people know it is you.</p>
      <ul className="mt-3 grid gap-x-8 gap-y-1 sm:grid-flow-col sm:grid-cols-2 sm:grid-rows-3">
        {items.map((i) => (
          <li key={i.id} className="flex min-h-11 items-center gap-3">
            <span className={clsx('grid h-6 w-6 shrink-0 place-items-center rounded-full border-2', i.done ? 'border-ink bg-ink text-bg' : 'border-line')} aria-hidden>
              {i.done && <PiCheckBold className="h-3.5 w-3.5" />}
            </span>
            <span className={clsx('flex-1 text-[15px]', i.done && 'text-muted line-through')}>
              {i.label}
              {i.done && <span className="sr-only"> (done)</span>}
            </span>
            {!i.done && (
              <Link href={i.href} className="inline-flex h-11 items-center gap-1 rounded-full px-2 text-sm font-semibold text-accent-text hover:underline">
                {i.cta} <PiArrowRightBold aria-hidden />
              </Link>
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}
