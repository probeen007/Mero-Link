// Animated theme backgrounds. Pure markup; all motion lives in fx.css / fx-more.css and
// only animates transform/opacity (sprites step background-position on tiny elements).
// Positions come from a seeded generator so server and client render identical markup.
import { Columns, Spr } from './fxUtil';
import { MoreBackdrop } from './EffectsMore';

const PRAYER_FLAGS = ['#2E5BFF', '#FFFFFF', '#DC143C', '#1FA055', '#FFC72C'];

export function Backdrop({ effect }) {
  switch (effect) {
    case 'glow':
      return (
        <>
          <span className="fx-orb fx-orb-1" />
          <span className="fx-orb fx-orb-2" />
          <span className="fx-dots fx-dots-tr" />
        </>
      );
    case 'confetti':
      return (
        <>
          <span className="fx-confetti" />
          <span className="fx-dots fx-dots-bl fx-dots-pink" />
        </>
      );
    case 'bubbles':
      return <Columns kind="bubble" count={14} seed={7} dir="up" minDur={14} maxDur={26} minSize={14} maxSize={58} />;
    case 'grid':
      return (
        <>
          <span className="fx-grid" />
          <span className="fx-spin" />
        </>
      );
    case 'aurora':
      return (
        <>
          <span className="fx-band fx-band-1" />
          <span className="fx-band fx-band-2" />
          <span className="fx-band fx-band-3" />
          <span className="fx-stars fx-stars-dim" />
        </>
      );
    case 'stars':
      return (
        <>
          <span className="fx-stars" />
          <span className="fx-stars fx-stars-2" />
          <span className="fx-shoot" />
          <span className="fx-shoot fx-shoot-2" />
          <span className="fx-nebula" />
        </>
      );
    case 'synth':
      return (
        <>
          <span className="fx-stars fx-stars-dim fx-stars-top" />
          <span className="fx-sun" />
          <span className="fx-floor"><span className="fx-plane"><span className="fx-plane-grid" /></span></span>
        </>
      );
    case 'pixels':
      return (
        <>
          {[12, 34, 58].map((top, i) => (
            <span key={top} className="fx-cloud-row" style={{ top: `${top}%`, '--d': `${48 + i * 14}s`, '--delay': `${-i * 17}s` }}>
              <Spr sheet="cloud" fw={112} fh={48} n={12} dur={2.4} z={2} className="fx-cloud" style={{ '--o': i === 1 ? 0.85 : 1 }} />
            </span>
          ))}
          <span className="fx-ground" />
          <Spr sheet="coin" fw={56} fh={56} n={48} dur={1.6} z={1} className="fx-coin" style={{ right: 14, top: 22 }} />
        </>
      );
    case 'rain':
      return (
        <>
          <span className="fx-city" />
          <span className="fx-skyline" />
          <Columns kind="drop" count={34} seed={3} minDur={0.7} maxDur={1.4} minSize={40} maxSize={90} />
        </>
      );
    case 'leaves':
      return (
        <>
          <span className="fx-frond fx-frond-1" />
          <span className="fx-frond fx-frond-2" />
          <Columns kind="leaf" count={10} seed={11} minDur={16} maxDur={28} minSize={12} maxSize={22} />
        </>
      );
    case 'waves':
      return (
        <>
          <span className="fx-caustic" />
          <span className="fx-wave fx-wave-1" />
          <span className="fx-wave fx-wave-2" />
          <span className="fx-wave fx-wave-3" />
          <span className="fx-ray fx-ray-1" />
          <span className="fx-ray fx-ray-2" />
          <Columns kind="obubble" count={9} seed={21} dir="up" minDur={12} maxDur={22} minSize={5} maxSize={14} />
        </>
      );
    case 'petals':
      return (
        <>
          <span className="fx-blush" />
          <Columns kind="petal" count={16} seed={5} minDur={12} maxDur={22} minSize={9} maxSize={15} />
        </>
      );
    case 'mountains':
      return (
        <>
          <span className="fx-dawn" />
          <span className="fx-stars fx-stars-dim fx-stars-top" />
          <span className="fx-moon" />
          <span className="fx-flags" aria-hidden>
            {Array.from({ length: 15 }, (_, i) => (
              <span key={i} className="fx-flag" style={{ background: PRAYER_FLAGS[i % 5], '--i': i }} />
            ))}
          </span>
          <span className="fx-ridge fx-ridge-1" />
          <span className="fx-ridge fx-ridge-2" />
          <span className="fx-ridge fx-ridge-3" />
        </>
      );
    default:
      return <MoreBackdrop effect={effect} />;
  }
}

// Effects drawn above the content (still pointer-events: none).
export function Overlay({ effect }) {
  if (effect === 'scanlines') return <><span className="fx-scan" /><span className="fx-scanbar" /></>;
  if (effect === 'grain') return <><span className="fx-grain" /><span className="fx-misreg" /></>;
  return null;
}
