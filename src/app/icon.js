import { ImageResponse } from 'next/og';
import { BrandMark, COLORS } from '@/components/brand/og';

export function generateImageMetadata() {
  return [
    { id: '32', size: { width: 32, height: 32 }, contentType: 'image/png' },
    { id: '16', size: { width: 16, height: 16 }, contentType: 'image/png' },
  ];
}

// Hand-tuned cuts: 3 arches at 32 px, 2 arches at 16 px. Ink on a transparent tile.
export default async function Icon({ id }) {
  const px = Number(id);
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', background: COLORS.paper, borderRadius: px * 0.22 }}>
        <BrandMark height={Math.round(px * 0.88)} cut={px >= 32 ? 'c32' : 'c16'} />
      </div>
    ),
    { width: px, height: px },
  );
}
