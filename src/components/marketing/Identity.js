import clsx from 'clsx';
import { SiInstagram, SiYoutube, SiSpotify, SiGithub } from 'react-icons/si';
import { PiStorefrontBold, PiCalendarCheckBold, PiEnvelopeSimpleBold, PiImagesBold } from 'react-icons/pi';
import { Character, DrawOn } from '@/components/art';
import { Ink, I } from '@/components/art/kit';

// Where each spoke points, as percentages of the diagram box, and the chip that sits there.
const SPOKES = [
  { x: 12, y: 14, icon: SiInstagram, label: 'Instagram', tone: 'bg-pink' },
  { x: 7, y: 50, icon: SiYoutube, label: 'YouTube channel', tone: 'bg-butter' },
  { x: 14, y: 86, icon: PiStorefrontBold, label: 'Your shop', tone: 'bg-lime' },
  { x: 50, y: 7, icon: PiImagesBold, label: 'Portfolio', tone: 'bg-sky' },
  { x: 88, y: 14, icon: SiSpotify, label: 'Spotify', tone: 'bg-lime' },
  { x: 93, y: 50, icon: PiCalendarCheckBold, label: 'Book a call', tone: 'bg-accent' },
  { x: 86, y: 86, icon: SiGithub, label: 'Code', tone: 'bg-butter' },
  { x: 50, y: 95, icon: PiEnvelopeSimpleBold, label: 'Newsletter', tone: 'bg-sky' },
];

const Chip = ({ s, className, style }) => (
  <span style={style} className={clsx('inline-flex items-center gap-2 whitespace-nowrap rounded-tile border-2 border-ink px-3.5 py-2 text-sm font-semibold text-on-sticker shadow-sticker-sm', s.tone, className)}>
    <s.icon className="h-4 w-4" aria-hidden />{s.label}
  </span>
);

// A person at the centre, everything they are online around them.
export default function Identity() {
  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 md:hidden">
        <div className="col-span-full mx-auto w-40"><Character who="coach" /></div>
        {SPOKES.map((s) => <Chip key={s.label} s={s} className="justify-start" />)}
      </div>
      <DrawOn className="relative mx-auto hidden h-[30rem] max-w-4xl md:block">
        <svg aria-hidden viewBox="0 0 896 480" preserveAspectRatio="none" className="absolute inset-0 h-full w-full text-ink">
          <Ink w={1.6}>
            {SPOKES.map((s) => <I key={s.label} d={`M448 250 L${Math.round(s.x * 8.96)} ${Math.round(s.y * 4.8)}`} />)}
          </Ink>
        </svg>
        <div className="absolute left-1/2 top-[48%] w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-bg p-3"><Character who="coach" /></div>
        {SPOKES.map((s) => (
          <Chip key={s.label} s={s} style={{ left: `${s.x}%`, top: `${s.y}%` }} className="absolute -translate-x-1/2 -translate-y-1/2" />
        ))}
      </DrawOn>
    </>
  );
}
