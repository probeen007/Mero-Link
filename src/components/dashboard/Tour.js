'use client';
import { useState } from 'react';
import { PiPlayCircleBold } from 'react-icons/pi';
import { Button } from '@/components/ui';
import TutorialModal from '@/components/tutorial/TutorialModal';

export default function TourButton({ className, variant = 'secondary', size = 'md' }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} size={size} className={className} onClick={() => setOpen(true)}>
        <PiPlayCircleBold aria-hidden /> Watch the 60-second tour
      </Button>
      <TutorialModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
