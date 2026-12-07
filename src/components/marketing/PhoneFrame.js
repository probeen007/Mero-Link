import clsx from 'clsx';

// A phone body for real ProfileView renders. Sized by the caller (width), height follows the aspect ratio.
// The translateZ keeps the profile's fixed background inside the screen.
export default function PhoneFrame({ className, children }) {
  return (
    <div className={clsx('relative aspect-[9/19] overflow-hidden rounded-[2.6rem] border-[9px] border-on-sticker bg-on-sticker shadow-[0_40px_80px_-30px_rgb(17_16_20/0.5)]', className)}>
      <div className="absolute left-1/2 top-1.5 z-20 h-5 w-20 -translate-x-1/2 rounded-full bg-on-sticker" aria-hidden />
      <div className="absolute inset-0 overflow-y-auto overflow-x-hidden rounded-[2rem] no-scrollbar [transform:translateZ(0)]">{children}</div>
    </div>
  );
}
