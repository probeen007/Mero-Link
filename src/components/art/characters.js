// The cast: four original creators, one per demo profile in libs/demo.js.
// Bust shots, dot eyes, one-line smiles. Each holds a phone showing a link page.
import { Art, Spot, Ink, I, F, INK } from './kit';

const HEAD = 'M120 112C150 109 167 133 165 160C163 190 143 209 120 209C97 209 77 190 75 160C73 133 90 115 120 112Z';
const TORSO = 'M40 300C42 252 72 228 120 228C168 228 198 252 200 300Z';
const WHO = {
  illustrator: { name: 'An illustrator holding a phone', skin: 's2', top: 'coral' },
  producer: { name: 'A music producer holding a phone', skin: 's3', top: 'navy' },
  ceramicist: { name: 'A ceramicist holding a phone', skin: 's1', top: 'butter' },
  developer: { name: 'A developer holding a phone', skin: 's4', top: 'sky' },
  coach: { name: 'A coach holding a phone', skin: 's3', top: 'teal' },
  photographer: { name: 'A photographer holding a phone', skin: 's2', top: 'lime' },
};
// Demo profile handles (libs/demo.js) map onto the cast.
const ALIAS = { aarya: 'illustrator', rohanbeats: 'producer', rohan: 'producer', 'mira.clay': 'ceramicist', mira: 'ceramicist', kabir: 'developer' };
export const CAST = Object.keys(WHO);

function Phone({ accent = 'lime' }) {
  const body = 'M0 0h50a6 6 0 0 1 6 6v100a6 6 0 0 1-6 6H0a6 6 0 0 1-6-6V6a6 6 0 0 1 6-6Z';
  return (
    <g transform="translate(150 196) rotate(8)">
      <Spot>
        <F ink="paper" d={body} />
        <F ink={accent} d="M4 38h42v10H4Z" /><F ink="pink" d="M4 53h42v10H4Z" /><F ink="sky" d="M4 68h42v10H4Z" />
        
      </Spot>
      <Ink w={2.2}>
        <I d={body} />
        <circle cx="25" cy="16" r="6.5" /><I d="M17 27h16" />
        <I d="M4 38h42v10H4Z" /><I d="M4 53h42v10H4Z" /><I d="M4 68h42v10H4Z" />
      </Ink>
    </g>
  );
}

function Fingers({ skin }) {
  return (
    <g transform="translate(150 196) rotate(8)">
      <Spot>
        <rect x="-16" y="40" width="18" height="11" rx="5.5" className={INK[skin]} /><rect x="-16" y="53" width="18" height="11" rx="5.5" className={INK[skin]} />
        <rect x="-16" y="66" width="18" height="11" rx="5.5" className={INK[skin]} /><rect x="-14" y="79" width="16" height="10" rx="5" className={INK[skin]} />
        <rect x="42" y="30" width="16" height="11" rx="5.5" className={INK[skin]} />
      </Spot>
      <Ink w={2}>
        <rect x="-16" y="40" width="18" height="11" rx="5.5" /><rect x="-16" y="53" width="18" height="11" rx="5.5" />
        <rect x="-16" y="66" width="18" height="11" rx="5.5" /><rect x="-14" y="79" width="16" height="10" rx="5" /><rect x="42" y="30" width="16" height="11" rx="5.5" />
      </Ink>
    </g>
  );
}

export function Character({ who: key = 'illustrator', className, title }) {
  const who = WHO[key] ? key : ALIAS[key] || 'illustrator';
  const w = WHO[who];
  const label = title === undefined ? undefined : title || w.name;
  const s = w.skin;
  return (
    <Art viewBox="30 56 190 244" title={label} className={className}>
      {(h) => (
        <>
          {/* back hair / headphones band sit behind the head */}
          {who === 'illustrator' && <Spot><F ink="navy" d="M70 176C62 124 88 98 120 98C152 98 178 124 170 176L168 218C150 222 142 208 140 206L100 206C98 208 90 222 72 218Z" /></Spot>}
          {who === 'photographer' && <Spot><F ink="pink" d="M66 176C58 118 88 96 120 96C152 96 182 118 174 176C172 208 160 230 150 240H90C80 230 68 208 66 176Z" /></Spot>}
          {who === 'ceramicist' && <Spot><circle cx="120" cy="88" r="26" className="fill-[rgb(var(--riso-skin-4))]" /></Spot>}
          <Spot>
            <F ink={w.top} d={TORSO} />
            <F ink={s} d="M106 196h28v38c-8 8-20 8-28 0Z" />
            <F ink={s} d={HEAD} />
          </Spot>
          {/* shading: halftone under the chin and on the cheek */}
          <path d="M106 214c10 6 18 6 28 0v18c-10 8-18 8-28 0Z" fill={h.ink} opacity="0.5" />
          <circle cx="146" cy="178" r="11" fill={h.coral} />
          {who === 'photographer' && <Spot><F ink="pink" d="M80 148C86 124 104 114 122 114C146 114 160 126 164 148C146 130 100 130 80 148Z" /></Spot>}
          {who === 'coach' && <Spot><F ink="paper" d="M77 162C70 134 80 116 92 112L91 150Z M163 162C170 134 160 116 148 112L149 150Z" /></Spot>}
          {who === 'producer' && <Spot><F ink="s4" d="M80 150C80 122 98 108 120 108C142 108 160 122 160 150C148 134 134 128 120 128C106 128 92 134 80 150Z" /></Spot>}
          {who === 'ceramicist' && <Spot><F ink="s4" d="M78 152C78 122 98 108 120 108C142 108 162 122 162 152C150 140 132 132 112 134C98 136 86 144 78 152Z" /></Spot>}
          {who === 'illustrator' && <Spot><F ink="navy" d="M78 150C82 122 102 112 122 112C146 112 162 126 164 152C148 142 124 136 100 140C92 142 84 146 78 150Z" /></Spot>}
          {who === 'developer' && <Spot><F ink="butter" d="M74 146C74 118 96 100 120 100C146 100 168 118 166 146C150 136 90 136 74 146Z" /><F ink="butter" d="M70 142h100v12H70Z" /></Spot>}
          {who === 'producer' && <Spot><rect x="58" y="154" width="22" height="40" rx="10" className="fill-lime" /><rect x="160" y="154" width="22" height="40" rx="10" className="fill-lime" /></Spot>}
          <Ink>
            <I d={TORSO} />
            <I d="M107 206v26c8 8 18 8 26 0v-26" />
            <I d={HEAD} />
            {/* face */}
            <circle cx="104" cy="164" r="3.2" fill="currentColor" stroke="none" />
            <circle cx="136" cy="164" r="3.2" fill="currentColor" stroke="none" />
            <I d={who === 'ceramicist' ? 'M108 184q12 9 24 0' : 'M106 184q14 10 28 0'} />
            <I d="M120 168v8" strokeWidth="2" />
            {who === 'illustrator' && <><I d="M78 150C84 144 100 138 122 138C142 138 156 144 164 152" /><I d="M70 176C62 124 88 98 120 98C152 98 178 124 170 176" /></>}
            {who === 'photographer' && <><I d="M66 176C58 118 88 96 120 96C152 96 182 118 174 176C172 208 160 230 150 240" /><I d="M80 148C98 130 146 130 164 148" /></>}
            {who === 'coach' && <><I d="M77 162C70 134 80 116 92 112L91 150M163 162C170 134 160 116 148 112L149 150" /><I d="M106 178q14-9 28 0" strokeWidth="4" /><I d="M102 150q6-5 12 0M126 150q6-5 12 0" strokeWidth="1.8" /><I d="M104 232 118 276M136 232 122 276" strokeWidth="1.8" /></>}
            {who === 'producer' && <><I d="M80 150C92 134 106 128 120 128C134 128 148 134 160 150" /><I d="M62 160C58 108 90 90 120 90C150 90 182 108 178 160" /><rect x="58" y="154" width="22" height="40" rx="10" /><rect x="160" y="154" width="22" height="40" rx="10" /></>}
            {who === 'ceramicist' && <><I d="M78 152C86 144 98 136 112 134C132 132 150 140 162 152" /><circle cx="120" cy="88" r="26" /><I d="M104 84c8-6 20-6 32 0" strokeWidth="1.6" /></>}
            {who === 'developer' && <><I d="M74 146C74 118 96 100 120 100C146 100 168 118 166 146" /><I d="M70 142h100v12H70Z" /><circle cx="104" cy="164" r="11" /><circle cx="136" cy="164" r="11" /><I d="M115 164h10M93 160 78 156M147 160l15-4" /></>}
            {/* collar / neckline detail */}
            {who === 'ceramicist' ? <I d="M86 236c10 12 24 18 34 18s24-6 34-18" /> : <I d="M96 240c8 10 16 14 24 14s16-4 24-14" />}
          </Ink>
          {who === 'photographer' && (
            <>
              <Spot><F ink="paper" d="M78 262h58v32H78Z" /><circle cx="107" cy="278" r="9" className="fill-[rgb(var(--riso-navy))]" /></Spot>
              <Ink w={2.2}><I d="M78 262h58v32H78Z" /><I d="M92 262l3-6h24l3 6" /><circle cx="107" cy="278" r="9" /><I d="M96 232 86 262M130 232l6 30" strokeWidth="1.8" /></Ink>
            </>
          )}
          <Phone />
          <Fingers skin={s} />
        </>
      )}
    </Art>
  );
}
