// On-brand images: site OG, profile OG / share card, and the digital ID card.
// Riso look: flat ink shapes, a second colour printed slightly out of register, halftone dots.
import { ImageResponse } from 'next/og';
import { SITE_URL } from '@/libs/site';
import { resolveTheme } from '@/libs/themes';
import { brandFonts, BrandLockup, BrandMark, Halftone, qrSvg, loadAvatar, COLORS } from './og';

const HEX = /^#[0-9a-f]{3,8}$/i;
const host = new URL(SITE_URL).host;

function palette(page) {
  const { style } = resolveTheme(page);
  const rawBg = style['--p-bg'] || '';
  const usable = HEX.test(rawBg) || /^(linear|radial)-gradient/.test(rawBg);
  const bg = usable ? rawBg : '#17161B';
  const fg = usable ? style['--p-fg'] || '#111014' : '#F5F4F0';
  const accent = HEX.test(style['--p-accent'] || '') ? style['--p-accent'] : COLORS.coral;
  const chip = HEX.test(rawBg) ? rawBg : '#17161B';
  return { bg, fg, accent, chip };
}

async function who(uri, data) {
  const name = data?.page?.displayName || data?.user?.name || `@${uri}`;
  const raw = data?.page?.bio || '';
  const bio = raw.length > 110 ? `${raw.slice(0, 107).replace(/\s+\S*$/, '')}...` : raw;
  const links = (data?.page?.links || []).filter((l) => l.url && !l.hidden).length;
  const image = await loadAvatar(data?.user?.image);
  return { name, image, bio, links, initial: /^[A-Za-z0-9]/.test(name) ? name[0].toUpperCase() : null };
}

// Square-ish photo with the accent plate printed 18 px out of register.
function Photo({ size, image, accent, bg, fg, initial, radius = 56 }) {
  return (
    <div style={{ display: 'flex', position: 'relative', width: size + 22, height: size + 22, flexShrink: 0 }}>
      <div style={{ position: 'absolute', left: 22, top: 22, width: size, height: size, borderRadius: radius, background: accent, display: 'flex' }} />
      {image ? (
        // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
        <img src={image} width={size} height={size} style={{ position: 'absolute', left: 0, top: 0, borderRadius: radius, objectFit: 'cover' }} />
      ) : (
        <div style={{ position: 'absolute', left: 0, top: 0, width: size, height: size, borderRadius: radius, background: fg, display: 'flex', alignItems: 'center', justifyContent: 'center', color: bg, fontSize: size * 0.5, fontWeight: 800 }}>
          {initial || <BrandMark height={size * 0.55} ink={bg} coral={accent} />}
        </div>
      )}
    </div>
  );
}

const SIZE_OG = { width: 1200, height: 630 };

export async function siteImage() {
  const fonts = await brandFonts();
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: COLORS.paper, color: COLORS.ink, fontFamily: 'Bricolage' }}>
        <div style={{ position: 'absolute', right: 0, top: 0, display: 'flex' }}>
          <Halftone width={520} height={420} color={COLORS.butter} max={9} />
        </div>
        <div style={{ position: 'absolute', right: 100, top: 130, display: 'flex' }}>
          <BrandMark height={400} ink={COLORS.sky} coral={COLORS.sky} />
        </div>
        <div style={{ position: 'absolute', right: 120, top: 112, display: 'flex' }}>
          <BrandMark height={400} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: 72, width: '100%' }}>
          <BrandLockup height={56} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <div style={{ fontSize: 100, fontWeight: 800, letterSpacing: -3.5, lineHeight: 1 }}>One link</div>
            <div style={{ fontSize: 100, fontWeight: 800, letterSpacing: -3.5, lineHeight: 1, color: COLORS.coral }}>for all of you.</div>
            <div style={{ fontSize: 30, fontWeight: 500, marginTop: 28, maxWidth: 640, lineHeight: 1.3 }}>Your socials, videos, shop and work on one page that is yours.</div>
          </div>
          <div style={{ fontSize: 28, fontWeight: 500, display: 'flex' }}>{host}</div>
        </div>
      </div>
    ),
    { ...SIZE_OG, fonts },
  );
}

export async function shareCard({ uri, data }) {
  const fonts = await brandFonts();
  const { bg, fg, accent } = palette(data?.page);
  const w = await who(uri, data);
  const nameSize = w.name.length > 22 ? 60 : w.name.length > 14 ? 72 : 88;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: bg, color: fg, fontFamily: 'Bricolage' }}>
        <div style={{ position: 'absolute', right: 0, top: 0, display: 'flex' }}>
          <Halftone width={480} height={320} color={accent} opacity={0.4} max={9} />
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', padding: 64 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 56, flex: 1 }}>
            <Photo size={290} image={w.image} accent={accent} bg={bg} fg={fg} initial={w.initial} />
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ fontSize: nameSize, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>{w.name}</div>
              <div style={{ fontSize: 34, fontWeight: 500, marginTop: 14, opacity: 0.75 }}>{`${host}/${uri}`}</div>
              {w.bio ? <div style={{ fontSize: 30, fontWeight: 500, marginTop: 26, opacity: 0.88, lineHeight: 1.3 }}>{w.bio}</div> : null}
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <BrandLockup height={46} ink={fg} coral={accent} />
            <div style={{ display: 'flex', background: accent, color: COLORS.ink, fontSize: 28, fontWeight: 800, padding: '12px 28px', borderRadius: 999 }}>
              {w.links > 0 ? `${w.links} links inside` : 'See my links'}
            </div>
          </div>
        </div>
      </div>
    ),
    { ...SIZE_OG, fonts },
  );
}

// Digital ID: CR80 proportions (1.586), rounded corners, scannable QR to the page.
export async function idCard({ uri, data }) {
  const fonts = await brandFonts();
  const { bg, fg, accent, chip } = palette(data?.page);
  const w = await who(uri, data);
  const qr = await qrSvg(`${SITE_URL}/${uri}`, 250);
  const nameSize = w.name.length > 24 ? 50 : w.name.length > 14 ? 60 : 70;
  const dot = (c) => <div key={c} style={{ display: 'flex', width: 44, height: 44, borderRadius: 22, background: c, border: `4px solid ${fg}` }} />;
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', position: 'relative', background: bg, color: fg, fontFamily: 'Bricolage', borderRadius: 44 }}>
        <div style={{ position: 'absolute', left: 0, bottom: 0, display: 'flex' }}>
          <Halftone width={380} height={200} color={accent} opacity={0.3} corner="bl" max={7} />
        </div>
        <div style={{ position: 'absolute', left: 540, top: 26, width: 120, height: 20, borderRadius: 10, background: fg, opacity: 0.18, display: 'flex' }} />
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', width: '100%', padding: '64px 60px 52px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <BrandLockup height={44} ink={fg} coral={accent} />
            <div style={{ fontSize: 24, fontWeight: 800, letterSpacing: 4, opacity: 0.7, display: 'flex' }}>DIGITAL ID</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 44 }}>
            <Photo size={300} image={w.image} accent={accent} bg={bg} fg={fg} initial={w.initial} />
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
              <div style={{ fontSize: nameSize, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>{w.name}</div>
              <div style={{ fontSize: 32, fontWeight: 500, marginTop: 12, opacity: 0.8 }}>{`@${uri}`}</div>
              <div style={{ display: 'flex', gap: 10, marginTop: 30 }}>{[chip, accent, fg].map(dot)}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 290, flexShrink: 0 }}>
              <div style={{ display: 'flex', background: COLORS.paper, padding: 20, borderRadius: 28, border: `4px solid ${fg}` }}>{qr}</div>
              <div style={{ fontSize: 26, fontWeight: 800, marginTop: 16, textAlign: 'center', display: 'flex' }}>Scan to find all of me</div>
            </div>
          </div>
          <div style={{ fontSize: 26, fontWeight: 500, opacity: 0.8, display: 'flex' }}>{`${host}/${uri}`}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 757, fonts },
  );
}
