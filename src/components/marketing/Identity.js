import { PiShareNetworkBold, PiStorefrontBold, PiPlayCircleBold, PiBriefcaseBold, PiHandCoinsBold, PiAddressBookBold } from 'react-icons/pi';

const ITEMS = [
  { icon: PiShareNetworkBold, title: 'Socials', text: 'Icons for 20+ networks, so people can follow you where you post.' },
  { icon: PiStorefrontBold, title: 'Shop and digital products', text: 'Link straight to your store, your downloads or a single product.' },
  { icon: PiPlayCircleBold, title: 'Music and video', text: 'YouTube, Vimeo, Spotify and TikTok play on the page.' },
  { icon: PiBriefcaseBold, title: 'Work and portfolio', text: 'Point to your best projects, your CV or a booking page.' },
  { icon: PiHandCoinsBold, title: 'Payments and support', text: 'Add a tip jar, a donation page or a checkout as a featured link.' },
  { icon: PiAddressBookBold, title: 'Contact details', text: 'An email, a phone number and a button to message you.' },
];

// What one page can carry. Plain list, one icon per item.
export default function Identity() {
  return (
    <ul className="grid gap-x-10 gap-y-9 sm:grid-cols-2">
      {ITEMS.map(({ icon: Icon, title, text }) => (
        <li key={title} className="flex gap-4">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-tile border border-line bg-surface text-accent-text"><Icon className="h-5 w-5" aria-hidden /></span>
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight">{title}</h3>
            <p className="mt-1 text-muted">{text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
