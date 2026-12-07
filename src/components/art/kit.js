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
  const h = { w: `url(#${uid}w)`, s: `url(#${uid}s)`, ink: `url(#${uid}a)`, coarse: `url(#${uid}b)`, coral: `url(#${uid}c)`, hatch: `url(#${uid}d)` };
  return (
    <svg
      viewBox={viewBox}
      style={{ '--fw': `url(#${uid}w)`, '--fs': `url(#${uid}s)` }}
      preserveAspectRatio={preserve}
      className={clsx('art block h-auto max-w-full text-ink', className)}
      {...(title ? { role: 'img', 'aria-label': title } : { 'aria-hidden': true, focusable: 'false' })}
    >
      <defs>
        {/* Hand wobble: the ink line and the colour plate are displaced differently, like two passes on a press. */}
        <filter id={`${uid}w`} x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="2" seed="3" /><feDisplacementMap in="SourceGraphic" scale="2.6" /></filter>
        <filter id={`${uid}s`} x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency="0.024" numOctaves="2" seed="9" /><feDisplacementMap in="SourceGraphic" scale="3.4" /></filter>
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
export const Spot = ({ children, className, over, h }) => <g className={clsx('art-spot', over && 'art-over', className)} filter={h ? h.s : undefined}>{children}</g>;

export const Ink = ({ children, className, w = 2.5, h }) => (
  <g className={clsx('art-ink', className)} filter={h ? h.w : undefined} fill="none" stroke="currentColor" strokeWidth={w} strokeLinecap="round" strokeLinejoin="round">{children}</g>
);

// A key-line path. pathLength=1 lets DrawOn animate any stroke with one dash length.
export const I = (props) => <path pathLength="1" {...props} />;

// A filled spot shape: <F ink="lime" d="..." />
export const F = ({ ink = 'butter', className, ...props }) => <path className={clsx(INK[ink], className)} {...props} />;

// A tapering limb along a centre line, as a closed path: limb([[x,y],...], w0, w1). Used for arms, legs, fingers.
export function limb(pts, w0 = 16, w1 = w0) {
  const n = pts.length;
  const L = []; const R = [];
  pts.forEach((p, i) => {
    const a = pts[Math.max(0, i - 1)]; const b = pts[Math.min(n - 1, i + 1)];
    const dx = b[0] - a[0]; const dy = b[1] - a[1]; const len = Math.hypot(dx, dy) || 1;
    const w = (w0 + (w1 - w0) * (i / (n - 1))) / 2;
    L.push([p[0] - (dy / len) * w, p[1] + (dx / len) * w]);
    R.push([p[0] + (dy / len) * w, p[1] - (dx / len) * w]);
  });
  const f = (v) => Math.round(v * 10) / 10;
  const smooth = (q) => q.slice(1).map((p, i) => { const m = [(q[i][0] + p[0]) / 2, (q[i][1] + p[1]) / 2]; return `Q${f(q[i][0])} ${f(q[i][1])} ${f(m[0])} ${f(m[1])}`; }).join('') + `L${f(q[q.length - 1][0])} ${f(q[q.length - 1][1])}`;
  const r1 = w1 / 2; const r0 = w0 / 2;
  const Rr = R.slice().reverse();
  return `M${f(L[0][0])} ${f(L[0][1])}${smooth(L)}A${r1} ${r1} 0 0 0 ${f(R[n - 1][0])} ${f(R[n - 1][1])}${smooth(Rr)}A${r0} ${r0} 0 0 0 ${f(L[0][0])} ${f(L[0][1])}Z`;
}

// One printed part: colour plate, optional halftone shade (sh), key line. Drawn in z-order so later parts hide earlier ones.
export function Part({ d, ink = 's2', line = true, w = 2.4, sh, shade, over }) {
  return (
    <g>
      <Spot over={over}><F ink={ink} d={d} /></Spot>
      {sh && <path className="art-spot" d={sh} fill={shade} opacity="0.5" />}
      {line && <Ink w={w}><I d={d} /></Ink>}
    </g>
  );
}
