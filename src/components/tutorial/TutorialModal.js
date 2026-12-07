'use client';
import { useEffect, useRef } from 'react';
import { PiXBold } from 'react-icons/pi';
import { Button } from '@/components/ui';
import Tutorial from './Tutorial';

// <TutorialModal open={open} onClose={() => setOpen(false)} />  Native dialog: Esc closes, focus is trapped by the browser.
export default function TutorialModal({ open, onClose }) {
  const ref = useRef(null);
  useEffect(() => {
    const d = ref.current;
    if (d && open && !d.open) d.showModal();
    if (d && !open && d.open) d.close();
  }, [open]);
  return (
    <dialog ref={ref} onClose={onClose} aria-label="Mero Link tour" className="m-auto w-[min(56rem,calc(100vw-1.5rem))] rounded-panel bg-bg p-4 text-ink backdrop:bg-black/50 sm:p-6">
      <div className="mb-3 flex justify-end">
        <Button variant="secondary" size="icon" className="h-11 w-11" aria-label="Close the tour" onClick={onClose}><PiXBold aria-hidden /></Button>
      </div>
      {open && <Tutorial />}
    </dialog>
  );
}
