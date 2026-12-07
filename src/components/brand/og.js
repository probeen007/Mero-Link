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
// The URL is user-chosen, so this is SSRF-hardened: https on the default port only, every resolved address
// must be public (checked after DNS, and the socket is pinned to that address so a rebind cannot swap it),
// redirects are followed manually and re-validated (max 3), 3 s overall timeout, 2 MB body cap.
export async function loadAvatar(url) {
  try {
    const { lookup } = await import('node:dns/promises');
    const { isIP } = await import('node:net');
    const https = await import('node:https');
    const signal = AbortSignal.timeout(3000);
    let u = new URL(url || '');
    let res = null;
    for (let hop = 0; hop < 4 && !res; hop++) {
      if (u.protocol !== 'https:' || u.port || u.username || u.password) return null;
      const host = u.hostname.replace(/^\[|\]$/g, '');
      const addrs = isIP(host) ? [{ address: host, family: isIP(host) }] : await lookup(host, { all: true });
      if (!addrs.length || !addrs.every((a) => isPublicIp(a.address))) return null;
      const { address, family } = addrs[0];
      const r = await new Promise((resolve, reject) => {
        const req = https.get(u, { signal, lookup: (h, o, cb) => (o?.all ? cb(null, [{ address, family }]) : cb(null, address, family)) }, resolve);
        req.on('error', reject);
      });
      if (r.statusCode >= 300 && r.statusCode < 400 && r.headers.location) {
        r.resume();
        u = new URL(r.headers.location, u);
        continue;
      }
      res = r;
    }
    if (!res || res.statusCode !== 200) return null;
    if (Number(res.headers['content-length']) > MAX_AVATAR) { res.destroy(); return null; }
    const chunks = [];
    let size = 0;
    for await (const c of res) {
      size += c.length;
      if (size > MAX_AVATAR) { res.destroy(); return null; }
      chunks.push(c);
    }
    const buf = Buffer.concat(chunks);
    const ct = String(res.headers['content-type'] || '').split(';')[0];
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

const MAX_AVATAR = 2e6;

// True only for globally routable unicast addresses. Blocks loopback, private, link-local (incl. the
// 169.254.169.254 metadata address), CGNAT, multicast, reserved and IPv6 equivalents (also ::ffff: mapped).
function isPublicIp(ip) {
  const v4 = (a, b, c) =>
    !(a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
      (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 192 && b === 0 && c <= 2) ||
      (a === 198 && (b === 18 || b === 19 || (b === 51 && c === 100))) || (a === 203 && b === 0 && c === 113));
  const m4 = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip);
  if (m4) return v4(+m4[1], +m4[2], +m4[3]);
  let h;
  try { h = new URL(`http://[${ip}]`).hostname.slice(1, -1); } catch { return false; } // canonical lower-case form
  const mapped = /^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/.exec(h);
  if (mapped) { const x = parseInt(mapped[1], 16); return v4(x >> 8, x & 255, parseInt(mapped[2], 16) >> 8); }
  return /^[23]/.test(h) && !/^(2001:0?db8:|2002:|3fff:)/.test(h); // global unicast 2000::/3 minus docs and 6to4
}
