import { ImageResponse } from 'next/og';
import { BrandMark, COLORS } from '@/components/brand/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

// iOS rounds the corners itself, so this is a full-bleed coral tile.
export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: COLORS.coral }}>
        <BrandMark height={112} ink={COLORS.ink} coral={COLORS.paper} />
      </div>
    ),
    size,
  );
}
