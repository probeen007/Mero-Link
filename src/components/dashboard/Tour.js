'use client';
import { useState } from 'react';
import { PiPlayCircleBold } from 'react-icons/pi';
import { Button } from '@/components/ui';
import Dialog from './Dialog';

const CHAPTERS = [
  ['Claim your name', 'Pick the address that is yours.'],
  ['Add links', 'Everything you want people to find.'],
  ['Pick a theme', 'Colors, fonts and buttons that look like you.'],
  ['Share and watch clicks', 'Put the link in your bio and see who taps.'],
];

export default function TourButton({ className, variant = 'secondary', size = 'md' }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant={variant} size={size} className={className} onClick={() => setOpen(true)}>
        <PiPlayCircleBold aria-hidden /> Watch the 60-second tour
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)} label="60-second tour">
        <h2 className="pr-10 font-display text-2xl font-extrabold tracking-tight">The 60-second tour</h2>
        {/* TOUR_PLAYER */}
        <ol className="mt-4 grid gap-3">
          {CHAPTERS.map(([title, text], i) => (
            <li key={title} className="flex gap-3">
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-butter font-mono text-sm font-semibold text-on-sticker">{i + 1}</span>
              <p><span className="font-semibold">{title}.</span> <span className="text-muted">{text}</span></p>
            </li>
          ))}
        </ol>
      </Dialog>
    </>
  );
}
