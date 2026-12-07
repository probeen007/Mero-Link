'use client';
import { useEffect, useRef } from 'react';
import clsx from 'clsx';
import { PiXBold } from 'react-icons/pi';

// Native <dialog>: focus trap, Esc to close and an inert page behind it come from the browser.
// variant "sheet" sits at the bottom edge (phones), "center" in the middle.
export default function Dialog({ open, onClose, label, variant = 'center', className, children }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className={clsx(
        'w-full max-w-none border-0 bg-transparent p-0 text-ink backdrop:bg-ink/60 backdrop:backdrop-blur-sm',
        variant === 'sheet' ? 'm-0 mt-auto max-h-[100dvh] sm:m-auto sm:max-w-md' : 'm-auto max-w-2xl',
        className,
      )}
    >
      {open && (
        <div className={clsx('relative max-h-[92dvh] overflow-y-auto bg-surface px-5 pb-6 pt-5 shadow-lift', variant === 'sheet' ? 'rounded-t-panel sm:rounded-panel' : 'm-4 rounded-panel')}>
          <button type="button" onClick={onClose} className="absolute right-3 top-3 grid h-11 w-11 place-items-center rounded-full text-muted hover:bg-surface-2 hover:text-ink" aria-label="Close">
            <PiXBold aria-hidden />
          </button>
          {children}
        </div>
      )}
    </dialog>
  );
}
