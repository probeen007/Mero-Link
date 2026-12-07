import clsx from 'clsx';

// Paper wrapper: grain over the content and a stacking context so blend modes stay inside.
export default function Print({ as: Tag = 'div', className, children, ...props }) {
  return <Tag className={clsx('print', className)} {...props}>{children}</Tag>;
}

// Text or any node printed twice: a coloured plate a few px off the key line.
export function Misreg({ children, ink = 'accent', className, dx = 3, dy = 2 }) {
  return (
    <span className={clsx('relative inline-block', className)}>
      <span aria-hidden className="pointer-events-none absolute inset-0 select-none mix-blend-multiply dark:mix-blend-normal" style={{ color: `rgb(var(--${ink}))`, transform: `translate(${dx}px, ${dy}px)` }}>{children}</span>
      <span className="relative">{children}</span>
    </span>
  );
}
