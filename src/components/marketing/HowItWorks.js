import { SITE_HOST } from '@/libs/site';
import { PiAtBold, PiLinkBold, PiPaletteBold, PiShareFatBold } from 'react-icons/pi';
import Reveal from './Reveal';

const STEPS = [
  { icon: PiAtBold, title: 'Claim your name', text: `Sign in with Google and pick ${SITE_HOST}/yourname. Your page exists straight away.` },
  { icon: PiLinkBold, title: 'Add your links', text: 'Each link has a title and a destination. Reorder them by dragging.' },
  { icon: PiPaletteBold, title: 'Pick a theme', text: 'Choose a look, then change colours, fonts and buttons. Your links stay put.' },
  { icon: PiShareFatBold, title: 'Share it', text: 'Copy the link into your bio, or print the QR code. Check taps per link in analytics.' },
];

export default function HowItWorks() {
  return (
    <ol className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
      {STEPS.map(({ icon: Icon, title, text }) => (
        <Reveal as="li" key={title} className="border-t border-ink/20 pt-6">
          <span className="grid h-11 w-11 place-items-center rounded-tile bg-surface text-accent-text shadow-lift"><Icon className="h-5 w-5" aria-hidden /></span>
          <h3 className="mt-6 font-display text-xl font-semibold tracking-tight">{title}</h3>
          <p className="mt-2 text-muted">{text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
