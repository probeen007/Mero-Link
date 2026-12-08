'use client';
// The hero's right side: the visitor's own page in front, two sample pages behind it. The front page follows the
// name typed in the claim bar ("ml:name" event), with initials as its avatar. All real ProfileView renders.
import { useEffect, useRef, useState } from 'react';
import ThemeThumb from '@/components/profile/ThemeThumb';
import { demoFor } from '@/libs/demo';
import { SITE_HOST } from '@/libs/site';
import { whoFromHandle } from './handle';

const L = (key, title, featured) => ({ key, title, url: `https://example.com/${key}`, ...(featured && { featured: true }) });
const LINKS = [L('a', 'Latest work', true), L('b', 'Shop'), L('c', 'Get in touch')];

export default function HeroStack() {
  const [handle, setHandle] = useState('');
  const front = useRef(null);
  useEffect(() => {
    const on = (e) => {
      setHandle(e.detail || '');
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) front.current?.animate([{ opacity: 0.5 }, { opacity: 1 }], { duration: 240 });
    };
    window.addEventListener('ml:name', on);
    return () => window.removeEventListener('ml:name', on);
  }, []);
  const { name, initials } = whoFromHandle(handle);
  const page = { displayName: name || 'Your name', bio: 'One link to everything I do.', theme: 'paper', bgMode: 'theme', linkStyle: 'list', buttons: { instagram: 'https://instagram.com', linkedin: 'https://linkedin.com' }, links: LINKS };
  const box = 'overflow-hidden rounded-tile border border-line shadow-lift';
  return (
    // zoom shrinks the whole 520px stage (layout included) on narrow screens.
    <div className="relative mx-auto h-[560px] w-[520px] animate-fade-up [animation-delay:.2s] [zoom:.62] sm:[zoom:.9] lg:[zoom:.8] xl:[zoom:1]" aria-hidden>
      <div className="ml-bob absolute left-0 top-14"><div className={box}><ThemeThumb {...demoFor('sakura')} scale={0.6} /></div></div>
      <div className="ml-bob absolute right-0 top-6 [animation-delay:-4s] [animation-duration:11s]"><div className={box}><ThemeThumb {...demoFor('ocean')} scale={0.6} /></div></div>
      <div ref={front} className="absolute left-[119px] top-0 z-10 w-[282px]">
        <div className={`ml-initials ${box} shadow-[0_24px_48px_-20px_rgb(var(--ink)/0.35)]`} style={{ '--ini': JSON.stringify(initials) }}>
          <ThemeThumb page={page} user={{ image: '' }} uri={handle || 'yourname'} scale={0.72} />
        </div>
        <p className="mt-3 truncate text-center font-mono text-xs text-ink">{SITE_HOST}/{handle || 'yourname'}</p>
      </div>
    </div>
  );
}
