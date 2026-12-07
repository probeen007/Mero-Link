// Spot illustrations, set 2. Each is built from Parts in z-order so objects overlap and cast halftone shade.
import { Art, Spot, Ink, I, F, Part, limb } from './kit';

const Ground = ({ h, x = 160, y = 224, rx = 110 }) => <ellipse cx={x} cy={y} rx={rx} ry="8" fill={h.ink} opacity="0.3" />;
const Spark = ({ x, y, s = 1, ink = 'butter' }) => (
  <Part ink={ink} w={1.8} d={`M${x} ${y - 9 * s}l${3 * s} ${6 * s} ${6 * s} ${3 * s}-${6 * s} ${3 * s}-${3 * s} ${6 * s}-${3 * s}-${6 * s}-${6 * s}-${3 * s} ${6 * s}-${3 * s}Z`} />
);

// Over-ear headphones framing a phone that plays a video, with notes floating off.
export function MusicVideo({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} />
          <Part d={limb([[80, 150], [74, 96], [112, 48], [160, 42], [208, 48], [246, 96], [240, 150]], 15, 15)} ink="lime" sh="M200 50C236 64 250 100 244 150h-10C238 108 226 78 200 50z" shade={h.ink} />
          <Part d="M44 112h42a10 10 0 0 1 10 10v70a10 10 0 0 1-10 10H44a10 10 0 0 1-10-10v-70a10 10 0 0 1 10-10Z" ink="coral" sh="M70 112h16a10 10 0 0 1 10 10v70a10 10 0 0 1-10 10H70z" shade={h.ink} />
          <Part d="M234 112h42a10 10 0 0 1 10 10v70a10 10 0 0 1-10 10h-42a10 10 0 0 1-10-10v-70a10 10 0 0 1 10-10Z" ink="coral" sh="M260 112h16a10 10 0 0 1 10 10v70a10 10 0 0 1-10 10h-16z" shade={h.ink} />
          <Part d="M86 128h22v52H86Z" ink="pink" /><Part d="M212 128h22v52h-22Z" ink="pink" />
          <g transform="rotate(-5 160 140)">
            <Part d="M118 58h84a12 12 0 0 1 12 12v148a12 12 0 0 1-12 12h-84a12 12 0 0 1-12-12V70a12 12 0 0 1 12-12Z" ink="paper" sh="M194 58h8a12 12 0 0 1 12 12v148a12 12 0 0 1-12 12h-8z" shade={h.ink} />
            <Part d="M114 74h92v62h-92Z" ink="sky" />
            <Part d="M114 118l22-26 18 18 16-22 36 30v18h-92Z" ink="lime" />
            <Part d="M186 88a9 9 0 1 1 0.1 0Z" ink="butter" w={2} />
            <Part d="M160 90a15 15 0 1 1 0.1 0Z" ink="paper" w={2.4} />
            <Part d="M155 82l12 8-12 8Z" ink="coral" w={2} />
            <Ink w={2.2}><I d="M114 148h92" strokeWidth="3" /><I d="M114 148h46" strokeWidth="3" stroke="rgb(var(--accent))" /><circle cx="160" cy="148" r="3.6" fill="currentColor" /></Ink>
            <Part d="M114 160h22v22h-22Z" ink="butter" w={2} /><Part d="M114 190h22v22h-22Z" ink="pink" w={2} />
            <Ink w={2}><I d="M144 166h50M144 176h34M144 196h50M144 206h30" /></Ink>
          </g>
          <Part d="M52 70a8 6 -20 1 0 0.1 0ZM59 66V38l16 6" ink="coral" w={2.4} line={false} />
          <Ink w={2.6}><ellipse cx="50" cy="72" rx="8" ry="6" transform="rotate(-20 50 72)" /><I d="M57 70V42l16 5" /><ellipse cx="274" cy="52" rx="8" ry="6" transform="rotate(-20 274 52)" /><I d="M281 50V22l16 5" /></Ink>
          <Spark x={20} y={150} s={0.9} ink="butter" /><Spark x={296} y={120} s={1} ink="pink" />
        </>
      )}
    </Art>
  );
}

// A faceted paper plane leaving a looping trail, with a link chip riding along.
export function ShareSend({ className, title }) {
  const cloud = (x, y, s = 1) => `M${x} ${y}a${10 * s} ${10 * s} 0 0 1 ${6 * s}-${15 * s}a${14 * s} ${14 * s} 0 0 1 ${26 * s}-${2 * s}a${10 * s} ${10 * s} 0 0 1 ${6 * s} ${17 * s}Z`;
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Part d={cloud(32, 214, 1)} ink="paper" /><Part d={cloud(240, 66, 1.2)} ink="paper" />
          <path d="M24 196C26 150 96 176 84 136C74 106 44 124 58 146" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="1 8" />
          <g transform="rotate(-8 170 120)">
            <Part d="M262 52 70 112l62 24 20 60Z" ink="sky" />
            <Part d="M132 136 262 52 150 196Z" ink="paper" sh="M132 136l18 60 16-44z" shade={h.ink} />
            <Part d="M70 112l62 24-30-4Z" ink="butter" />
            <Ink w={2.4}><I d="M132 136L262 52M132 136l20 60" /></Ink>
            <Part d="M98 214h74a8 8 0 0 1 8 8v0H90v0a8 8 0 0 1 8-8Z" ink="paper" line={false} />
          </g>
          <Part d="M206 160h58a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10h-58a10 10 0 0 1-10-10v-14a10 10 0 0 1 10-10Z" ink="coral" sh="M252 160h12a10 10 0 0 1 10 10v14a10 10 0 0 1-10 10h-12z" shade={h.ink} />
          <Ink w={2.2}><circle cx="212" cy="177" r="4" /><I d="M222 177h34" /></Ink>
          <Spark x={46} y={64} s={1.1} ink="pink" /><Spark x={290} y={130} s={0.8} ink="lime" /><Spark x={120} y={34} s={0.7} ink="butter" />
        </>
      )}
    </Art>
  );
}

// A front door standing ajar: warm light on the step, key on a hook, plant, mat.
export function SignInDoor({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="222" rx="130" />
          <Part d="M40 40h240v180H40Z" ink="sky" sh="M40 40h240v22H40Z" shade={h.ink} />
          <Ink w={1.6}><I d="M40 80h240M40 120h240M40 160h240M40 200h240M80 40v40M120 80v40M160 40v40M200 80v40M240 40v40M80 120v40M120 160v40M160 120v40M200 160v40M240 120v40" strokeWidth="1.2" opacity="0.55" /></Ink>
          <Part d="M98 214V92a62 62 0 0 1 124 0v122Z" ink="butter" sh="M98 214V150h124v64z" shade={h.ink} />
          <path d="M160 214 100 214 56 236 214 236Z" fill={h.coral} opacity="0.7" />
          <Part d="M98 100 160 82v132l-62 4Z" ink="coral" sh="M98 140 160 134v80l-62 4z" shade={h.ink} />
          <Part d="M108 106 150 94v42l-42 6Z" ink="paper" w={2} />
          <Part d="M108 156 150 150v44l-42 4Z" ink="coral" w={2} sh="M108 156 150 150v14l-42 6z" shade={h.ink} />
          <Ink w={2.4}><circle cx="148" cy="170" r="0.1" /><circle cx="152" cy="150" r="0.1" /></Ink>
          <Part d="M148 142a4.5 4.5 0 1 1 0.1 0Z" ink="butter" w={2} />
          <Ink w={3}><I d="M98 214V92a62 62 0 0 1 124 0v122" /><I d="M70 214h180" /></Ink>
          <Part d="M118 224h112l14 10H104Z" ink="pink" /><Ink w={1.8}><I d="M128 228h92" /></Ink>
          {/* key on a hook */}
          <Ink w={2.6}><I d="M246 80v10" /></Ink>
          <g transform="rotate(12 252 120)">
            <Part d="M244 96a10 10 0 1 1 16 0v8h-16Z" ink="butter" w={2.2} />
            <Part d="M250 104h4v40h-4Z" ink="butter" w={2} /><Ink w={2.2}><I d="M254 124h8M254 134h6" /></Ink>
            <Part d="M240 148h26a5 5 0 0 1 5 5v12a5 5 0 0 1-5 5h-26a5 5 0 0 1-5-5v-12a5 5 0 0 1 5-5Z" ink="lime" w={2} />
          </g>
          {/* plant */}
          <Part d="M52 214c-2-22 2-34 14-40 4 14 2 28-4 40Z" ink="lime" /><Part d="M70 214c4-20 14-28 26-30-2 14-10 26-20 30Z" ink="lime" />
          <Part d="M50 214h30l-4 22H54Z" ink="coral" />
          <Spark x={26} y={68} s={0.9} ink="butter" /><Spark x={292} y={44} s={0.8} ink="pink" />
        </>
      )}
    </Art>
  );
}

// An open carton with a shipping label, dust and a cobweb: nothing inside yet.
export function EmptyBox({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="224" />
          <Part d="M60 96 132 106 124 62 52 66Z" ink="butter" sh="M60 96 132 106 130 90 56 80z" shade={h.ink} />
          <Part d="M260 96 188 106 196 62 268 66Z" ink="butter" sh="M260 96 188 106 190 90 264 80z" shade={h.ink} />
          <Part d="M70 102h180l-14 26H84Z" ink="butter" sh="M70 102h180l-14 26H84z" shade={h.ink} over />
          <Part d="M84 128h152l-6 84H92Z" ink="butter" sh="M84 128h152l-2 24H86z" shade={h.ink} />
          <Part d="M146 128h28l-1 84h-26Z" ink="pink" />
          <Part d="M180 156h40v28h-40Z" ink="paper" w={2} /><Ink w={1.8}><I d="M186 164h28M186 172h20M186 179h12" /></Ink>
          <Ink w={2}><I d="M96 176h36M96 190h24" /></Ink>
          {/* cobweb in the corner and dust drifting out */}
          <Ink w={1.4}><I d="M70 108Q84 122 96 112M70 108Q74 124 84 130M70 108l22 -2M70 108l8 24" /></Ink>
          <Ink w={2.4}><I d="M112 50q6-14 14-4t12-10M196 44q8-10 14 2M156 34q4-8 10-2" /><I d="M52 168q-14-6-12-22M276 170q14-8 12-26" /></Ink>
          <Spark x={232} y={36} s={1} ink="sky" /><Spark x={86} y={30} s={0.8} ink="lime" />
          <circle cx="124" cy="20" r="3" fill="currentColor" opacity="0.5" /><circle cx="214" cy="22" r="2.4" fill="currentColor" opacity="0.5" />
        </>
      )}
    </Art>
  );
}

// A creased paper map: contours, a compass, a dotted route that ends at a red X.
export function LostMap({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="226" rx="116" />
          <Part d="M30 66 110 50v158L30 224Z" ink="sky" sh="M30 66 110 50v158L30 224z" shade={h.coarse} />
          <Part d="M110 50 210 66v158l-100-16Z" ink="lime" sh="M180 62 210 66v158l-30-5z" shade={h.ink} />
          <Part d="M210 66 290 50v158l-80 16Z" ink="butter" sh="M210 66l24-4v158l-24 4z" shade={h.ink} />
          <Ink w={1.6}><I d="M44 150q20-22 42-6t18-12M44 120q24-18 40-2M122 112q26-18 50 2t30-6M124 90q30-14 52 4M226 110q20-12 38 4M226 90q16-8 34 2" /></Ink>
          <g transform="translate(-170 -44)"><Part d="M240 164a18 18 0 1 1 0.1 0Z" ink="paper" w={2} /><Ink w={2}><I d="M240 148v32M224 164h32" /><I d="M240 150l4 14-4 14-4-14Z" className="fill-accent" /></Ink></g>
          <path d="M52 198C80 156 112 204 140 166S180 146 206 114" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeDasharray="1 8" />
          <Ink w={5}><I d="M214 102l24 24M238 102l-24 24" stroke="rgb(var(--accent))" /></Ink>
          <Ink w={3.2}><I d="M134 28c0-9 7-15 15-15s15 6 15 14c0 9-8 11-14 17-2 3-2 6-2 9" /></Ink><circle cx="148" cy="62" r="2.6" fill="currentColor" />
          <Part d="M52 198a8 8 0 1 1 0.1 0Z" ink="coral" w={2} />
          <Spark x={34} y={34} s={0.8} ink="pink" />
        </>
      )}
    </Art>
  );
}

// A paper tag tied to a shopping bag, lettered FREE.
export function PriceTag({ className, title }) {
  const tag = 'M18 12h74a12 12 0 0 1 12 12v102l-49 40-49-40V24a12 12 0 0 1 12-12Z';
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="226" rx="112" />
          <Part d="M40 98h120l8 124H32Z" ink="butter" sh="M120 98h40l8 124h-48z" shade={h.ink} />
          <Part d="M40 98h120l2 14H38Z" ink="butter" w={2.2} />
          <Ink w={3.4}><I d="M70 98C66 54 134 54 130 98" /></Ink>
          <Part d="M84 150a14 14 0 1 1 28 0c0 14-14 22-14 22s-14-8-14-22Z" ink="coral" w={2} />
          <g transform="translate(160 36) rotate(12 52 90)">
            <Part d={tag} ink="coral" sh="M70 12h22a12 12 0 0 1 12 12v102l-30 24z" shade={h.ink} />
            <Part d="M52 36a8 8 0 1 1 0.1 0Z" ink="paper" w={2.4} />
            <Ink w={4.4}>
              <I d="M17 60v28M17 60h12M17 73h9" /><I d="M38 88V60h8a6.5 6.5 0 0 1 0 13h-8M46 73l8 15" /><I d="M72 60H58v28h14M58 74h11" /><I d="M94 60H80v28h14M80 74h11" />
            </Ink>
          </g>
          <Ink w={2.4}><I d="M212 36C196 30 158 36 140 66" /></Ink>
          <Part d="M262 218a24 8 0 1 1 0.1 0ZM238 206v12a24 8 0 0 0 48 0v-12" ink="butter" line={false} />
          <Ink w={2.4}><ellipse cx="262" cy="206" rx="24" ry="8" /><I d="M238 206v12a24 8 0 0 0 48 0v-12" /><I d="M238 196v10M286 196v10" opacity="0" /></Ink>
          <Spark x={34} y={60} s={1.1} ink="lime" /><Spark x={294} y={100} s={0.8} ink="pink" />
        </>
      )}
    </Art>
  );
}

// Air-mail envelope: striped border, liner, a letter peeking out, a stamp and a postmark.
export function Envelope({ className, title }) {
  const stripes = Array.from({ length: 9 }, (_, i) => `M${40 + i * 26} 208l14 0 -12 -12 -14 0Z`);
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="224" />
          <g transform="rotate(-4 160 100)"><Part d="M88 42h138l8 80H80Z" ink="paper" sh="M200 42h26l8 80h-30z" shade={h.ink} /><Ink w={2}><I d="M100 62h104M100 76h84M100 90h62" /></Ink><Part d="M196 84a10 10 0 1 1 0.1 0Z" ink="pink" w={2} /></g>
          <Part d="M44 100h232v112H44Z" ink="sky" sh="M44 176h232v36H44z" shade={h.ink} />
          <Part d="M44 100 160 176 276 100Z" ink="lime" />
          <Part d="M44 212l86-62M276 212l-86-62" ink="sky" line={false} />
          <Ink w={2}><I d="M44 212l82-60M276 212l-82-60" /></Ink>
          {stripes.map((d, i) => <Part key={i} d={d} ink={i % 2 ? 'sky' : 'coral'} w={1.4} />)}
          <Part d="M222 114h40v46h-40Z" ink="pink" w={2.2} />
          <Ink w={2}><I d="M228 152l10-16 7 9 5-6 6 13Z" /><circle cx="252" cy="126" r="3.4" /><I d="M222 114v0" /></Ink>
          <Ink w={1.8}><circle cx="206" cy="146" r="16" strokeDasharray="1 6" opacity="0.8" /><I d="M190 164q8-7 16 0t16 0" /></Ink>
          <Spark x={34} y={56} s={0.9} ink="butter" /><Spark x={292} y={62} s={1} ink="coral" />
        </>
      )}
    </Art>
  );
}

const Momo = ({ x, y, k = 1, h }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <Part d="M-14 4c0-12 6-16 14-18 8 2 14 6 14 18 0 6-6 8-14 8s-14-2-14-8Z" ink="paper" sh="M4 -10c6 4 10 8 10 14 0 6-4 8-8 8z" shade={h.ink} w={2.2} />
    <Ink w={1.6}><I d="M-7 -6l-2 8M-2 -9l-1 11M3 -9l1 11M8 -6l2 8" /></Ink>
  </g>
);

// A cafe table: two cups, a phone on a stand showing a menu link, and a plate of momo.
export function CafeTable({ className, title }) {
  return (
    <Art viewBox="0 0 320 240" className={className} title={title}>
      {(h) => (
        <>
          <Ground h={h} y="228" rx="124" />
          <Part d="M30 30h260v110H30Z" ink="sky" sh="M30 30h260v18H30z" shade={h.ink} />
          <Part d="M60 48h90v84H60Z" ink="paper" /><Part d="M170 48h90v84h-90Z" ink="paper" />
          <Ink w={3}><I d="M105 48v84M215 48v84M60 90h90M170 90h90" /></Ink>
          <Part d="M24 22h272l-12 20H36Z" ink="coral" /><Ink w={2}><I d="M60 22l-6 20M100 22l-4 20M140 22l-2 20M180 22l2 20M220 22l4 20M260 22l6 20" /></Ink>
          <Part d="M40 156h240a120 22 0 0 1-240 0Z" ink="butter" sh="M180 160h100a120 22 0 0 1-100 20z" shade={h.ink} />
          <Ink w={3}><ellipse cx="160" cy="156" rx="120" ry="20" /></Ink>
          <Part d="M148 178h24v42h-24Z" ink="sky" /><Part d="M114 220h92a46 8 0 0 1-92 0Z" ink="sky" />
          <g transform="translate(-40 -22) scale(1.15)">
          {/* phone on a stand */}
          <g transform="rotate(-6 150 120)">
            <Part d="M128 100h44a6 6 0 0 1 6 6v46h-56v-46a6 6 0 0 1 6-6Z" ink="paper" />
            <Part d="M128 100h44a6 6 0 0 1 6 6v0h-56a6 6 0 0 1 6-6Z" ink="paper" line={false} />
            <Part d="M132 124h36v9h-36Z" ink="lime" w={1.8} /><Part d="M132 136h36v9h-36Z" ink="pink" w={1.8} />
            <Ink w={1.8}><circle cx="150" cy="110" r="4" /></Ink>
          </g>
          {/* cups */}
          <Part d="M62 130h46l-6 28H68Z" ink="paper" sh="M96 130h12l-6 28H90z" shade={h.ink} /><Part d="M62 130h46v8H62Z" ink="coral" />
          <Ink w={2.4}><I d="M108 136c14 0 14 16 0 18" /></Ink>
          <Part d="M52 160h66a33 6 0 0 1-66 0Z" ink="paper" />
          <Part d="M196 122h40l-6 30h-28Z" ink="s1" sh="M226 122h10l-6 30h-8z" shade={h.ink} />
          <Ink w={2.4}><I d="M236 128c14 0 14 16 0 18" /></Ink>
          <Part d="M186 154h60a30 6 0 0 1-60 0Z" ink="paper" />
          <Ink w={2.2}><I d="M76 110c-8-10 6-12-2-24M92 110c-8-10 6-12-2-24M210 100c-8-10 6-12-2-24M226 100c-8-10 6-12-2-24" /></Ink>
          {/* momo plate */}
          <Part d="M230 176h70a35 8 0 0 1-70 0Z" ink="paper" />
          <Momo x={248} y={170} k={0.9} h={h} /><Momo x={266} y={174} k={0.9} h={h} /><Momo x={284} y={170} k={0.9} h={h} /><Momo x={266} y={158} k={0.9} h={h} />
          </g>
          <Spark x={22} y={104} s={0.8} ink="pink" />
        </>
      )}
    </Art>
  );
}
