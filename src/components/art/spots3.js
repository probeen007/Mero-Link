// Wide pieces: link garland.
import { Flutter } from './motion';

const CARD_INKS = ['sky', 'pink', 'lime', 'butter', 'coral'];
const FILL = { sky: 'fill-sky', pink: 'fill-pink', lime: 'fill-lime', butter: 'fill-butter', coral: 'fill-accent' };

// A garland of link cards pinned to a string. Client leaf: each card sways from its pin.
export function LinkGarland({ className, count = 9, sag = 40 }) {
  const cards = Array.from({ length: count }, (_, i) => {
    const u = (i + 0.5) / count;
    const t = 0.07 + 0.86 * u; // keep the end cards (and their sway) inside the box
    return { t, y: 12 + sag * 4 * t * (1 - t) - 2, ink: CARD_INKS[i % 5], delay: (i % 5) * 0.4 };
  });
  return (
    <div aria-hidden className={`relative h-[104px] w-full text-ink ${className || ''}`}>
      <svg viewBox="0 0 800 104" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        <path d={`M0 12Q400 ${12 + sag * 2} 800 12`} fill="none" stroke="currentColor" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      {cards.map(({ t, y, ink, delay }) => (
        <Flutter key={t} className="absolute w-11 -translate-x-1/2 sm:w-14" delay={delay} deg={3.5} style={{ left: `${t * 100}%`, top: y }}>
          <svg viewBox="0 0 56 62" className="block h-auto w-full">
            <path d="M6 16h44a4 4 0 0 1 4 4v34a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4Z" className={FILL[ink]} />
            <path d="M6 16h44a4 4 0 0 1 4 4v34a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4Z" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <circle cx="14" cy="28" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M24 28h20M12 42h32M12 49h20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            <rect x="22" y="4" width="12" height="20" rx="3" className="fill-surface" stroke="currentColor" strokeWidth="2" />
            <path d="M28 4v20" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </Flutter>
      ))}
    </div>
  );
}
