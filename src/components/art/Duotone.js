import Image from 'next/image';
import clsx from 'clsx';

// A photo in the print look: two-ink duotone plus a dot screen (CSS in globals.css, .duotone).
// shadow / light are brand ink names: ink, accent, lime, sky, butter, pink.
export default function Duotone({ src, alt = '', width, height, sizes, shadow = 'ink', light = 'pink', className, priority, fill }) {
  return (
    <div className={clsx('duotone overflow-hidden', className)} style={{ '--duo-a': `var(--${shadow})`, '--duo-b': `var(--${light})` }}>
      <Image src={src} alt={alt} {...(fill ? { fill: true } : { width, height })} sizes={sizes} priority={priority} className={clsx('h-full w-full object-cover')} />
    </div>
  );
}
