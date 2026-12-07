// The cast: six original creators with their own silhouettes and poses. Dot eyes, one-line smiles,
// tapering limbs, halftone shadow on the shade side. Demo handles (libs/demo.js) map onto the first four.
import { Art, Spot, Ink, I, F, Part, limb } from './kit';

const WHO = {
  illustrator: 'An illustrator waving and holding a phone',
  producer: 'A music producer with a microphone and a phone',
  ceramicist: 'A ceramicist holding a bowl and showing a phone',
  developer: 'A developer typing on a laptop',
  coach: 'A coach striding with a phone and a whistle',
  photographer: 'A photographer raising a camera',
};
const ALIAS = { aarya: 'illustrator', rohanbeats: 'producer', rohan: 'producer', 'mira.clay': 'ceramicist', miraclay: 'ceramicist', mira: 'ceramicist', kabir: 'developer' };
export const CAST = Object.keys(WHO);

// Head: egg shape with a wide crown and a narrower jaw (jaw = half chin width).
const egg = (cx, cy, w, h, jaw) => `M${cx - w} ${cy}C${cx - w} ${cy - h * 0.95} ${cx + w} ${cy - h * 0.95} ${cx + w} ${cy}C${cx + w} ${cy + h * 0.62} ${cx + jaw} ${cy + h} ${cx} ${cy + h}C${cx - jaw} ${cy + h} ${cx - w} ${cy + h * 0.62} ${cx - w} ${cy}Z`;
const ear = (x, y, s) => `M${x} ${y - 7}c${s * 8} -2 ${s * 9} 14 0 14`;

function Face({ cx, cy, mood = 'smile', brow, look = 0 }) {
  const mouth = { smile: `M${cx - 9} ${cy + 24}q${9 + look} 9 ${18} 0`, laugh: `M${cx - 10} ${cy + 22}q10 14 20 0z`, flat: `M${cx - 7} ${cy + 26}h14` }[mood];
  return (
    <Ink w={2.2}>
      <circle cx={cx - 13 + look} cy={cy + 6} r="3" fill="currentColor" stroke="none" />
      <circle cx={cx + 13 + look} cy={cy + 6} r="3" fill="currentColor" stroke="none" />
      <I d={`M${cx + look} ${cy + 8}q-3 7 1 9`} strokeWidth="1.8" />
      <I d={mouth} fill={mood === 'laugh' ? 'currentColor' : 'none'} />
      {brow && <I d={`M${cx - 19} ${cy - 5}q6-4 12 0M${cx + 7} ${cy - 5}q6-4 12 0`} strokeWidth="1.8" />}
    </Ink>
  );
}

const Neck = ({ x, y0, y1, w = 13, skin, h }) => (
  <Part d={`M${x - w} ${y0}L${x - w - 3} ${y1}Q${x} ${y1 + 12} ${x + w + 3} ${y1}L${x + w} ${y0}Z`} ink={skin} sh={`M${x + 2} ${y0}L${x + w + 3} ${y1}Q${x + 8} ${y1 + 8} ${x + 2} ${y1 + 8}Z`} shade={h.ink} />
);

// A phone showing a short link page. Centre-origin, so callers place and rotate it.
function PhoneBody({ w = 44, hh = 78, h }) {
  const d = `M${-w / 2} -${hh / 2 - 7}a7 7 0 0 1 7 -7h${w - 14}a7 7 0 0 1 7 7v${hh - 14}a7 7 0 0 1 -7 7h-${w - 14}a7 7 0 0 1 -7 -7Z`;
  const r = (y, ink) => <F ink={ink} d={`M${-w / 2 + 5} ${y}h${w - 10}v9h-${w - 10}Z`} />;
  return (
    <g>
      <Spot><F ink="paper" d={d} />{r(-4, 'lime')}{r(9, 'pink')}{r(22, 'sky')}</Spot>
      <Ink w={2}><I d={d} /><circle cx="0" cy={-hh / 2 + 17} r="6" /><I d={`M-8 ${-hh / 2 + 28}h16`} />{[-4, 9, 22].map((y) => <I key={y} d={`M${-w / 2 + 5} ${y}h${w - 10}v9h-${w - 10}Z`} />)}</Ink>
    </g>
  );
}

const Hd = ({ dy = 20, children }) => <g transform={`translate(0 ${dy})`}>{children}</g>;
const Finger = ({ pts, w = 8, skin }) => <Part d={limb(pts, w, w - 1.5)} ink={skin} w={2} />;

function Illustrator({ h }) {
  const s = 's2';
  return (
    <>
      {/* back hair, then torso, waving arm, head */}
      <Hd dy={18}><Part d="M68 164C58 112 88 90 114 90C144 90 168 112 160 166C160 190 152 206 142 214L92 214C80 204 70 188 68 164Z" ink="navy" /></Hd>
      <Part d="M26 300C28 256 60 236 100 232L128 232C170 236 208 256 212 300Z" ink="coral" sh="M150 240C186 252 208 270 212 300H170Z" shade={h.ink} />
      <Ink><I d="M96 246q18 14 38 0" /></Ink>
      <Part d={limb([[184, 252], [214, 226], [206, 178], [200, 146]], 24, 20)} ink="coral" />
      <Part d={limb([[200, 156], [200, 120]], 24, 22)} ink={s} />
      <Part d="M188 134c-2-12 4-20 12-20s14 8 12 20c-2 12-8 18-12 18s-10-6-12-18Z" ink={s} />
      {[[[194, 118], [190, 98]], [[201, 114], [201, 92]], [[209, 116], [212, 95]]].map((pts, i) => <Finger key={i} pts={pts} w={8} skin={s} />)}
      <Finger pts={[[190, 132], [176, 122]]} w={8} skin={s} />
      <Ink w={2}><I d="M196 120q4 6 8 0" strokeWidth="1.5" /></Ink>
      <Neck x={112} y0={206} y1={240} skin={s} h={h} />
<Hd dy={20}>
      <g transform="rotate(6 112 200)">
        <Part d={egg(112, 148, 40, 50, 24)} ink={s} sh="M138 130C156 150 148 190 124 198C142 180 146 156 138 130Z" shade={h.ink} />
        <Part d="M70 142C74 112 98 100 120 102C146 104 160 122 156 146C140 128 108 124 86 140Z" ink="navy" />
        <Face cx={112} cy={150} look={2} />
        <ellipse cx="136" cy="168" rx="10" ry="7" fill={h.coral} />
      </g>
</Hd>
      {/* phone in the other hand */}
      <g transform="translate(62 262) rotate(-9)"><PhoneBody h={h} /></g>
      <Part d={limb([[40, 300], [44, 276], [58, 262]], 22, 16)} ink="coral" />
      <Part d="M70 266c-8 2-14-4-12-10l2-8c2-6 10-6 12-2l6 12c2 6-2 10-8 8Z" ink={s} w={2} />
    </>
  );
}

function Producer({ h }) {
  const s = 's3';
  return (
    <>
      <Part d="M30 300C32 256 66 234 104 232L134 232C176 236 208 256 210 300Z" ink="navy" sh="M150 242C186 254 208 272 210 300H168Z" shade={h.ink} />
      <Part d="M96 236L120 292L144 236Z" ink="paper" />
      {/* headphones resting on the neck */}
      <Part d="M84 226C84 262 156 262 156 226" ink="lime" line={false} />
      <Ink w={5}><I d="M84 228C86 262 154 262 156 228" /></Ink>
      <Part d="M70 226h22v34a11 11 0 0 1-22 0Z" ink="lime" /><Part d="M148 226h22v34a11 11 0 0 1-22 0Z" ink="lime" />
      <Neck x={118} y0={208} y1={238} w={15} skin={s} h={h} />
<Hd dy={20}>
      <Part d={egg(118, 150, 44, 50, 32)} ink={s} sh="M146 128C166 150 158 190 130 200C152 180 154 154 146 128Z" shade={h.ink} />
      <Part d="M72 144C72 108 96 96 120 96C146 96 166 110 164 144C156 128 140 120 118 120C98 120 82 128 72 144Z" ink="s4" />
      <Face cx={118} cy={152} mood="laugh" brow />
      <Ink w={1.8}><I d="M96 188q22 14 44 0" /></Ink>
      <path d="M92 182q26 22 54 0l-4 14q-22 12-46 0z" fill={h.ink} opacity="0.45" />
</Hd>
      {/* mic arm */}
      <Part d={limb([[176, 252], [208, 262], [198, 238], [180, 226]], 26, 20)} ink="navy" />
      <Part d="M168 232c-8-4-8-16 2-18l8-2c8 0 10 12 4 18-4 4-10 6-14 2Z" ink={s} w={2} />
      <Ink w={6}><I d="M176 228L178 212" /></Ink>
      <Part d="M164 198a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z" ink="butter" />
      <circle cx="178" cy="198" r="9" fill={h.ink} opacity="0.45" />
      {/* phone hand low */}
      <g transform="translate(58 268) rotate(8)"><PhoneBody h={h} w={40} hh={72} /></g>
      <Part d={limb([[34, 300], [44, 282], [62, 276]], 24, 18)} ink="navy" />
      <Part d="M70 278c-8 4-16-2-14-9l2-7c2-5 9-5 12-1l4 10c1 4 0 6-4 7Z" ink={s} w={2} />
    </>
  );
}

function Ceramicist({ h }) {
  const s = 's1';
  return (
    <>
      <Hd dy={18}><Part d="M100 96a20 20 0 1 0 40 0a20 20 0 1 0 -40 0Z" ink="s4" /></Hd>
      <Part d="M34 300C36 258 70 236 106 232L136 232C172 236 204 256 206 300Z" ink="teal" />
      <Part d="M78 248C82 272 82 290 80 300H160C158 290 158 272 162 248C148 262 94 262 78 248Z" ink="butter" sh="M130 262C150 262 160 256 162 248C158 272 158 290 160 300H134Z" shade={h.ink} />
      <Ink><I d="M84 248C92 238 98 236 102 234M158 248C150 238 144 236 140 234" /></Ink>
      <Neck x={118} y0={204} y1={238} w={12} skin={s} h={h} />
<Hd dy={18}>
      <g transform="rotate(-4 118 200)">
        <Part d={egg(118, 146, 38, 46, 20)} ink={s} sh="M142 130C158 148 150 184 128 190C146 174 148 152 142 130Z" shade={h.ink} />
        <Part d="M78 150C78 112 98 100 120 100C142 100 160 112 160 150C148 132 130 124 112 126C98 128 86 138 78 150Z" ink="s4" />
        <Face cx={118} cy={148} mood="laugh" />
        <ellipse cx="96" cy="166" rx="9" ry="6" fill={h.coral} />
      </g>
</Hd>
      {/* bowl held in the left hand */}
      <Part d="M26 242h64c0 28-14 42-32 42S26 270 26 242Z" ink="pink" sh="M60 250h30c0 28-14 40-30 40z" shade={h.ink} />
      <Part d="M26 242c0-6 14-10 32-10s32 4 32 10c0 6-14 10-32 10s-32-4-32-10Z" ink="sky" />
      <Part d={limb([[40, 300], [50, 286], [70, 280]], 22, 18)} ink="teal" />
      <Part d="M30 286c-6-2-8-10-2-12l30 2 20 4c4 2 4 8 0 10z" ink={s} w={2} />
      {/* phone shown to the viewer */}
      <g transform="translate(176 190) rotate(10)"><PhoneBody h={h} w={46} hh={84} /></g>
      <Part d={limb([[170, 252], [196, 270], [200, 240], [194, 224]], 24, 18)} ink="teal" />
      <Part d="M170 230c-8 0-10-12-2-16l10-2c8 0 10 10 6 18z" ink={s} w={2} />
    </>
  );
}

function Developer({ h }) {
  const s = 's4';
  return (
    <>
      <Part d="M26 300C26 252 58 232 98 228L142 228C184 232 214 252 214 300Z" ink="sky" sh="M162 238C196 250 214 270 214 300H172Z" shade={h.ink} />
      <Part d="M84 224C92 244 148 244 156 224C150 214 90 214 84 224Z" ink="sky" />
      <Ink><I d="M104 240l-4 24M136 240l4 24" /></Ink>
      <Neck x={120} y0={186} y1={226} w={13} skin={s} h={h} />
<Hd dy={10}>
      <g transform="rotate(5 120 190)">
        <Part d={egg(120, 134, 40, 46, 28)} ink={s} sh="M146 116C164 136 158 176 132 184C152 166 154 140 146 116Z" shade={h.ink} />
        <Part d="M76 130C76 96 98 82 122 82C148 82 166 96 164 130L76 130Z" ink="butter" />
        <Part d="M72 126h96a6 6 0 0 1 0 12H72a6 6 0 0 1 0-12Z" ink="butter" />
        <circle cx="120" cy="80" r="6" fill="currentColor" className="fill-ink" />
        <Face cx={120} cy={138} look={-2} />
        <Ink w={2.2}><circle cx="106" cy="144" r="12" /><circle cx="134" cy="144" r="12" /><I d="M118 144h4M94 142l-14-4M146 142l14-4" /></Ink>
      </g>
</Hd>
      {/* laptop, lid toward the viewer */}
      <Part d="M46 292L62 202H182L198 292Z" ink="paper" sh="M126 202H182L198 292H140Z" shade={h.ink} />
      <Ink w={2}><I d="M46 292H198" /></Ink>
      <Part d="M104 226a14 14 0 1 1 0.1 0Z" ink="coral" w={2} />
      <Ink w={2.4}><I d="M97 234l14-16M99 220l7 5M106 224l-4 6" /></Ink>
      <Part d="M148 226l5 9 10 1-7 7 2 10-10-5-9 5 2-10-7-7 10-1Z" ink="butter" w={2} />
      {/* arms reaching in */}
      <Part d={limb([[40, 266], [46, 292], [62, 300]], 28, 22)} ink="sky" />
      <Part d={limb([[200, 266], [194, 292], [180, 300]], 28, 22)} ink="sky" />
    </>
  );
}

function Coach({ h }) {
  const s = 's3';
  return (
    <>
      {/* back arm and leg first, so the stride reads */}
      <Part d={limb([[104, 112], [74, 138], [60, 170]], 20, 15)} ink="teal" />
      <Part d={limb([[110, 170], [86, 224], [58, 270]], 26, 20)} ink="navy" />
      <Part d="M42 270c10-8 26-6 30 4l4 10H34c-6 0-4-10 8-14Z" ink="coral" />
      <Part d={limb([[128, 108], [128, 190]], 52, 44)} ink="teal" sh="M138 110h12v82h-14z" shade={h.ink} />
      <Ink><I d="M104 112l8 80M110 190q14 10 36 0" strokeWidth="2" /></Ink>
      <Part d="M118 100l10 22 10-22Z" ink="paper" />
      <Part d={limb([[128, 184], [150, 232], [170, 262]], 26, 20)} ink="navy" />
      <Part d="M160 262c10-6 28-2 30 8l2 12h-44c-6 0-4-12 12-20Z" ink="coral" />
      <Part d={limb([[150, 112], [172, 140], [186, 128]], 20, 16)} ink="teal" />
      <Part d="M186 128c-6-2-8-10-2-14l8-2c6 2 8 12 2 16z" ink={s} w={2} />
      <g transform="translate(200 108) rotate(14)"><PhoneBody h={h} w={34} hh={60} /></g>
      <Neck x={128} y0={82} y1={106} w={10} skin={s} h={h} />
      <Part d="M104 72c-10 0-6-34 22-34s34 28 22 34l-6 10H110Z" ink={s} sh="M140 48c8 12 6 28-6 36l-10 2z" shade={h.ink} />
      <Part d="M104 62C104 34 118 28 130 28C146 28 152 42 148 60C140 44 124 40 104 62Z" ink="paper" />
      <Ink w={2}><I d="M104 62C104 34 118 28 130 28C146 28 152 42 148 60" /></Ink>
      <Face cx={127} cy={58} mood="smile" />
      <Ink w={3.4}><I d="M116 70q11-7 22 0" /></Ink>
      <Ink w={1.8}><I d="M112 104l16 40M144 104l-16 40" /></Ink>
      <Part d="M122 146a7 7 0 1 1 0.1 0Z" ink="butter" w={2} />
    </>
  );
}

function Photographer({ h }) {
  const s = 's2';
  return (
    <>
      <Part d="M26 300C30 256 62 236 100 232L140 232C178 236 210 256 214 300Z" ink="lime" sh="M160 242C196 254 212 274 214 300H172Z" shade={h.ink} />
      <Part d="M62 176C54 118 86 92 120 92C154 92 184 118 176 176C174 210 164 230 154 244L88 244C78 230 64 208 62 176Z" ink="pink" sh="M150 110C176 130 178 190 154 244H130C156 200 160 140 150 110Z" shade={h.ink} />
      <Part d={egg(116, 148, 36, 44, 22)} ink={s} sh="M138 132C152 150 146 180 126 190C142 172 144 150 138 132Z" shade={h.ink} />
      <Part d="M76 144C82 118 104 106 124 108C144 110 158 124 154 146C140 130 104 128 76 144Z" ink="pink" />
      <Ink w={2.2}><circle cx="100" cy="150" r="3" fill="currentColor" stroke="none" /><I d="M88 140q8-5 16 0" strokeWidth="1.8" /><I d="M96 176q8 6 16 0" /></Ink>
      {/* strap and camera */}
      <Ink w={3}><I d="M92 244L106 190M152 244L146 190" /></Ink>
      <Part d={limb([[58, 262], [46, 222], [82, 190], [104, 184]], 26, 20)} ink="lime" />
      <Part d="M86 152h94a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8H86a8 8 0 0 1-8-8v-30a8 8 0 0 1 8-8Z" ink="navy" sh="M128 152h52a8 8 0 0 1 8 8v30a8 8 0 0 1-8 8h-52z" shade={h.ink} />
      <Part d="M104 152l6-12h26l6 12Z" ink="navy" />
      <Part d="M128 168a22 22 0 1 0 44 0a22 22 0 1 0 -44 0Z" ink="sky" />
      <circle cx="150" cy="178" r="13" className="fill-[rgb(var(--riso-navy))]" />
      <Ink w={2.4}><circle cx="150" cy="178" r="13" /><circle cx="150" cy="178" r="5" /><I d="M142 170l5 2" /></Ink>
      <Part d={limb([[196, 262], [212, 222], [182, 196], [168, 190]], 26, 20)} ink="lime" />
      <Part d="M90 196c-4-8 0-16 8-14l14 4c6 2 4 12-2 14z" ink={s} w={2} />
      <Part d="M176 198c6-8 16-6 16 2s-6 12-14 10z" ink={s} w={2} />
      <g transform="translate(206 262) rotate(-10)"><PhoneBody h={h} w={38} hh={66} /></g>
    </>
  );
}

const DRAW = { illustrator: Illustrator, producer: Producer, ceramicist: Ceramicist, developer: Developer, coach: Coach, photographer: Photographer };

export function Character({ who: key = 'illustrator', className, title }) {
  const who = WHO[key] ? key : ALIAS[key] || 'illustrator';
  const Draw = DRAW[who];
  const label = title === undefined ? undefined : title || WHO[who];
  return (
    <Art viewBox="0 0 240 300" title={label} className={className}>
      {(h) => <Draw h={h} />}
    </Art>
  );
}
