// Backdrops for the themes added in P2. Same rules as Effects.js: markup only, motion in fx-more.css,
// nothing sits above the content except MoreOverlay (pointer-events: none, never over text).
import { Columns, Spr, seeded, ring } from './fxUtil';

const BULBS = Array.from({ length: 13 }, (_, i) => {
  const x = i / 12;
  return { left: `${(x * 100).toFixed(1)}%`, top: `${(2 + 68 * x * (1 - x)).toFixed(1)}px`, hue: ['#FFB23E', '#FF7A59', '#FFE08A', '#FFB23E'][i % 4], delay: `${(-(i * 0.37) % 2.6).toFixed(2)}s` };
});

const BARS = [0.5, 0.9, 0.35, 0.75, 0.6, 1, 0.45];

export function MoreBackdrop({ effect }) {
  switch (effect) {
    case 'paper':
      return (
        <>
          <span className="fx-paperfibre" />
          <span className="fx-dots fx-dots-tr fx-dots-ink" />
        </>
      );
    case 'ledger':
      return (
        <>
          <span className="fx-ledger-bar" />
          <span className="fx-ledger-rules" />
        </>
      );
    case 'meridian':
      return (
        <>
          <span className="fx-orbit fx-orbit-1"><i /></span>
          <span className="fx-orbit fx-orbit-2"><i /></span>
          <span className="fx-orbit fx-orbit-3"><i /></span>
          <span className="fx-quarter" />
        </>
      );
    case 'ring':
      return (
        <>
          <span className="fx-ringlight" />
          <Columns kind="spark" count={9} seed={31} dir="up" minDur={14} maxDur={24} minSize={8} maxSize={18} />
        </>
      );
    case 'vinyl':
      return (
        <>
          <span className="fx-record"><i /></span>
          <span className="fx-eq" aria-hidden>
            {BARS.map((h, i) => <b key={i} style={{ '--h': h, '--i': i }} />)}
          </span>
        </>
      );
    case 'quest':
      return (
        <>
          {[[4, 4, 2.4, 0], [38, 2, 2, 0.8], [66, 10, 2.4, 0.3], [8, 30, 2, 1.2], [58, 38, 2, 0.5], [30, 52, 2.4, 1.5], [72, 60, 2, 0.1], [4, 66, 2, 0.9]].map(([l, t, d, o], i) => (
            <Spr key={i} sheet="stars" fw={96} fh={96} n={8} dur={d} z={2} className="fx-qstar" style={{ left: `${l}%`, top: `${t}%`, animationDelay: `${-o}s` }} />
          ))}
          <span className="fx-pmoon" />
          {[14, 46].map((top, i) => (
            <span key={top} className="fx-cloud-row" style={{ top: `${top}%`, '--d': `${70 + i * 20}s`, '--delay': `${-i * 30}s` }}>
              <Spr sheet="cloud" fw={112} fh={48} n={12} dur={2.4} z={2} className="fx-cloud fx-cloud-night" />
            </span>
          ))}
          <span className="fx-qground" />
          <Spr sheet="coin" fw={56} fh={56} n={48} dur={1.6} z={1} className="fx-coin fx-coin-low" />
        </>
      );
    case 'sprint':
      return (
        <>
          <span className="fx-stripe fx-stripe-1" />
          <span className="fx-stripe fx-stripe-2" />
          <span className="fx-stripe fx-stripe-3" />
          <span className="fx-pulse"><i /></span>
        </>
      );
    case 'breathe':
      return (
        <>
          <span className="fx-breath fx-breath-3" />
          <span className="fx-breath fx-breath-2" />
          <span className="fx-breath fx-breath-1" />
        </>
      );
    case 'market':
      return (
        <>
          <svg className="fx-wire" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden>
            <path d="M0 2Q50 36 100 2" fill="none" vectorEffect="non-scaling-stroke" />
          </svg>
          {BULBS.map((b, i) => (
            <span key={i} className="fx-bulb" style={{ left: b.left, top: b.top, '--c': b.hue, animationDelay: b.delay }} />
          ))}
          <Columns kind="steam" count={7} seed={41} dir="up" minDur={9} maxDur={16} minSize={22} maxSize={46} />
        </>
      );
    case 'gilded':
      return (
        <>
          <span className="fx-shimmer" />
          <span className="fx-frame"><i /><i /><i /><i /></span>
        </>
      );
    case 'darkroom':
      return (
        <>
          <span className="fx-safelight" />
          <span className="fx-film fx-film-l" />
          <span className="fx-film fx-film-r" />
          <span className="fx-filmgrain" />
        </>
      );
    case 'blueprint':
      return (
        <>
          <span className="fx-bpgrid" />
          <span className="fx-compass"><i /></span>
          <span className="fx-tick fx-tick-tl" />
          <span className="fx-tick fx-tick-br" />
        </>
      );
    case 'notebook':
      return (
        <>
          <span className="fx-ruled" />
          <span className="fx-margin" />
          <span className="fx-doodle fx-doodle-star" />
          <span className="fx-doodle fx-doodle-tri" />
          <span className="fx-doodle fx-doodle-circle" />
          <span className="fx-doodle fx-doodle-zig" />
        </>
      );
    case 'soiree':
      return (
        <>
          {seeded(16, 17).map((p, i) => (
            <span key={i} className="fx-glint" style={{ left: `${p.x}%`, top: `${p.y}%`, '--s': `${10 + Math.round(p.size * 14)}px`, '--d': `${(3 + p.dur * 3).toFixed(1)}s`, animationDelay: `${(-p.delay * 6).toFixed(1)}s` }} />
          ))}
          <span className="fx-arc fx-arc-1" />
          <span className="fx-arc fx-arc-2" />
        </>
      );
    case 'kindred':
      return (
        <>
          <span className="fx-venn fx-venn-1" />
          <span className="fx-venn fx-venn-2" />
          <span className="fx-venn fx-venn-3" />
        </>
      );
    case 'contour':
      return (
        <svg className="fx-topo" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <g className="fx-topo-a">
            {[150, 128, 106, 84, 62, 40, 20].map((r, i) => <path key={r} d={ring(120, 190, r, 1, i * 0.3)} />)}
          </g>
          <g className="fx-topo-b">
            {[190, 160, 130, 100, 72, 46, 22].map((r, i) => <path key={r} d={ring(300, 600, r, 1, 1 + i * 0.25)} />)}
          </g>
        </svg>
      );
    case 'riso':
      return (
        <>
          <span className="fx-paperfibre" />
          <span className="fx-ink fx-ink-pink" />
          <span className="fx-ink fx-ink-blue" />
          <span className="fx-inkdisc"><i /></span>
        </>
      );
    case 'dhaka':
      return (
        <>
          <span className="fx-weave fx-weave-t"><i /></span>
          <span className="fx-weave fx-weave-b"><i /></span>
        </>
      );
    default:
      return null;
  }
}
