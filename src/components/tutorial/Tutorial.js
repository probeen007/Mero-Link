'use client';
// The animated tour: four chapters (claim, links, theme, share), built from the real ProfileView plus
// editor rows made of the dashboard primitives in ui.js. Everything on screen is derived from (chapter, tick),
// so play, pause and chapter jumps are just state changes.
// Autoplays only while in view. Under reduced motion it never plays: each chapter shows its finished state
// and the buttons step through. Captions are real text in a live region; the visual stage is aria-hidden.
import { useEffect, useRef, useState } from 'react';
import { SITE_HOST } from '@/libs/site';
import clsx from 'clsx';
import { useInView, useReducedMotion } from 'framer-motion';
import { PiPlayFill, PiPauseFill, PiCaretLeftBold, PiCaretRightBold, PiDotsSixVerticalBold, PiCopyBold, PiCheckBold, PiPlusBold } from 'react-icons/pi';
import ProfileView from '@/components/profile/ProfileView';
import PhoneFrame from '@/components/marketing/PhoneFrame';
import { initialsOf } from '@/libs/text';
import '@/components/marketing/marketing.css';
import { Badge, Button, Card, Field, Switch } from '@/components/ui';
import { THEMES } from '@/libs/themes';

const TICK = 600;
const HANDLE = 'miraclay';
const LINKS = [
  { key: 't1', title: 'Shop the mugs', url: 'https://example.com/shop', featured: true },
  { key: 't2', title: 'Pottery class', subtitle: '6 seats per class', url: 'https://example.com/class' },
  { key: 't3', title: 'Wholesale', url: 'https://example.com/wholesale' },
];
const THEME_PICKS = ['paper', 'sticker', 'botanical'];

export const CHAPTERS = [
  { id: 'claim', title: 'Claim your name', len: 14, captions: [`Type the name you want. ${SITE_HOST}/miraclay is free.`, 'Claim it and your page exists.'] },
  { id: 'links', title: 'Add your links', len: 14, captions: ['Add a link: a title and where it goes.', 'Your page updates as you type. Nothing to publish.'] },
  { id: 'theme', title: 'Pick a theme', len: 14, captions: ['Try a look. Your links stay exactly where they are.', 'Settle on the one that feels like you.'] },
  { id: 'share', title: 'Share and see who taps', len: 16, captions: ['Copy your link into your bio, or print the QR code.', 'See views and taps for each link. These numbers are an example.'] },
];

function stateFor(ch, tick) {
  const typed = HANDLE.slice(0, Math.max(0, tick - 1));
  if (ch === 0) {
    const claimed = tick >= 12;
    return { name: claimed ? 'Mira Gurung' : typed || 'Your name', photo: claimed, links: [], theme: 'paper', bio: claimed ? 'Hand-thrown ceramics from a tiny studio near Durbar Square.' : '' };
  }
  const count = ch === 1 ? (tick >= 11 ? 3 : tick >= 7 ? 2 : tick >= 3 ? 1 : 0) : 3;
  const theme = ch === 1 ? 'paper' : ch === 2 ? THEME_PICKS[tick >= 9 ? 2 : tick >= 4 ? 1 : 0] : 'botanical';
  return { name: 'Mira Gurung', photo: true, links: LINKS.slice(0, count), theme, count, bio: 'Hand-thrown ceramics from a tiny studio near Durbar Square.' };
}

const Fake = ({ children, className }) => <div className={clsx('flex h-11 items-center rounded-field border border-line bg-bg px-3.5 text-[15px] font-medium', className)}>{children}</div>;

function Pane({ ch, tick }) {
  if (ch === 0) {
    const typed = HANDLE.slice(0, Math.max(0, tick - 1));
    const done = typed.length === HANDLE.length;
    return (
      <div className="grid gap-4">
        <Field label="Your address" hint="Letters, numbers, dashes and underscores.">
          <Fake><span className="text-muted">{SITE_HOST}/</span>{typed}<span className={clsx('ml-px h-5 w-px bg-ink', tick % 2 ? 'opacity-100' : 'opacity-0')} /></Fake>
        </Field>
        <div className="flex items-center gap-3">
          <Button className={clsx('transition-transform', tick === 12 && 'scale-95')} variant={done ? 'primary' : 'secondary'}>Claim it</Button>
          {done && <Badge tone="lime"><PiCheckBold aria-hidden /> Available</Badge>}
        </div>
      </div>
    );
  }
  if (ch === 1) {
    const n = stateFor(1, tick).count;
    return (
      <div className="grid gap-3">
        <Button variant="secondary" size="sm" className={clsx('w-fit transition-transform', [2, 6, 10].includes(tick) && 'scale-95')}><PiPlusBold aria-hidden /> Add link</Button>
        {LINKS.slice(0, n).map((l) => (
          <Card key={l.key} className="flex items-center gap-3 p-3">
            <PiDotsSixVerticalBold className="h-5 w-5 shrink-0 text-muted" aria-hidden />
            <div className="min-w-0 flex-1">
              <p className="truncate text-[15px] font-semibold">{l.title}</p>
              <p className="truncate font-mono text-xs text-muted">{l.url.replace('https://', '')}</p>
            </div>
            <Switch checked onChange={() => {}} label="Show link" />
          </Card>
        ))}
        {n === 0 && <Card className="grid h-20 place-items-center border-dashed text-sm text-muted">No links yet</Card>}
      </div>
    );
  }
  if (ch === 2) {
    const sel = tick >= 9 ? 2 : tick >= 4 ? 1 : 0;
    return (
      <div className="grid gap-3">
        <p className="text-sm font-medium">Theme</p>
        <div className="grid grid-cols-3 gap-2">
          {THEME_PICKS.map((k, i) => (
            <div key={k} className={clsx('grid gap-2 rounded-tile border-2 p-2 transition-colors', i === sel ? 'border-ink' : 'border-line')}>
              <span className="h-14 rounded-lg border border-line" style={{ background: THEMES[k].bg }} />
              <span className="truncate text-xs font-semibold">{THEMES[k].name}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-field border border-line px-3.5 py-2.5 text-sm font-medium">Animated background <Switch checked onChange={() => {}} label="Animated background" /></div>
      </div>
    );
  }
  const copied = tick >= 4;
  const views = Math.round(tick * 3.1 + 2);
  const taps = [0.6, 0.35, 0.2].map((f) => Math.round(tick * 1.4 * f));
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-2">
        <Fake className="min-w-0 flex-1 font-mono text-sm"><span className="truncate">{SITE_HOST}/{HANDLE}</span></Fake>
        <Button variant={copied ? 'secondary' : 'primary'} size="md" className={clsx(tick === 3 && 'scale-95')}>{copied ? <><PiCheckBold aria-hidden /> Copied</> : <><PiCopyBold aria-hidden /> Copy</>}</Button>
      </div>
      <Card className="grid gap-3 p-4">
        <div className="flex items-baseline justify-between"><p className="text-sm font-medium">Views</p><p className="font-mono text-2xl font-semibold">{views}</p></div>
        {LINKS.map((l, i) => (
          <div key={l.key} className="grid gap-1">
            <div className="flex justify-between text-xs"><span className="truncate">{l.title}</span><span className="font-mono">{taps[i]} taps</span></div>
            <span className="h-1.5 rounded-full bg-accent transition-[width] duration-500" style={{ width: `${Math.min(100, taps[i] * 18)}%` }} />
          </div>
        ))}
      </Card>
    </div>
  );
}

export default function Tutorial({ className }) {
  const reduce = useReducedMotion();
  const boxRef = useRef(null);
  const inView = useInView(boxRef, { amount: 0.4 });
  const [s, setS] = useState({ ch: 0, tick: 0 });
  const [wantPlay, setWantPlay] = useState(true);
  const run = wantPlay && inView && !reduce;

  useEffect(() => {
    if (reduce) setS((v) => ({ ...v, tick: CHAPTERS[v.ch].len - 1 }));
  }, [reduce]);

  useEffect(() => {
    if (!run) return;
    const id = setInterval(() => setS(({ ch, tick }) => (tick + 1 >= CHAPTERS[ch].len ? { ch: (ch + 1) % CHAPTERS.length, tick: 0 } : { ch, tick: tick + 1 })), TICK);
    return () => clearInterval(id);
  }, [run]);

  const go = (ch) => { setS({ ch, tick: reduce ? CHAPTERS[ch].len - 1 : 0 }); if (!reduce) setWantPlay(true); };
  const step = (d) => go((s.ch + d + CHAPTERS.length) % CHAPTERS.length);
  const c = CHAPTERS[s.ch];
  const v = stateFor(s.ch, s.tick);
  const page = { displayName: v.name, bio: v.bio, theme: v.theme, bgMode: 'theme', linkStyle: 'list', links: v.links, buttons: v.photo ? { instagram: 'https://instagram.com', whatsapp: 'https://wa.me' } : {} };
  const initials = initialsOf(v.name.replace(/[^\p{L} ]/gu, '').split(/\s+/).filter(Boolean));

  return (
    <div ref={boxRef} className={clsx('mx-auto w-full max-w-4xl', className)}>
      <div aria-hidden inert className="grid items-center gap-6 rounded-panel border-2 border-ink bg-surface p-5 shadow-sticker sm:p-8 md:grid-cols-[minmax(0,1fr)_15rem]">
        <div className="min-h-[12rem] min-w-0">
          <p className="mb-4 font-display text-xl font-bold">{c.title}</p>
          <Pane ch={s.ch} tick={s.tick} />
        </div>
        <div className={clsx('mx-auto', !v.photo && 'ml-initials')} style={{ '--ini': JSON.stringify(initials) }}>
          <PhoneFrame width={260}><ProfileView page={page} user={{ image: v.photo ? '/images/demo/mira.webp' : '' }} uri={HANDLE} preview still /></PhoneFrame>
        </div>
      </div>

      <p className="mt-5 min-h-[3.25rem] max-w-prose font-medium" aria-live="polite">
        <span className="font-display font-bold">{c.title}. </span>{c.captions[s.tick * 2 >= c.len ? 1 : 0]}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-3">
        {reduce ? (
          <>
            <Button variant="secondary" size="icon" aria-label="Previous step" onClick={() => step(-1)}><PiCaretLeftBold aria-hidden /></Button>
            <Button variant="secondary" size="icon" aria-label="Next step" onClick={() => step(1)}><PiCaretRightBold aria-hidden /></Button>
          </>
        ) : (
          <Button variant="ink" size="icon" className="h-11 w-11" aria-label={wantPlay ? 'Pause the tour' : 'Play the tour'} onClick={() => setWantPlay((p) => !p)}>
            {wantPlay ? <PiPauseFill aria-hidden /> : <PiPlayFill aria-hidden />}
          </Button>
        )}
        <ol className="grid min-w-0 flex-1 grid-cols-2 gap-2 sm:grid-cols-4">
          {CHAPTERS.map((x, i) => (
            <li key={x.id}>
              <button type="button" onClick={() => go(i)} aria-current={i === s.ch ? 'step' : undefined}
                className={clsx('relative min-h-11 w-full overflow-hidden rounded-full border px-3 py-1 text-sm font-semibold leading-tight', i === s.ch ? 'border-ink' : 'border-line text-muted hover:text-ink')}>
                <span aria-hidden className="absolute inset-y-0 left-0 w-full origin-left bg-accent/25 transition-transform duration-[600ms] ease-linear"
                  style={{ transform: `scaleX(${i < s.ch ? 1 : i === s.ch ? (reduce ? 1 : (s.tick + 1) / c.len) : 0})` }} />
                <span className="relative">{x.title}</span>
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
