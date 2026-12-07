// Helpers for next/og (satori) images: explicit colours, numeric sizes, bundled fonts.
import { CUTS, WORDMARK, LOCKUP, BRAND_COLORS } from './paths';
import { BRICOLAGE_800, BRICOLAGE_500 } from './fontData';

export const COLORS = { ...BRAND_COLORS, lime: '#D4F55A', sky: '#9CCBFF', butter: '#FFE27A', pink: '#FFB8D9' };

let fontCache;
export async function brandFonts() {
  if (!fontCache) {
    const buf = (b64) => { const b = Buffer.from(b64, 'base64'); return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength); };
    fontCache = [
      { name: 'Bricolage', data: buf(BRICOLAGE_800), weight: 800, style: 'normal' },
      { name: 'Bricolage', data: buf(BRICOLAGE_500), weight: 500, style: 'normal' },
    ];
  }
  return fontCache;
}

export function BrandMark({ height, ink = COLORS.ink, coral = COLORS.coral, cut = 'full' }) {
  const c = CUTS[cut === 'full' ? 'full' : cut];
  const [x, y, w, h] = c.vb;
  return (
    <svg width={Math.round((height * w) / h)} height={height} viewBox={`${x} ${y} ${w} ${h}`}>
      <path d={c.d} fill="none" stroke={ink} strokeWidth={c.sw} strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={c.core[0]} cy={c.core[1]} r={c.core[2]} fill={coral} />
      <circle cx={c.node[0]} cy={c.node[1]} r={c.node[2]} fill={coral} />
    </svg>
  );
}

export function lockupSize(height, cut = 'full') {
  const c = CUTS[cut];
  const [, , vw, vh] = c.vb;
  const s = (vh * LOCKUP.txt) / 100;
  const W = vw + LOCKUP.gap * vh + WORDMARK.w * s;
  return { width: Math.round((height * W) / vh), height };
}

export function BrandLockup({ height, ink = COLORS.ink, coral = COLORS.coral, cut = 'full' }) {
  const c = CUTS[cut];
  const [vx, vy, vw, vh] = c.vb;
  const s = (vh * LOCKUP.txt) / 100;
  const x0 = vw + LOCKUP.gap * vh;
  const W = x0 + WORDMARK.w * s;
  return (
    <svg width={Math.round((height * W) / vh)} height={height} viewBox={`0 0 ${W} ${vh}`}>
      <g transform={`translate(${-vx} ${-vy})`}>
        <path d={c.d} fill="none" stroke={ink} strokeWidth={c.sw} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={c.core[0]} cy={c.core[1]} r={c.core[2]} fill={coral} />
        <circle cx={c.node[0]} cy={c.node[1]} r={c.node[2]} fill={coral} />
      </g>
      <g transform={`translate(${x0} ${c.base - vy}) scale(${s})`}>
        <path d={WORDMARK.d} fill={ink} />
      </g>
    </svg>
  );
}

// Halftone dot field (riso look): a grid of dots that grows from `from` corner. Deterministic.
export function Halftone({ width, height, color, step = 22, max = 8, corner = 'tr', opacity = 1 }) {
  const dots = [];
  const cols = Math.ceil(width / step), rows = Math.ceil(height / step);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const px = corner.includes('r') ? c / cols : 1 - c / cols; // 1 at the named corner side
      const py = corner.includes('b') ? r / rows : 1 - r / rows;
      const k = Math.max(0, 1 - Math.hypot(1 - px, 1 - py) * 0.9);
      const rad = max * k * k;
      if (rad > 0.8) dots.push(<circle key={`${r}-${c}`} cx={c * step + step / 2} cy={r * step + step / 2} r={rad} fill={color} />);
    }
  }
  return <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ opacity }}>{dots}</svg>;
}

// QR code as one svg path (dark modules only), 2-module quiet zone.
export async function qrSvg(text, px, ink = COLORS.ink) {
  const QRCode = (await import('qrcode')).default;
  const qr = QRCode.create(text, { errorCorrectionLevel: 'M' });
  const n = qr.modules.size;
  let d = '';
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) if (qr.modules.data[y * n + x]) d += `M${x + 2} ${y + 2}h1v1h-1z`;
  return (
    <svg width={px} height={px} viewBox={`0 0 ${n + 4} ${n + 4}`}>
      <path d={d} fill={ink} />
    </svg>
  );
}

// Fetch an avatar for satori, which reads png/jpeg/gif only. Other formats go through sharp when it is installed.
// Returns a data URI, or null so the caller can fall back to the initial / mark.
export async function loadAvatar(url) {
  if (!/^https?:\/\//.test(url || '')) return null;
  try {
    const ac = new AbortController();
    const t = setTimeout(() => ac.abort(), 3500);
    const r = await fetch(url, { signal: ac.signal });
    clearTimeout(t);
    if (!r.ok) return null;
    const ct = (r.headers.get('content-type') || '').split(';')[0];
    const buf = Buffer.from(await r.arrayBuffer());
    if (buf.length > 4e6) return null;
    if (/^image\/(png|jpe?g|gif)$/.test(ct)) return `data:${ct};base64,${buf.toString('base64')}`;
    try {
      const sharp = (await import('sharp')).default;
      const png = await sharp(buf).resize(640, 640, { fit: 'cover' }).png().toBuffer();
      return `data:image/png;base64,${png.toString('base64')}`;
    } catch {
      return null;
    }
  } catch {
    return null;
  }
}
