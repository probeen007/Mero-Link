// Wide pieces: mixed-world skyline, link garland, hero scene.
import { Art, Spot, Ink, I, F } from './kit';
import { Character } from './characters';
import { Flutter } from './motion';

// A building: body, window grid, and a roof detail by kind.
function Block({ x, y, w, hgt, ink = 'sky', roof = 'flat', cols = 3, rows = 4 }) {
  const wins = [];
  const cw = w / (cols + 1);
  const rh = (hgt - 14) / (rows + 0.5);
  for (let r = 0; r < rows; r += 1) for (let c = 0; c < cols; c += 1) wins.push(`M${x + cw * (c + 0.65)} ${y - hgt + 10 + r * rh}h${cw * 0.5}v${rh * 0.5}h${-cw * 0.5}Z`);
  const top = y - hgt;
  return (
    <g>
      <Spot><F ink={ink} d={`M${x} ${y}V${top}h${w}V${y}Z`} /></Spot>
      <Ink w={2.2}>
        <I d={`M${x} ${y}V${top}h${w}V${y}`} />
        <I d={wins.join('')} strokeWidth="1.6" />
        {roof === 'antenna' && <I d={`M${x + w / 2} ${top}v-24M${x + w / 2 - 6} ${top - 14}h12`} />}
        {roof === 'tank' && <I d={`M${x + w * 0.25} ${top}v-10h${w * 0.3}v10M${x + w * 0.2} ${top - 10}h${w * 0.4}`} />}
        {roof === 'step' && <I d={`M${x + w * 0.2} ${top}v-12h${w * 0.6}v12`} />}
      </Ink>
    </g>
  );
}

const Tree = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Spot><circle cx="0" cy="-30" r="14" className="fill-lime" /></Spot>
    <Ink w={2.2}><circle cx="0" cy="-30" r="14" /><I d="M0 -16V0" /></Ink>
  </g>
);

function Cafe({ x, y }) {
  return (
    <g>
      <Spot><F ink="butter" d={`M${x} ${y}v-34h60v34Z`} />{[0, 1, 2].map((i) => <F key={i} ink={i % 2 ? 'paper' : 'coral'} d={`M${x + i * 20} ${y - 34}h20v8a10 7 0 0 1-20 0Z`} />)}</Spot>
      <Ink w={2.2}><I d={`M${x} ${y}v-34h60v34`} />{[0, 1, 2].map((i) => <I key={i} d={`M${x + i * 20} ${y - 34}v8a10 7 0 0 0 20 0v-8`} />)}<I d={`M${x + 22} ${y}v-14h16v14`} /></Ink>
    </g>
  );
}

// A world skyline: ridge line, towers, a cafe, trees. One Himalaya layer sits behind everything.
export function CitySkyline({ className, title, preserve }) {
  return (
    <Art viewBox="0 0 800 190" className={className} title={title} preserve={preserve}>
      {(h) => (
        <>
          <Spot><F ink="paper" d="M-10 120 90 62 140 92 230 30 300 80 360 54 440 110 520 70 620 112 700 90 800 118V190H-10Z" /></Spot>
          <path d="M-10 120 90 62 140 92 230 30 300 80 360 54 440 110 520 70 620 112 700 90 800 118V190H-10Z" fill={h.coarse} opacity="0.12" />
          <path d="M230 30 300 80 250 100Z M520 70 620 112 560 112Z" fill={h.ink} opacity="0.35" />
          <Ink w={2}><I d="M-10 120 90 62 140 92 230 30 300 80 360 54 440 110 520 70 620 112 700 90 800 118" /><I d="M230 30l-14 16 8-3 7 9M90 62l-10 12 10-4" strokeWidth="1.4" /></Ink>
          <Spot over><F ink="sky" d="M-10 150 120 128 260 146 400 124 560 148 700 128 800 144V190H-10Z" /></Spot>
          <Block x={24} y={176} w={50} hgt={70} ink="butter" roof="tank" cols={3} rows={4} />
          <Block x={84} y={176} w={36} hgt={44} ink="pink" cols={2} rows={2} />
          <Cafe x={132} y={176} />
          <Tree x={214} y={176} /><Tree x={238} y={176} s={0.8} />
          <Block x={262} y={176} w={64} hgt={128} ink="sky" roof="antenna" cols={4} rows={7} />
          <Block x={334} y={176} w={46} hgt={84} ink="lime" roof="step" cols={3} rows={5} />
          <Block x={388} y={176} w={58} hgt={58} ink="coral" cols={3} rows={3} />
          <Tree x={470} y={176} />
          <Block x={494} y={176} w={44} hgt={96} ink="butter" roof="tank" cols={2} rows={5} />
          <Block x={546} y={176} w={70} hgt={52} ink="pink" cols={4} rows={3} />
          <Cafe x={624} y={176} />
          <Block x={696} y={176} w={46} hgt={76} ink="sky" roof="step" cols={3} rows={4} />
          <Tree x={760} y={176} s={1.1} />
          <Ink w={2.6}><I d="M0 176H800" /></Ink>
          <Spot><F ink="butter" d="M-10 176h820v14H-10Z" /></Spot>
          <Ink w={2}><I d="M0 176H800" /></Ink>
        </>
      )}
    </Art>
  );
}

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

const PENNANT = ['sky', 'pink', 'coral', 'lime', 'butter'];

// Hero backdrop: sun, hills, a mixed skyline, bunting, and two of the cast.
export function HeroScene({ className, title, cast = ['illustrator', 'producer'] }) {
  return (
    <div className={`relative mx-auto aspect-[560/440] w-full max-w-[560px] ${className || ''}`}>
      <Art viewBox="0 0 560 440" title={title} className="absolute inset-0 h-full w-full">
        {(h) => (
          <>
            <Spot><circle cx="400" cy="132" r="72" className="fill-butter" /></Spot>
            <circle cx="400" cy="132" r="72" fill={h.coral} />
            <Ink w={2.6}><circle cx="400" cy="132" r="72" /></Ink>
            <Spot over><F ink="sky" d="M-10 262 70 206 140 244 230 168 320 238 410 188 490 232 560 198V440H-10Z" /></Spot>
            <path d="M-10 262 70 206 140 244 230 168 320 238 410 188 490 232 560 198V440H-10Z" fill={h.coarse} opacity="0.25" />
            <Ink w={2.2}><I d="M-10 262 70 206 140 244 230 168 320 238 410 188 490 232 560 198" /></Ink>
            <g transform="translate(214 330) scale(0.62)">
              <Spot><F ink="butter" d="M0 0V-74h50V0Z" /><F ink="pink" d="M60 0V-110h46V0Z" /><F ink="sky" d="M114 0V-58h54V0Z" /></Spot>
              <Ink w={3.6}><I d="M0 0V-74h50V0M60 0V-110h46V0M114 0V-58h54V0" /><I d="M83 -110v-22M64 -96h38M64 -76h38M64 -56h38M64 -36h38M64 -16h38M10 -60h12M28 -60h12M10 -40h12M28 -40h12M126 -42h12M146 -42h12M126 -22h12M146 -22h12" strokeWidth="2.6" /></Ink>
            </g>
            <Spot><F ink="lime" d="M-10 330 90 296 190 322 300 288 420 322 560 292V440H-10Z" /></Spot>
            <Ink w={2.2}><I d="M-10 330 90 296 190 322 300 288 420 322 560 292" /></Ink>
            <Spot><F ink="butter" d="M-10 392h570v48H-10Z" /></Spot>
            <Ink w={3}><I d="M0 392H560" /></Ink>
            <path d="M0 392h560v14H0Z" fill={h.ink} opacity="0.3" />
            <Ink w={1.8}><I d="M0 22Q280 92 560 22" /></Ink>
            {[0.07, 0.17, 0.27, 0.37, 0.47, 0.57, 0.67, 0.77, 0.87].map((t, i) => {
              const x = t * 560, y = 22 + 70 * 2 * t * (1 - t) * 0.5 * 2 * 0.5 + 2;
              const ink = PENNANT[i % 5];
              return (
                <g key={t} transform={`translate(${x - 14} ${y - 2})`}>
                  <Spot><F ink={ink} d="M0 0h28L14 34Z" /></Spot>
                  <Ink w={2}><I d="M0 0h28L14 34Z" /></Ink>
                </g>
              );
            })}
          </>
        )}
      </Art>
      <div className="absolute bottom-0 left-[2%] w-[36%]"><Character who={cast[0]} /></div>
      <div className="absolute bottom-0 right-[2%] w-[36%]"><Character who={cast[1]} /></div>
    </div>
  );
}
