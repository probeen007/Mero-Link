// Tileable pattern library. <Pattern kind="bunting" className="h-6 text-ink" /> fills its box with a seamless tile.
// Colour comes from currentColor plus the brand inks, so it works on paper and on charcoal.
import { useId } from 'react';
import clsx from 'clsx';

const T = {
  // Dhaka cloth, an accent only: diamond with a stepped core and triangle corners.
  dhaka: {
    w: 28, h: 28,
    body: (
      <>
        <path d="M14 2 26 14 14 26 2 14Z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M14 8 20 14 14 20 8 14Z" className="fill-accent" />
        <path d="M0 0 7 0 0 7Z M28 0 21 0 28 7Z M0 28 7 28 0 21Z M28 28 21 28 28 21Z" className="fill-butter" />
        <circle cx="14" cy="14" r="1.6" fill="currentColor" />
      </>
    ),
  },
  // Bunting: a swag of pennants in the print inks.
  bunting: {
    w: 56, h: 30,
    body: (
      <>
        <path d="M0 4Q14 14 28 4T56 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M3 6.5 13 8.5 7 21Z" className="fill-sky" />
        <path d="M16 9.5 26 9.5 21 23Z" className="fill-accent" />
        <path d="M31 9 41 8 35 21Z" className="fill-lime" />
        <path d="M44 7.5 54 5.5 49 19Z" className="fill-butter" />
      </>
    ),
  },
  // Sticker sheet: die-cut shapes with an ink edge.
  'sticker-sheet': {
    w: 84, h: 84,
    body: (
      <g strokeWidth="1.6" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
        <circle cx="20" cy="20" r="12" className="fill-sky" />
        <circle cx="16" cy="18" r="1.3" fill="currentColor" stroke="none" /><circle cx="24" cy="18" r="1.3" fill="currentColor" stroke="none" />
        <path d="M14 24q6 5 12 0" fill="none" />
        <path d="M60 8l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1Z" className="fill-butter" />
        <rect x="8" y="50" width="26" height="22" rx="6" className="fill-pink" />
        <path d="M14 62h14M14 67h8" fill="none" />
        <path d="M52 50h22a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6H52a6 6 0 0 1-6-6V56a6 6 0 0 1 6-6Z" className="fill-lime" />
        <circle cx="53" cy="61" r="3" className="fill-surface" />
      </g>
    ),
  },
  'dot-grid': {
    w: 16, h: 16,
    body: (
      <>
        <circle cx="8" cy="8" r="1.1" fill="currentColor" />
        <path d="M0 0h2M0 0v2M16 16h-2M16 16v-2" stroke="currentColor" strokeWidth="1" fill="none" opacity="0.6" />
      </>
    ),
  },
  halftone: {
    w: 8, h: 8,
    body: <circle cx="4" cy="4" r="1.5" fill="currentColor" />,
  },
  // Hill contour lines; each line starts and ends at the same height so it tiles.
  contour: {
    w: 120, h: 48,
    body: (
      <g fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round">
        <path d="M0 10C20 2 40 18 60 10S100 2 120 10" />
        <path d="M0 24C25 14 45 34 70 24S105 16 120 24" />
        <path d="M0 38C18 30 44 46 66 38S102 32 120 38" />
      </g>
    ),
  },
  'grid-paper': {
    w: 24, h: 24,
    body: <path d="M24 0H0V24" fill="none" stroke="currentColor" strokeWidth="1" />,
  },
  'confetti-print': {
    w: 72, h: 72,
    body: (
      <>
        <rect x="6" y="8" width="7" height="7" rx="1" className="fill-accent" transform="rotate(18 9 11)" />
        <circle cx="38" cy="12" r="3.2" className="fill-sky" />
        <path d="M54 6 60 16 48 16Z" className="fill-lime" />
        <path d="M10 36q4-6 8 0t8 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="46" cy="38" r="2.2" fill="currentColor" />
        <rect x="58" y="30" width="6" height="6" rx="1" className="fill-butter" transform="rotate(-24 61 33)" />
        <path d="M14 58 20 66 8 66Z" className="fill-pink" />
        <circle cx="36" cy="60" r="3.4" className="fill-butter" />
        <path d="M52 56q4-6 8 0t8 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="30" cy="30" r="1.6" className="fill-accent" />
      </>
    ),
  },
};

export const PATTERN_KINDS = Object.keys(T);

export default function Pattern({ kind = 'bunting', className, opacity }) {
  const id = `p${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const { w, h, body } = T[kind];
  return (
    <svg aria-hidden focusable="false" className={clsx('block h-full w-full text-ink', className)} style={opacity ? { opacity } : undefined}>
      <defs><pattern id={id} width={w} height={h} patternUnits="userSpaceOnUse">{body}</pattern></defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}
