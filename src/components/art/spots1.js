// Spot illustrations, set 1. 320 x 240 boards, two plates each (spot colour + ink line).
import { Art, Spot, Ink, I, F, Part, limb } from './kit';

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


// Paper stack with a curled corner, tape, a chart with halftone-shaded bars and a pencil.
export function ChartOnPaper({ className, title }) {
  const bars = [[78, 112, 'sky'], [116, 86, 'butter'], [154, 98, 'lime'], [192, 54, 'coral']];
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <ellipse cx="160" cy="226" rx="120" ry="8" fill={h.ink} opacity="0.3" />
          <g transform="rotate(4 160 130)"><Part d="M44 36h206l22 22v168H44Z" ink="butter" /></g>
          <g transform="rotate(-5 160 130)"><Part d="M40 30h206l24 24v170H40Z" ink="pink" /></g>
          <g transform="rotate(-1 160 130)">
            <Part d="M40 26h208l26 26v176H40Z" ink="paper" sh="M248 26l26 26h-26z" shade={h.ink} />
            <path d="M48 62h218v158H48Z" fill={h.hatch} opacity="0.08" />
            <Ink><I d="M248 26v26h26" /><I d="M60 70v138h202" /><I d="M60 108h6M60 144h6M60 180h6" strokeWidth="1.8" /></Ink>
            <Ink w={2}><I d="M62 40h86M62 50h54" /></Ink>
            {bars.map(([x, top, ink]) => {
              const hh = 206 - top;
              return (
                <g key={x}>
                  <Part d={`M${x} 206V${top}h30V206Z`} ink={ink} sh={`M${x + 20} 206V${top}h10V206Z`} shade={h.ink} />
                </g>
              );
            })}
            <Ink w={3.2}><I d="M74 156C102 148 122 126 148 130S196 96 244 70" stroke="rgb(var(--accent))" /><I d="M226 68l20-2-6 18" stroke="rgb(var(--accent))" /></Ink>
            <circle cx="74" cy="156" r="3.6" className="fill-accent" /><circle cx="148" cy="130" r="3.6" className="fill-accent" />
          </g>
          <Part d="M206 20h40v22h-40Z" ink="butter" over />
          <g transform="rotate(-26 262 196)">
            <Part d="M178 186h96v16h-96Z" ink="butter" sh="M178 196h96v6h-96Z" shade={h.ink} />
            <Part d="M274 186l22 8-22 8Z" ink="s1" />
            <Part d="M286 190l10 4-10 4Z" ink="navy" line={false} />
            <Part d="M166 186h12v16h-12Z" ink="pink" />
          </g>
        </>
      )}
    </Art>
  );
}

// QR modules as hand-set cells: three finder squares plus a fixed scatter.
const SCATTER = '0100110100011010010111001010011101101';
function Qr({ x, y, s }) {
  const n = 9; const m = s / n; const cells = [];
  const finder = (i, j) => (i < 3 && j < 3) || (i > 5 && j < 3) || (i < 3 && j > 5);
  for (let i = 0; i < n; i += 1) for (let j = 0; j < n; j += 1) {
    if (finder(i, j)) continue;
    if (SCATTER[(i * 7 + j * 3) % SCATTER.length] === '1') cells.push(<rect key={`${i}-${j}`} x={x + i * m} y={y + j * m} width={m} height={m} fill="currentColor" stroke="none" />);
  }
  const fz = (i, j) => <g key={`f${i}${j}`}><rect x={x + i * m + 1.2} y={y + j * m + 1.2} width={3 * m - 2.4} height={3 * m - 2.4} strokeWidth="2.4" /><rect x={x + i * m + m} y={y + j * m + m} width={m} height={m} fill="currentColor" /></g>;
  return <g>{cells}{fz(0, 0)}{fz(6, 0)}{fz(0, 6)}</g>;
}

// A shop counter with an awning, a QR card on a stand, and a customer scanning it.
export function QrStall({ className, title }) {
  return (
    <Art viewBox="0 0 320 248" className={className} title={title}>
      {(h) => (
        <>
          <ellipse cx="190" cy="228" rx="128" ry="8" fill={h.ink} opacity="0.3" />
          {/* back wall + posts */}
          <Part d="M118 70h192v150H118Z" ink="sky" sh="M118 70h192v26H118Z" shade={h.ink} />
          <Ink w={3}><I d="M126 70v150M302 70v150" /></Ink>
          {/* shelf goods */}
          <Part d="M140 118h50v8h-50Z" ink="butter" /><Part d="M146 96h14v22h-14Z" ink="pink" /><Part d="M164 100h12v18h-12Z" ink="lime" /><Part d="M254 118h40v8h-40Z" ink="butter" /><Part d="M262 98a10 10 0 1 1 0.1 0Z" ink="coral" />
          {/* awning */}
          {[0, 1, 2, 3, 4].map((i) => {
            const x = 112 + i * 40;
            return <Part key={i} d={`M${x} 44h40l4 24a20 14 0 0 1-44 0Z`} ink={i % 2 ? 'paper' : 'coral'} />;
          })}
          <Part d="M106 34h204l-4 12H110Z" ink="butter" />
          {/* counter */}
          <Part d="M112 168h204v52H112Z" ink="butter" sh="M112 200h204v20H112Z" shade={h.ink} />
          <Ink w={2}><I d="M144 168v52M178 168v52M212 168v52M246 168v52M280 168v52" strokeWidth="1.6" /></Ink>
          <Part d="M106 160h216v12H106Z" ink="paper" />
          {/* QR card on a stand */}
          <Part d="M196 118h60v64h-60Z" ink="paper" sh="M246 118h10v64h-10Z" shade={h.ink} />
          <Ink w={2}><g strokeWidth="1.6"><Qr x={204} y={126} s={44} /></g></Ink>
          <Part d="M216 182l8 0 6 -0 0 4h-20z" ink="s3" />
          <Ink w={3}><I d="M226 182v6" /></Ink>
          {/* customer, side view, phone raised */}
          <Part d={limb([[60, 232], [62, 190], [60, 160]], 22, 20)} ink="navy" />
          <Part d={limb([[40, 232], [44, 198], [52, 164]], 20, 18)} ink="navy" />
          <Part d="M26 234h30a6 6 0 0 1 0 8H22c-4 0-4-8 4-8Z" ink="coral" /><Part d="M48 234h30a6 6 0 0 1 0 8H44c-4 0-4-8 4-8Z" ink="coral" />
          <Part d={limb([[56, 160], [58, 110]], 40, 34)} ink="lime" sh="M66 112h8v48h-8z" shade={h.ink} />
          <Part d="M44 86c-8-18 6-34 24-32 16 2 24 18 16 34-6 12-34 12-40-2Z" ink="s2" sh="M76 62c10 12 8 30-6 36z" shade={h.ink} />
          <Part d="M44 80C40 56 62 48 76 54C86 60 88 74 86 78C76 66 56 66 44 80Z" ink="s4" />
          <Ink w={2}><circle cx="74" cy="82" r="2.4" fill="currentColor" stroke="none" /><I d="M70 94q6 4 12 0" /></Ink>
          <Part d={limb([[70, 124], [104, 130], [128, 112]], 18, 14)} ink="lime" />
          <g transform="translate(140 108) rotate(-18)"><Part d="M-10 -22h20a4 4 0 0 1 4 4v36a4 4 0 0 1-4 4h-20a4 4 0 0 1-4-4v-36a4 4 0 0 1 4-4Z" ink="paper" /><Ink w={1.8}><circle cx="0" cy="-6" r="4" /><I d="M-7 8h14" /></Ink></g>
          <Part d="M128 118c-4-8 2-14 8-10l4 4c4 4-2 12-8 10z" ink="s2" w={2} />
          <path d="M150 106L194 128M150 98L194 120M150 114L194 138" fill="none" stroke="rgb(var(--accent))" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 6" />
        </>
      )}
    </Art>
  );
}

// A hand holding a phone while a finger taps the third link.
export function PhoneInHand({ className, title }) {
  const body = 'M110 20h100a16 16 0 0 1 16 16v178a16 16 0 0 1-16 16H110a16 16 0 0 1-16-16V36a16 16 0 0 1 16-16Z';
  return (
    <Art viewBox="0 0 320 248" className={className} title={title}>
      {(h) => (
        <>
          <g transform="rotate(-6 160 130)">
            <Part d={body} ink="paper" sh="M200 20h10a16 16 0 0 1 16 16v178a16 16 0 0 1-16 16h-10z" shade={h.ink} />
            <Part d="M104 28h112v8h-112Z" ink="paper" line={false} />
            <Part d="M142 40h36a6 6 0 0 1 6 6v0h-48v0a6 6 0 0 1 6-6Z" ink="paper" line={false} />
            <circle cx="160" cy="66" r="22" fill={h.coral} />
            <Ink w={2.4}><circle cx="160" cy="66" r="16" /><I d="M138 94h44" /></Ink>
            <Part d="M106 108h108v24H106Z" ink="lime" /><Part d="M106 140h108v24H106Z" ink="pink" /><Part d="M106 172h108v24H106Z" ink="sky" />
            <Ink w={2}><circle cx="120" cy="120" r="4.5" /><circle cx="120" cy="152" r="4.5" /><circle cx="120" cy="184" r="4.5" /><I d="M134 120h50M134 152h38M134 184h58" /></Ink>
          </g>
          {/* gripping hand from below right: palm, four fingertips on the right edge, thumb across the left */}
          <Part d="M196 240c-8-30-4-52 14-62l22-12c8-2 12 6 8 14l-10 24c-2 12 0 22 4 36Z" ink="s2" sh="M222 200c-2 12 0 26 6 40h-20c8-12 12-26 14-40z" shade={h.ink} />
          {[[[222, 176], [238, 172]], [[220, 190], [238, 186]], [[218, 204], [236, 200]], [[214, 218], [230, 214]]].map((pts, i) => <Part key={i} d={limb(pts, 13, 11)} ink="s2" w={2} />)}
          <Part d={limb([[180, 236], [150, 214], [118, 184]], 20, 14)} ink="s2" w={2} sh="M170 232l-8 6-14-18 10-4z" shade={h.ink} />
          {/* tapping finger from the left */}
          <Part d={limb([[10, 236], [40, 196], [80, 170], [108, 166]], 24, 13)} ink="s3" w={2} />
          <Ink w={2.4}><I d="M94 160q8-6 14 0" /><circle cx="108" cy="168" r="11" /><circle cx="108" cy="168" r="19" opacity="0.6" /></Ink>
          <Spot><F ink="butter" d="M270 70l4 8 8 4-8 4-4 8-4-8-8-4 8-4Z" /></Spot>
          <Ink w={2.2}><I d="M256 40l10 10M284 46l-4 14M244 66l-14 4" /></Ink>
        </>
      )}
    </Art>
  );
}
