// Spot illustrations, set 1. 320 x 240 boards, two plates each (spot colour + ink line).
import { Art, Spot, Ink, I, F } from './kit';

const stadium = (x, y, w, h) => { const r = h / 2; return `M${x + r} ${y}H${x + w - r}A${r} ${r} 0 0 1 ${x + w - r} ${y + h}H${x + r}A${r} ${r} 0 0 1 ${x + r} ${y}Z`; };
const Ground = ({ h, x = 160, y = 220, rx = 110 }) => <ellipse cx={x} cy={y} rx={rx} ry="9" fill={h.ink} opacity="0.35" />;

export function LinkChain({ className, title }) {
  const A = stadium(30, 96, 110, 58), Ai = stadium(48, 110, 74, 30);
  const C = stadium(180, 96, 110, 58), Ci = stadium(198, 110, 74, 30);
  const B = stadium(108, 111, 104, 28);
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="206" />
          <g transform="rotate(-9 160 125)">
            <Spot>
              <F ink="coral" d={A + Ai} fillRule="evenodd" />
              <F ink="lime" d={C + Ci} fillRule="evenodd" />
              <F ink="sky" d={B} />
            </Spot>
            <rect x="34" y="148" width="100" height="10" fill={h.ink} opacity="0.4" />
            <Ink w={3}>
              <I d={A} /><I d={Ai} /><I d={C} /><I d={Ci} />
              <I d={B} /><I d="M122 125h76" strokeWidth="1.6" />
            </Ink>
          </g>
          <Ink w={2.5}><I d="M256 58l12-18M276 76l22-8M240 44l2-16" /><I d="M44 176q-10 6-14 18M60 186q-6 10-6 20" /></Ink>
          <Spot><F ink="butter" d="M284 36l5 9 9 5-9 5-5 9-5-9-9-5 9-5Z" /></Spot>
          <Ink w={2}><I d="M284 36l5 9 9 5-9 5-5 9-5-9-9-5 9-5Z" /></Ink>
        </>
      )}
    </Art>
  );
}

export function ThemeSwatches({ className, title }) {
  const cards = [
    { r: -38, ink: 'coral' }, { r: -13, ink: 'butter' }, { r: 12, ink: 'sky' }, { r: 37, ink: 'lime' },
  ];
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="222" rx="100" />
          {cards.map(({ r, ink }, i) => (
            <g key={ink} transform={`translate(58 6) rotate(${r} 96 214)`}>
              <Spot><F ink={ink} d="M70 34h52a8 8 0 0 1 8 8v128H62V42a8 8 0 0 1 8-8Z" /><F ink="paper" d="M62 138h68v32H62Z" /></Spot>
              <rect x="62" y="40" width="68" height="40" fill={i % 2 ? h.ink : h.coral} opacity="0.55" />
              <Ink><I d="M70 34h52a8 8 0 0 1 8 8v128H62V42a8 8 0 0 1 8-8Z" /><I d="M62 138h68" /><circle cx="96" cy="52" r="5.5" /><I d="M72 150h30M72 160h20" strokeWidth="2" /></Ink>
            </g>
          ))}
          <g transform="translate(14 24) rotate(32 232 120)">
            <Spot><F ink="butter" d={stadium(190, 108, 86, 22)} /><F ink="coral" d="M276 112l24 9-24 9Z" /><F ink="paper" d="M162 112h28v18h-28Z" /></Spot>
            <Ink><I d={stadium(190, 108, 86, 22)} /><I d="M276 112l24 9-24 9Z" /><I d="M162 112h28v18h-28Z" /><I d="M190 108v22" /></Ink>
          </g>
          <Ink w={2}><I d="M262 190q8-14 4-24M280 196q8-12 6-22" /></Ink>
        </>
      )}
    </Art>
  );
}

export function ChartOnPaper({ className, title }) {
  const bars = [[68, 120, 'sky'], [108, 90, 'butter'], [148, 106, 'lime'], [188, 52, 'coral']];
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <g transform="rotate(-3 160 120)">
            <Spot><F ink="paper" d="M40 24h210l30 30v166H40Z" /></Spot>
            <rect x="48" y="60" width="224" height="150" fill={h.hatch} opacity="0.1" />
            <Ink><I d="M40 24h210l30 30v166H40Z" /><I d="M250 24v30h30" /><I d="M58 70v130h200" /></Ink>
            {bars.map(([x, top, ink]) => (
              <g key={x}>
                <Spot><F ink={ink} d={`M${x} 198V${198 - (198 - top) * 0.9}h30v${(198 - top) * 0.9}Z`} /></Spot>
                <path d={`M${x + 22} ${198 - (198 - top) * 0.9}h8v${(198 - top) * 0.9}h-8Z`} fill={h.ink} opacity="0.55" />
                <Ink w={2.2}><I d={`M${x} 198V${198 - (198 - top) * 0.9}h30v${(198 - top) * 0.9}`} /></Ink>
              </g>
            ))}
            <Ink w={3}><I d="M72 150C100 140 118 120 146 126S196 92 236 66" className="text-accent" stroke="rgb(var(--accent))" /><I d="M222 64l16 0 -4 14" stroke="rgb(var(--accent))" /></Ink>
            <Ink w={2}><I d="M70 38h70M70 48h44" /></Ink>
          </g>
          <g transform="rotate(-24 250 200)">
            <Spot><F ink="butter" d="M190 192h84v14h-84Z" /><F ink="pink" d="M274 192l18 7-18 7Z" /></Spot>
            <Ink w={2.2}><I d="M190 192h84v14h-84Z" /><I d="M274 192l18 7-18 7Z" /><I d="M206 192v14" /></Ink>
          </g>
        </>
      )}
    </Art>
  );
}

// QR code as hand-set modules: three finder squares plus a fixed scatter.
const SCATTER = '0100110100011010010111001010011101101';
function Qr({ x, y, s }) {
  const n = 9, m = s / n, cells = [];
  const finder = (i, j) => (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5);
  for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) {
    if (finder(i, j)) continue;
    if (SCATTER[(i * 7 + j * 3) % SCATTER.length] === '1') cells.push(<rect key={`${i}-${j}`} x={x + i * m} y={y + j * m} width={m} height={m} fill="currentColor" stroke="none" />);
  }
  const fz = (i, j) => <g key={`f${i}${j}`}><rect x={x + i * m + 1} y={y + j * m + 1} width={3 * m - 2} height={3 * m - 2} strokeWidth="2" /><rect x={x + i * m + m} y={y + j * m + m} width={m} height={m} fill="currentColor" /></g>;
  return <g>{cells}{fz(0, 0)}{fz(6, 0)}{fz(0, 6)}</g>;
}

export function QrStall({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="226" />
          <Spot>
            <F ink="paper" d="M70 86h180v96H70Z" />
            <F ink="butter" d="M60 190h200v30H60Z" />
          </Spot>
          {/* awning: five scalloped stripes */}
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 50 + i * 44;
            return (
              <g key={i}>
                <Spot><F ink={i % 2 ? 'paper' : 'coral'} d={`M${x} 52h44v30a22 18 0 0 1-44 0Z`} /></Spot>
                <Ink><I d={`M${x} 52v30a22 18 0 0 0 44 0V52`} /></Ink>
              </g>
            );
          })}
          <Ink><I d="M50 52h220" /><I d="M70 100v118M250 100v118" /><I d="M60 190h200v30H60Z" /><I d="M70 190v-0" /></Ink>
          <Spot><F ink="paper" d="M126 112h68v68h-68Z" /></Spot>
          <Ink w={2}><I d="M126 112h68v68h-68Z" /><g strokeWidth="1.6"><Qr x={134} y={120} s={52} /></g></Ink>
          <Spot><F ink="sky" d="M82 160h28v30H82Z" /><F ink="lime" d="M212 156h30v34h-30Z" /></Spot>
          <Ink w={2}><I d="M82 160h28v30H82Z M212 156h30v34h-30Z" /><I d="M88 150q4-10 10 0M222 146q4-10 8 0" /></Ink>
          <Ink w={2}><I d="M146 52v-18M146 34l22 4-22 8" /></Ink>
          <Spot><F ink="butter" d="M146 34l22 4-22 8Z" /></Spot>
        </>
      )}
    </Art>
  );
}

export function PhoneInHand({ className, title }) {
  const body = 'M104 22h112a14 14 0 0 1 14 14v172H90V36a14 14 0 0 1 14-14Z';
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Spot>
            <F ink="paper" d={body} />
            <F ink="lime" d="M106 108h108v22H106Z" /><F ink="pink" d="M106 138h108v22H106Z" /><F ink="sky" d="M106 168h108v22H106Z" />
          </Spot>
          <circle cx="160" cy="66" r="22" fill={h.coral} />
          <Ink w={2.4}>
            <I d={body} />
            <circle cx="160" cy="66" r="16" /><I d="M136 94h48" />
            <I d="M106 108h108v22H106Z" /><I d="M106 138h108v22H106Z" /><I d="M106 168h108v22H106Z" />
            <circle cx="120" cy="119" r="4" /><circle cx="120" cy="149" r="4" /><circle cx="120" cy="179" r="4" />
            <I d="M134 119h50M134 149h38M134 179h58" strokeWidth="2" />
          </Ink>
          {/* thumb and fingers wrapping the phone */}
          <Spot>
            <F ink="s2" d="M70 240c-4-34 0-60 16-72 8-6 16 0 14 10l-2 22c0 20 4 26 10 40Z" />
            <F ink="s2" d="M214 232c0-24 6-40 20-46 8-4 14 2 10 10l-6 16c-4 12-2 20 2 20Z" />
          </Spot>
          <Ink><I d="M70 240c-4-34 0-60 16-72 8-6 16 0 14 10l-2 22c0 20 4 26 10 40" /><I d="M214 232c0-24 6-40 20-46 8-4 14 2 10 10l-6 16c-4 12-2 20 2 20" /></Ink>
          <Ink w={2.2}><I d="M246 60l14-10M254 82l22-2M236 40l4-16" /></Ink>
          <Spot><F ink="butter" d="M274 112l4 8 8 4-8 4-4 8-4-8-8-4 8-4Z" /></Spot>
        </>
      )}
    </Art>
  );
}
