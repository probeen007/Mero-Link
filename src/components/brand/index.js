import clsx from 'clsx';
import { CUTS, WORDMARK, LOCKUP } from './paths';

// Mero Link brand: the Thumbprint mark and the "mero link" wordmark.
// Ink follows the surrounding text colour, the coral dots follow --accent.
// `mono` paints everything in one colour (for coral backgrounds, stamps, print).
const CORAL = 'rgb(var(--accent))';

const CUT_KEY = { full: 'full', 32: 'c32', 16: 'c16' };

// Pick the hand-tuned cut that suits the rendered height in px.
export function cutFor(size, cut = 'auto') {
  if (cut !== 'auto') return CUT_KEY[cut] || 'c32';
  if (typeof size === 'number') return size <= 20 ? 'c16' : size <= 44 ? 'c32' : 'full';
  return 'c32';
}

function MarkShapes({ c, ink, coral }) {
  return (
    <>
      <path d={c.d} fill="none" stroke={ink} strokeWidth={c.sw} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={c.core[0]} cy={c.core[1]} r={c.core[2]} fill={coral} />
      <circle cx={c.node[0]} cy={c.node[1]} r={c.node[2]} fill={coral} />
    </>
  );
}

// The mark alone. `size` is the height: a number (px) or any CSS length. Decorative unless `title` is given.
export function Mark({ size = '1.6em', cut = 'auto', mono = false, className, title }) {
  const c = CUTS[cutFor(size, cut)];
  const [x, y, w, h] = c.vb;
  const ink = 'currentColor';
  return (
    <svg
      viewBox={`${x} ${y} ${w} ${h}`}
      className={clsx('shrink-0', className)}
      style={{ height: size, width: 'auto', aspectRatio: `${w} / ${h}` }}
      role={title ? 'img' : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      <MarkShapes c={c} ink={ink} coral={mono ? ink : CORAL} />
    </svg>
  );
}

const WM_BOX = [-1, -72, WORDMARK.w + 2, 74];

// "mero link" alone. `height` is the svg height (px number or CSS length).
export function Wordmark({ height = '1.2em', className, title = 'Mero Link' }) {
  return (
    <svg
      viewBox={WM_BOX.join(' ')}
      className={clsx('shrink-0', className)}
      style={{ height, width: 'auto', aspectRatio: `${WM_BOX[2]} / ${WM_BOX[3]}` }}
      role="img"
      aria-label={title}
    >
      <path d={WORDMARK.d} fill="currentColor" />
    </svg>
  );
}

// Lockup geometry in mark-height units (see merolink-dev/BRAND.md).
function lockupGeo(cutKey) {
  const c = CUTS[cutKey];
  const [vx, vy, vw, vh] = c.vb;
  const s = (vh * LOCKUP.txt) / 100;
  const x0 = vw + LOCKUP.gap * vh;
  return { c, vx, vy, vh, s, x0, base: c.base - vy, W: x0 + WORDMARK.w * s };
}

// Horizontal lockup (mark + wordmark) or, when `compact`, the mark alone with an sr-only name.
// Same props as the old Logo in components/ui.js.
export function Logo({ className, compact = false, cut = '32', mono = false }) {
  if (compact) {
    return (
      <span className={clsx('inline-flex items-center text-xl', className)}>
        <Mark size="1.6em" cut={cut} mono={mono} />
        <span className="sr-only">Mero Link</span>
      </span>
    );
  }
  const g = lockupGeo(CUT_KEY[cut] || 'c32');
  return (
    <span className={clsx('inline-flex items-center text-xl', className)}>
      <svg
        viewBox={`0 0 ${g.W} ${g.vh}`}
        style={{ height: '1.6em', width: 'auto', aspectRatio: `${g.W} / ${g.vh}` }}
        role="img"
        aria-label="Mero Link"
      >
        <g transform={`translate(${-g.vx} ${-g.vy})`}>
          <MarkShapes c={g.c} ink="currentColor" coral={mono ? 'currentColor' : CORAL} />
        </g>
        <g transform={`translate(${g.x0} ${g.base}) scale(${g.s})`}>
          <path d={WORDMARK.d} fill="currentColor" />
        </g>
      </svg>
    </span>
  );
}
