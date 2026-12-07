// Shared helpers for theme effects. Pure markup, no hooks: server and client render identical output.

export function seeded(count, seed) {
  let s = seed;
  const rand = () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
  return Array.from({ length: count }, () => ({
    x: Math.round(rand() * 100),
    y: Math.round(rand() * 100),
    size: rand(),
    dur: rand(),
    delay: rand(),
  }));
}

// A falling/rising particle: a full-height column that translates by its own
// height, with the visible particle drawn by the inner span. See .fx-col.
export function Columns({ kind, count, seed, dir = 'down', minDur, maxDur, minSize, maxSize }) {
  return seeded(count, seed).map((p, i) => (
    <span
      key={i}
      className={`fx-col fx-${dir}`}
      style={{
        left: `${p.x}%`,
        '--d': `${(minDur + p.dur * (maxDur - minDur)).toFixed(1)}s`,
        '--delay': `${(-p.delay * maxDur).toFixed(1)}s`,
      }}
    >
      <span className={`fx-${kind}`} style={{ '--s': `${Math.round(minSize + p.size * (maxSize - minSize))}px` }} />
    </span>
  ));
}

// One frame-strip sprite from public/fx (pixelfx sheets, exported as a single row).
// Played with CSS steps(); size comes from the frame size and an integer zoom.
export function Spr({ sheet, fw, fh, n, dur, z = 1, className = '', style }) {
  return (
    <span
      className={`fx-spr ${className}`}
      aria-hidden
      style={{ '--sheet': `url(/fx/${sheet}.png)`, '--fw': `${fw * z}px`, '--fh': `${fh * z}px`, '--n': n, '--dur': `${dur}s`, ...style }}
    />
  );
}

// Closed wobbly ring (a contour line) around (cx, cy). Deterministic, rounded to 1 decimal.
export function ring(cx, cy, r, k, ph) {
  const pts = [];
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2;
    const rr = r * (1 + 0.16 * Math.sin(a * 3 + ph) + 0.08 * Math.sin(a * 5 - ph * 1.7) * k);
    pts.push(`${(cx + Math.cos(a) * rr * 1.1).toFixed(1)} ${(cy + Math.sin(a) * rr).toFixed(1)}`);
  }
  return `M${pts.join('L')}Z`;
}
