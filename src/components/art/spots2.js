// Spot illustrations, set 2.
import { Art, Spot, Ink, I, F } from './kit';

const Ground = ({ h, x = 160, y = 222, rx = 100 }) => <ellipse cx={x} cy={y} rx={rx} ry="8" fill={h.ink} opacity="0.35" />;
const Spark = ({ x, y, s = 1, ink = 'butter' }) => {
  const d = `M${x} ${y - 9 * s}l${3 * s} ${6 * s} ${6 * s} ${3 * s}-${6 * s} ${3 * s}-${3 * s} ${6 * s}-${3 * s}-${6 * s}-${6 * s}-${3 * s} ${6 * s}-${3 * s}Z`;
  return <><Spot><F ink={ink} d={d} /></Spot><Ink w={1.8}><I d={d} /></Ink></>;
};

export function MusicVideo({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} />
          <circle cx="160" cy="132" r="42" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.5" /><circle cx="160" cy="132" r="28" fill="none" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
          <Spot><F ink="paper" d="M136 108v48l44-24Z" /></Spot>
          <Ink><circle cx="160" cy="132" r="56" /><I d="M136 108v48l44-24Z" /><I d="M120 108a48 48 0 0 1 14-18" strokeWidth="1.6" /></Ink>
          <Spot>
            <F ink="lime" d="M82 118h22a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8H82a8 8 0 0 1-8-8v-52a8 8 0 0 1 8-8Z" />
            <F ink="lime" d="M216 118h22a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8h-22a8 8 0 0 1-8-8v-52a8 8 0 0 1 8-8Z" />
          </Spot>
          <Ink w={3}>
            <I d="M82 118h22a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8H82a8 8 0 0 1-8-8v-52a8 8 0 0 1 8-8Z" />
            <I d="M216 118h22a8 8 0 0 1 8 8v52a8 8 0 0 1-8 8h-22a8 8 0 0 1-8-8v-52a8 8 0 0 1 8-8Z" />
            <I d="M78 124C74 44 246 40 242 124" />
            <I d="M88 140v22M232 140v22" strokeWidth="2" />
          </Ink>
          <Ink w={2.6}><circle cx="46" cy="84" r="7" /><I d="M53 84V54l16 5" /><circle cx="284" cy="72" r="7" /><I d="M291 72V42l16 5" /></Ink>
          <Spot><circle cx="46" cy="84" r="7" className="fill-accent" /><circle cx="284" cy="72" r="7" className="fill-sky" /></Spot>
        </>
      )}
    </Art>
  );
}

export function ShareSend({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Spot>
            <F ink="sky" d="M262 44 66 112l62 24 24 62Z" />
            <F ink="paper" d="M128 136 262 44 152 198Z" />
          </Spot>
          <path d="M128 136 152 198 168 150Z" fill={h.ink} opacity="0.6" />
          <Ink w={3}><I d="M262 44 66 112l62 24 24 62Z" /><I d="M128 136 262 44" /><I d="M128 136l22 62" strokeWidth="2" /></Ink>
          <path d="M22 204C34 150 92 188 80 152C70 122 40 140 54 160" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 8" />
          <Spot><F ink="coral" d="M222 150h54a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-54a8 8 0 0 1-8-8v-14a8 8 0 0 1 8-8Z" /></Spot>
          <Ink w={2.4}><I d="M222 150h54a8 8 0 0 1 8 8v14a8 8 0 0 1-8 8h-54a8 8 0 0 1-8-8v-14a8 8 0 0 1 8-8Z" /><I d="M228 165h22M256 165h20" /></Ink>
          <Spark x={58} y={64} s={1.1} ink="pink" /><Spark x={286} y={110} s={0.8} ink="lime" />
        </>
      )}
    </Art>
  );
}

export function SignInDoor({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="218" rx="120" />
          <Spot>
            <F ink="butter" d="M100 210V84a60 60 0 0 1 120 0v126Z" />
          </Spot>
          <path d="M150 210 100 210 40 230 170 230Z" fill={h.ink} opacity="0.001" />
          <path d="M150 198l70 12H150Z" fill={h.coral} />
          <Spot>
            <F ink="coral" d="M100 90 158 70v148l-58-10Z" />
          </Spot>
          <path d="M104 150 154 150 154 214 104 206Z" fill={h.ink} opacity="0.3" />
          <Ink w={3}>
            <I d="M100 210V84a60 60 0 0 1 120 0v126" /><I d="M100 90 158 70v148l-58-10" />
            <circle cx="146" cy="146" r="4" /><I d="M116 100l30-10M116 110l30-10" strokeWidth="1.8" /><I d="M84 210h152" />
          </Ink>
          <Spot><F ink="pink" d="M120 224h110l12 8H108Z" /></Spot>
          <Ink w={2}><I d="M120 224h110l12 8H108Z" /></Ink>
          <g transform="rotate(14 262 90)">
            <Spot><F ink="lime" d="M250 112h24a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6h-24a6 6 0 0 1-6-6v-18a6 6 0 0 1 6-6Z" /></Spot>
            <Ink w={2.4}><circle cx="262" cy="62" r="11" /><I d="M262 73v36" /><I d="M262 90h10M262 100h8" /><I d="M250 112h24a6 6 0 0 1 6 6v18a6 6 0 0 1-6 6h-24a6 6 0 0 1-6-6v-18a6 6 0 0 1 6-6Z" /><I d="M262 112v-3" /></Ink>
          </g>
          <Spark x={60} y={72} s={1} ink="butter" /><Spark x={36} y={120} s={0.7} ink="pink" />
        </>
      )}
    </Art>
  );
}

export function EmptyBox({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="222" />
          <Spot>
            <F ink="butter" d="M72 110 132 110 124 70 56 82Z" /><F ink="butter" d="M248 110 188 110 196 70 264 82Z" />
          </Spot>
          <Spot><F ink="butter" d="M72 110h176l-8 104H80Z" /></Spot>
          <path d="M72 110h176l-4 32H76Z" fill={h.ink} opacity="0.55" />
          <Spot><F ink="pink" d="M146 110h28l-1 104h-26Z" /></Spot>
          <Ink w={3}>
            <I d="M72 110 132 110 124 70 56 82Z" /><I d="M248 110 188 110 196 70 264 82Z" />
            <I d="M72 110h176l-8 104H80Z" /><I d="M146 110l1 104M174 110l-1 104" strokeWidth="2" />
            <I d="M96 166h30" strokeWidth="2" />
          </Ink>
          <Ink w={2.2}><I d="M112 58q6-16 14-4t12-10M196 48q8-10 14 2" /><I d="M60 150q-14-6-12-22M262 156q14-8 12-26" /></Ink>
          <Spark x={226} y={42} s={1} ink="sky" /><Spark x={92} y={34} s={0.8} ink="lime" />
        </>
      )}
    </Art>
  );
}

export function LostMap({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="224" rx="110" />
          <Spot>
            <F ink="sky" d="M36 62 112 48v156l-76 14Z" />
            <F ink="lime" d="M112 48 208 62v156l-96-14Z" />
            <F ink="butter" d="M208 62 284 48v156l-76 14Z" />
          </Spot>
          <rect x="40" y="60" width="72" height="150" fill={h.coarse} opacity="0.2" />
          <Ink w={2}>
            <I d="M50 150q20-20 40-4t14-14M122 100q30-20 56 0t20 30M60 90q18-8 34 2M226 96q22-10 44 4" strokeWidth="1.5" />
          </Ink>
          <Ink w={3}><I d="M36 62 112 48v156l-76 14Z" /><I d="M112 48 208 62v156l-96-14Z" /><I d="M208 62 284 48v156l-76 14Z" /></Ink>
          <path d="M54 190C80 150 110 196 140 160S190 140 214 108" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="1 8" />
          <Ink w={5}><I d="M222 102l24 24M246 102l-24 24" stroke="rgb(var(--accent))" /></Ink>
          <g transform="translate(-122 -32)"><Ink w={3.2}><I d="M258 46c0-9 7-15 15-15s15 6 15 14c0 9-8 11-14 17-2 3-2 6-2 9" /></Ink><circle cx="272" cy="87" r="2.4" fill="currentColor" /></g>
          <Spark x={44} y={34} s={0.8} ink="pink" />
        </>
      )}
    </Art>
  );
}

export function PriceTag({ className, title }) {
  const tag = 'M118 34h88a12 12 0 0 1 12 12v118l-56 52-56-52V46a12 12 0 0 1 12-12Z';
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="226" rx="90" />
          <g transform="rotate(8 162 130)">
            <Spot><F ink="coral" d={tag} /></Spot>
            <path d="M106 50h112v30H106Z" fill={h.ink} opacity="0.45" />
            <Ink w={3}>
              <I d={tag} /><circle cx="162" cy="62" r="9" />
              <I d="M162 53C140 20 100 10 90 32" strokeWidth="2" />
              <ellipse cx="162" cy="140" rx="30" ry="40" strokeWidth="5" />
            </Ink>
          </g>
          <Spot>
            <ellipse cx="258" cy="190" rx="26" ry="9" className="fill-butter" /><ellipse cx="258" cy="178" rx="26" ry="9" className="fill-butter" /><ellipse cx="258" cy="166" rx="26" ry="9" className="fill-butter" />
          </Spot>
          <Ink w={2.4}><I d="M232 166v24a26 9 0 0 0 52 0v-24" /><ellipse cx="258" cy="166" rx="26" ry="9" /><I d="M232 178a26 9 0 0 0 52 0" /></Ink>
          <Spark x={58} y={84} s={1.1} ink="lime" /><Spark x={288} y={96} s={0.8} ink="pink" />
        </>
      )}
    </Art>
  );
}

export function Envelope({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="222" />
          <Spot><F ink="paper" d="M92 48h130l8 70H84Z" /></Spot>
          <Ink w={2.2}><I d="M92 48h130l8 70H84Z" /><I d="M106 66h96M106 80h80M106 94h60" strokeWidth="2" /></Ink>
          <Spot><F ink="sky" d="M52 98h216v110H52Z" /></Spot>
          <path d="M52 98 160 170 268 98 268 208 52 208Z" fill={h.ink} opacity="0.001" />
          <Spot><F ink="lime" d="M52 98 160 172 268 98Z" /></Spot>
          <path d="M52 208 130 150 M268 208 190 150" fill="none" stroke="currentColor" strokeWidth="2" opacity="0" />
          <Ink w={3}><I d="M52 98h216v110H52Z" /><I d="M52 98 160 172 268 98" /><I d="M52 208l80-58M268 208l-80-58" strokeWidth="2" /></Ink>
          <Spot><F ink="pink" d="M220 114h36v40h-36Z" /></Spot>
          <Ink w={2}><I d="M220 114h36v40h-36Z" /><I d="M226 148l9-14 6 8 5-6 4 12Z" /><circle cx="248" cy="124" r="3" /></Ink>
          <Ink w={2}><circle cx="206" cy="150" r="14" strokeDasharray="1 5" /><I d="M190 170q8-6 16 0t16 0" /></Ink>
          <Spark x={40} y={60} s={0.9} ink="butter" /><Spark x={286} y={64} s={1} ink="coral" />
        </>
      )}
    </Art>
  );
}

export function CafeTable({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="226" />
          <Spot><F ink="butter" d="M60 150h200a100 20 0 0 1-200 0Z" /><F ink="sky" d="M148 160h24v50h-24Z" /><F ink="sky" d="M108 210h104a52 8 0 0 1-104 0Z" /></Spot>
          <path d="M60 150h200a100 20 0 0 1-200 0Z" fill={h.ink} opacity="0.001" />
          <Ink w={3}><ellipse cx="160" cy="150" rx="100" ry="20" /><I d="M60 150a100 20 0 0 0 200 0" /><I d="M148 170v40M172 170v40M108 210a52 8 0 0 0 104 0" /></Ink>
          <Spot><F ink="paper" d="M92 112h76l-10 34H102Z" /><F ink="coral" d="M92 112h76l-2 10H94Z" /></Spot>
          <path d="M104 130h46l-3 14h-40Z" fill={h.ink} opacity="0.5" />
          <Ink w={2.6}><I d="M92 112h76l-10 34H102Z" /><I d="M168 118c18 0 18 18 0 20" /><I d="M84 148h92" /></Ink>
          <Spot><ellipse cx="226" cy="140" rx="42" ry="10" className="fill-bg" /></Spot>
          <Ink w={2.2}><ellipse cx="226" cy="140" rx="42" ry="10" /></Ink>
          {[200, 222, 244].map((x, i) => (
            <g key={x}>
              <Spot><F ink="paper" d={`M${x - 12} ${136 - (i % 2) * 6}c2-14 22-14 24 0 0 6-6 8-12 8s-12-2-12-8Z`} /></Spot>
              <Ink w={1.9}><I d={`M${x - 12} ${136 - (i % 2) * 6}c2-14 22-14 24 0 0 6-6 8-12 8s-12-2-12-8Z`} /><I d={`M${x - 5} ${126 - (i % 2) * 6}l2 6M${x + 1} ${125 - (i % 2) * 6}l0 7M${x + 7} ${126 - (i % 2) * 6}l-2 6`} strokeWidth="1.4" /></Ink>
            </g>
          ))}
          <Ink w={2.6}><I d="M112 100c-8-10 6-14-2-26M130 100c-8-10 6-14-2-26M148 100c-8-10 6-14-2-26" /></Ink>
          <Spark x={264} y={72} s={1} ink="pink" /><Spark x={48} y={96} s={0.8} ink="lime" />
        </>
      )}
    </Art>
  );
}
