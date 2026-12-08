'use client';
// A working copy of the editor next to the page it edits. While in view and untouched, a quiet script types,
// picks themes and adds a link. Any focus or click stops it for good. Nothing is saved or sent anywhere.
// Without JS or under reduced motion it shows the finished state and stays interactive.
import { useEffect, useRef, useState } from 'react';
import clsx from 'clsx';
import { PiPlusBold } from 'react-icons/pi';
import ProfileView from '@/components/profile/ProfileView';
import ThemeThumb from '@/components/profile/ThemeThumb';
import { Button, Field } from '@/components/ui';
import { THEMES } from '@/libs/themes';
import { demoFor } from '@/libs/demo';
import { whoFromHandle } from './handle';
import './marketing.css';

const NAME = 'Mira Clay';
const BIO = 'Ceramics from a small studio. New mugs every month.';
const PICKS = ['paper', 'sakura', 'ocean', 'midnight', 'aurora', 'sprint'];
const SPIN = ['paper', 'sakura', 'ocean']; // themes the script steps through, in order
const L = (key, title, featured) => ({ key, title, url: `https://example.com/${key}`, ...(featured && { featured: true }) });
const LINKS = [L('a', 'Shop the new mugs', true), L('b', 'Join the pottery class'), L('c', 'Wholesale enquiries')];
const DONE = { name: NAME, bio: BIO, theme: 'ocean', links: LINKS };
const START = { name: '', bio: '', theme: 'paper', links: LINKS.slice(0, 2) };
const RING = 'border-accent ring-2 ring-accent/40';

export default function LiveEditor() {
  const [s, setS] = useState(DONE);
  const [active, setActive] = useState(null);
  const box = useRef(null);
  const ctl = useRef({ stopped: false, hero: '', ids: [], seen: 0 });
  const set = (patch) => setS((v) => ({ ...v, ...patch }));

  useEffect(() => {
    const c = ctl.current;
    const clear = () => { c.ids.forEach(clearTimeout); c.ids = []; };
    const onHero = (e) => { c.hero = whoFromHandle(e.detail).name; set({ name: c.hero || (c.stopped ? '' : NAME) }); };
    window.addEventListener('ml:name', onHero);

    // One pass of the script. Each step is a timeout queued at an absolute offset; the last one starts the next pass.
    function cycle() {
      let t = 0;
      const at = (ms, fn) => { t += ms; c.ids.push(setTimeout(fn, t)); };
      at(0, () => { setS({ ...START, name: c.hero }); setActive('name'); });
      if (!c.hero) for (let i = 1; i <= NAME.length; i++) at(i === 1 ? 600 : 110, () => set({ name: NAME.slice(0, i) }));
      at(500, () => setActive('bio'));
      for (let i = 1; i <= BIO.length; i++) at(i === 1 ? 300 : 38, () => set({ bio: BIO.slice(0, i) }));
      at(500, () => setActive('theme'));
      SPIN.slice(1).forEach((k) => at(1300, () => set({ theme: k })));
      at(1300, () => setActive('links'));
      at(900, () => set({ links: LINKS }));
      at(2200, () => { setActive(null); cycle(); });
    }

    let io;
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!calm && box.current) {
      io = new IntersectionObserver(([e]) => {
        clear();
        if (e.isIntersecting && !c.stopped) cycle();
      }, { threshold: 0.4 });
      io.observe(box.current);
    }
    return () => { clear(); io?.disconnect(); window.removeEventListener('ml:name', onHero); };
  }, []);

  // The visitor takes over: stop the script and keep whatever is on screen.
  const take = () => { const c = ctl.current; c.stopped = true; c.ids.forEach(clearTimeout); c.ids = []; setActive(null); };
  const addLink = () => set({ links: [...s.links, L(`n${s.links.length}-${Date.now() % 1000}`, 'New link')].slice(0, 6) });
  const page = { displayName: s.name || 'Your name', bio: s.bio, theme: s.theme, bgMode: 'theme', linkStyle: 'list', links: s.links, buttons: { instagram: 'https://instagram.com', youtube: 'https://youtube.com' } };

  return (
    <div ref={box} className="grid gap-10 lg:grid-cols-[minmax(0,32rem)_390px] lg:justify-between lg:gap-12">
      <div onFocusCapture={take} onPointerDownCapture={take}>
        <div className="grid gap-5 rounded-tile border border-line bg-surface p-5 sm:p-6">
          <Field label="Name" htmlFor="le-name">
            <input id="le-name" className={clsx('field', active === 'name' && RING)} value={s.name} maxLength={40} placeholder="Your name" onChange={(e) => set({ name: e.target.value })} />
          </Field>
          <Field label="Bio" htmlFor="le-bio">
            <input id="le-bio" className={clsx('field', active === 'bio' && RING)} value={s.bio} maxLength={80} placeholder="One line about you" onChange={(e) => set({ bio: e.target.value })} />
          </Field>
          <div className="grid gap-1.5">
            <span className="text-sm font-medium">Theme</span>
            <div role="group" aria-label="Theme" className={clsx('-m-1 flex flex-wrap gap-2 rounded-field p-1 transition-shadow', active === 'theme' && 'ring-2 ring-accent/40')}>
              {PICKS.map((k, n) => (
                <button key={k} type="button" aria-pressed={s.theme === k} aria-label={THEMES[k].name} onClick={() => set({ theme: k })}
                  className={clsx('overflow-hidden rounded-[10px] border-2 transition-colors', s.theme === k ? 'border-ink' : 'border-transparent hover:border-line')}>
                  <ThemeThumb {...demoFor(k, n)} scale={0.16} />
                </button>
              ))}
            </div>
          </div>
          <div className="grid gap-1.5">
            <span className="text-sm font-medium">Links</span>
            {s.links.map((l) => (
              <input key={l.key} aria-label="Link title" className="field" value={l.title} maxLength={40}
                onChange={(e) => set({ links: s.links.map((x) => (x.key === l.key ? { ...x, title: e.target.value } : x)) })} />
            ))}
            <Button variant="secondary" size="sm" onClick={addLink} disabled={s.links.length >= 6} className={clsx('w-fit transition-shadow', active === 'links' && 'ring-2 ring-accent/60')}>
              <PiPlusBold aria-hidden /> Add link
            </Button>
          </div>
        </div>
        <p className="mt-3 text-sm text-muted">Try it. Nothing is saved.</p>
      </div>

      <div aria-hidden inert className="relative h-[640px] w-full max-w-[390px] overflow-hidden rounded-tile border border-line shadow-lift">
        <div key={s.theme} className="absolute inset-0 animate-[ml-fade_.6s_ease] [transform:translateZ(0)]">
          <ProfileView page={page} user={{ image: '/images/demo/mira.webp' }} uri="miraclay" preview />
        </div>
      </div>
    </div>
  );
}
