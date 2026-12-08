import clsx from 'clsx';
import { PiPencilSimpleLineBold, PiPlayCircleBold, PiChartLineUpBold, PiQrCodeBold } from 'react-icons/pi';
import Reveal from './Reveal';

const FEATURES = [
  { icon: PiPencilSimpleLineBold, title: 'Edit with your page beside you', text: 'The editor shows your real page and changes it as you type. Everything saves on its own.', span: 'md:col-span-4' },
  { icon: PiPlayCircleBold, title: 'Videos and music play on your page', text: 'YouTube, Vimeo, Spotify and TikTok load when someone taps play.', span: 'md:col-span-2' },
  { icon: PiChartLineUpBold, title: 'See what people tap', text: 'Views, taps and click rate for every link, over the last 30 days.', span: 'md:col-span-2' },
  { icon: PiQrCodeBold, title: 'A QR code and a share card for every page', text: 'Put it on a flyer, a menu or a business card. Scan, and your whole page opens.', span: 'md:col-span-4' },
];

export default function Features() {
  return (
    <div className="grid gap-4 md:grid-cols-6">
      {FEATURES.map(({ icon: Icon, title, text, span }, i) => (
        <Reveal key={title} className={clsx('rounded-panel border border-line p-7 sm:p-8', i === 0 || i === 3 ? 'bg-surface-2' : 'bg-surface', span)}>
          <Icon className="h-7 w-7 text-accent-text" aria-hidden />
          <h3 className="mt-10 font-display text-xl font-semibold tracking-tight sm:text-2xl">{title}</h3>
          <p className="mt-2 max-w-md text-muted">{text}</p>
        </Reveal>
      ))}
    </div>
  );
}
