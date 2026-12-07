// Drawing kit for the print-style illustrations. Server components, no hooks.
// Every illustration has two plates: Spot (colour fills, nudged off register) and Ink (the key line).
import { useId } from 'react';
import clsx from 'clsx';

// Spot fills by ink name (Tailwind fill utilities map to the brand tokens).
export const INK = {
  coral: 'fill-accent',
  lime: 'fill-lime',
  sky: 'fill-sky',
  butter: 'fill-butter',
  pink: 'fill-pink',
  teal: 'fill-[rgb(var(--riso-teal))]',
  navy: 'fill-[rgb(var(--riso-navy))]',
  paper: 'fill-bg',
  s1: 'fill-[rgb(var(--riso-skin-1))]',
  s2: 'fill-[rgb(var(--riso-skin-2))]',
  s3: 'fill-[rgb(var(--riso-skin-3))]',
  s4: 'fill-[rgb(var(--riso-skin-4))]',
};

// Root svg. Children is a function so shapes can reference the halftone screens of this svg:
//   <Art ...>{(h) => <><Spot>..</Spot><Ink>..</Ink></>}</Art>   with h.ink, h.coarse, h.coral
export function Art({ viewBox, title, className, preserve, children }) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const h = { ink: `url(#${uid}a)`, coarse: `url(#${uid}b)`, coral: `url(#${uid}c)`, hatch: `url(#${uid}d)` };
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={preserve}
      className={clsx('art block h-auto max-w-full text-ink', className)}
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true, focusable: 'false' })}
    >
      <defs>
        <pattern id={`${uid}a`} width="4" height="4" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="currentColor" /></pattern>
        <pattern id={`${uid}b`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3.5" cy="3.5" r="1.7" fill="currentColor" /></pattern>
        <pattern id={`${uid}c`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(15)"><circle cx="2.5" cy="2.5" r="1.3" className="fill-accent" /></pattern>
        <pattern id={`${uid}d`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 3h6" stroke="currentColor" strokeWidth="1.2" /></pattern>
      </defs>
      {children(h)}
    </svg>
  );
}

// over: overprint (multiply) the plate onto what is underneath, like a second ink pass. Default is opaque.
export const Spot = ({ children, className, over }) => <g className={clsx('art-spot', over && 'art-over', className)}>{children}</g>;

export const Ink = ({ children, className, w = 2.5 }) => (
  <g className={clsx('art-ink', className)} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">{children}</g>
);

// A key-line path. pathLength=1 lets DrawOn animate any stroke with one dash length.
export const I = (props) => <path pathLength="1" {...props} />;

// A filled spot shape: <F ink="lime" d="..." />
export const F = ({ ink = 'butter', className, ...props }) => <path className={clsx(INK[ink], className)} {...props} />;
