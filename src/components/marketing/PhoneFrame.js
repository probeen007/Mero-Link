import clsx from 'clsx';

const BEZEL = 9;

// A phone body for real ProfileView renders. `width` is the outer width in px.
// The profile is laid out at a real phone width (390 px) and scaled down, so text wraps like on a real phone.
export default function PhoneFrame({ width = 280, className, children }) {
  const h = Math.round((width * 19) / 9);
  const scale = (width - BEZEL * 2) / 390;
  return (
    <div className={clsx('relative mx-auto overflow-hidden rounded-[2.6rem] bg-on-sticker shadow-[0_40px_80px_-30px_rgb(17_16_20/0.5)]', className)}
      style={{ width, height: h, border: `${BEZEL}px solid rgb(17 16 20)` }}>
      <div className="absolute left-1/2 top-1.5 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-on-sticker" aria-hidden />
      <div className="absolute left-0 top-0 origin-top-left overflow-hidden [transform:translateZ(0)]"
        style={{ width: 390, height: (h - BEZEL * 2) / scale, transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
