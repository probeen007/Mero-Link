import ThemeThumb from '@/components/profile/ThemeThumb';
import { demoFor } from '@/libs/demo';
import { SITE_HOST } from '@/libs/site';

// Eight different people, eight different themes. Real ProfileView renders, no device frame.
const THEMES = ['editorial', 'synthwave', 'sakura', 'midnight', 'ocean', 'arcade', 'aurora', 'sprint'];
const DROP = ['mt-0', 'mt-10', 'mt-4', 'mt-14', 'mt-2', 'mt-12', 'mt-6', 'mt-16'];
const DY = ['10px', '-14px']; // two lanes, drifting opposite ways on scroll
const PAGES = THEMES.map((t) => demoFor(t));

function Row({ hidden }) {
  return (
    <ul className="flex shrink-0 gap-5 pr-5" aria-hidden={hidden || undefined}>
      {PAGES.map((p, i) => (
        <li key={p.uri} className={`ml-lane shrink-0 ${DROP[i]}`} style={{ '--dy': DY[i % 2] }}>
          <div className="overflow-hidden rounded-tile border border-line shadow-lift"><ThemeThumb {...p} scale={0.62} /></div>
          <p className="mt-3 truncate font-mono text-[11px] text-muted">{SITE_HOST}/{p.uri}</p>
        </li>
      ))}
    </ul>
  );
}

// The page's one marquee. Slow, pauses on hover, and under reduced motion it stops and the strip scrolls by hand.
export default function Strip() {
  return (
    <section aria-label="Example pages" className="relative">
      <div tabIndex={0} className="no-scrollbar overflow-x-auto pb-4 motion-safe:overflow-hidden">
      <div className="group flex w-max motion-safe:animate-[marquee_110s_linear_infinite] motion-safe:hover:[animation-play-state:paused]">
        <Row />
        <div className="contents motion-reduce:hidden"><Row hidden /></div>
      </div>
      </div>
    </section>
  );
}
