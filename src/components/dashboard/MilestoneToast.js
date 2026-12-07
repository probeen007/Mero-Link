'use client';
// Small print-style moments: first visitor, 10 clicks, first share. Each shows once per page
// (localStorage), never blocks the editor, and holds still under reduced motion.
import { useCallback, useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { PiXBold } from 'react-icons/pi';
import { Character, Pattern } from '@/components/art';
import { useEditor } from './EditorProvider';
import { read, write } from './storage';

const MOMENTS = {
  visitor: { who: 'illustrator', title: 'Your first visitor', text: 'Someone opened your page. Your link works out in the world.' },
  clicks10: { who: 'producer', title: '10 clicks', text: 'People are tapping what you put there. Analytics shows which links they like.' },
  shared: { who: 'coach', title: 'Link shared', text: 'Paste it in your Instagram, TikTok or WhatsApp bio and it works from there.' },
};
const REACHED = [
  ['visitor', ({ views }) => views >= 1],
  ['clicks10', ({ clicks }) => clicks >= 10],
];

export default function Milestones() {
  const { uri, views, clicks } = useEditor();
  const [now, setNow] = useState(null);
  const reduce = useReducedMotion();
  const key = `ml.ms.${uri}`;

  const show = useCallback((id) => {
    let seen = [];
    try { seen = JSON.parse(read(key) || '[]'); } catch {}
    if (seen.includes(id)) return;
    write(key, JSON.stringify([...seen, id]));
    setNow(id);
  }, [key]);

  // Reached counts: celebrate the highest unseen one, mark the lower ones as seen quietly.
  useEffect(() => {
    const total = Object.values(clicks || {}).reduce((s, n) => s + n, 0);
    const got = REACHED.filter(([, test]) => test({ views, clicks: total })).map(([id]) => id);
    let seen = [];
    try { seen = JSON.parse(read(key) || '[]'); } catch {}
    const fresh = got.filter((id) => !seen.includes(id));
    if (!fresh.length) return;
    write(key, JSON.stringify([...seen, ...fresh]));
    setNow(fresh.at(-1));
  }, [key, views, clicks]);

  useEffect(() => {
    const onShared = () => show('shared');
    window.addEventListener('ml-shared', onShared);
    return () => window.removeEventListener('ml-shared', onShared);
  }, [show]);

  useEffect(() => {
    if (!now) return;
    const t = setTimeout(() => setNow(null), 9000);
    return () => clearTimeout(t);
  }, [now]);

  const m = now && MOMENTS[now];
  if (!m) return null;
  return (
    <motion.div
      role="status"
      initial={reduce ? false : { y: 40, opacity: 0, rotate: -2 }}
      animate={{ y: 0, opacity: 1, rotate: -0.6 }}
      transition={{ type: 'spring', stiffness: 160, damping: 16 }}
      className="print fixed inset-x-3 bottom-[4.75rem] z-30 mx-auto flex max-w-md items-center gap-3 overflow-hidden rounded-panel border-2 border-ink bg-butter p-3 pr-12 text-on-sticker shadow-sticker lg:bottom-6 lg:left-auto lg:right-6 lg:mx-0"
    >
      <Pattern kind="confetti-print" className="pointer-events-none absolute inset-0 h-full w-full opacity-15" />
      <Character who={m.who} className="relative h-20 w-16 shrink-0 text-ink" />
      <div className="relative">
        <p className="font-display text-lg font-extrabold leading-tight">{m.title}</p>
        <p className="mt-0.5 text-sm leading-snug">{m.text}</p>
      </div>
      <button type="button" onClick={() => setNow(null)} aria-label="Dismiss" className="absolute right-1 top-1 grid h-11 w-11 place-items-center rounded-full hover:bg-ink/10">
        <PiXBold aria-hidden />
      </button>
    </motion.div>
  );
}
