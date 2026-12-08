import ProfileView from '@/components/profile/ProfileView';

const PAGE = {
  displayName: 'Camille Laurent', location: 'Lyon', theme: 'paper', bgMode: 'theme', linkStyle: 'list',
  bio: 'Pastry cook. Cakes to order, a baking class and the recipes I use.',
  buttons: { instagram: 'https://instagram.com', tiktok: 'https://tiktok.com', whatsapp: 'https://wa.me' },
  links: [
    { key: 'h1', title: 'Order a cake', subtitle: 'Two weeks notice please', url: 'https://example.com/cakes', featured: true },
    { key: 'h2', title: 'The recipe book', subtitle: 'PDF, 42 recipes', url: 'https://example.com/book' },
    { key: 'h3', title: 'Buy me a coffee', subtitle: 'Tips go to the next class', url: 'https://example.com/tip' },
    { key: 'h4', title: 'Book a class or an event', url: 'https://example.com/book-a-call' },
  ],
};
const USER = { image: '/images/demo/camille.webp' };
const H = 800; // height of the page box in px

// from: where the line meets the page (px from its top). to: where the note sits. Notes are spaced evenly.
// Mobile ignores both and stacks the notes under the page.
const NOTES = [
  { from: 330, to: 100, title: 'Social icons', text: 'Each network gets its own icon.' },
  { from: 420, to: 250, title: 'A featured link', text: 'Make the main thing bigger.' },
  { from: 510, to: 400, title: 'A shop link', text: 'Your store or a single product.' },
  { from: 575, to: 550, title: 'A payment link', text: 'A tip jar, a donation page or a checkout.' },
  { from: 650, to: 700, title: 'Contact', text: 'Email, phone number or a booking page.' },
];

// One real profile with notes on its real parts. Decorative: inert, so nothing on it can be tabbed to or clicked.
export default function AddressHolds({ heading }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_390px_1.2fr] lg:gap-0">
      <div>{heading}</div>
      <div aria-hidden inert className="ml-still relative w-full max-w-[390px] overflow-hidden rounded-tile border border-line shadow-lift [mask-image:linear-gradient(to_bottom,black_92%,transparent)]" style={{ height: H }}>
        <ProfileView page={PAGE} user={USER} uri="camille" preview />
      </div>
      <div className="relative">
        <svg aria-hidden width="88" height={H} className="absolute left-0 top-0 hidden text-ink/40 lg:block">
          {NOTES.map((n, i) => (
            <g key={n.title} stroke="currentColor" strokeWidth="1" fill="none">
              <path d={`M0 ${n.from} L88 ${n.to}`} pathLength="1" className="ml-line" style={{ '--i': i }} />
              <circle cx="1" cy={n.from} r="2.5" fill="currentColor" stroke="none" />
            </g>
          ))}
        </svg>
        <ul className="lg:h-[800px]">
          {NOTES.map((n, i) => (
            <li key={n.title} className={'ml-note ' + (i ? 'mt-6 lg:absolute lg:left-0 lg:right-0 lg:top-[var(--y)] lg:mt-0 lg:-translate-y-1/2 lg:pl-24' : 'lg:absolute lg:left-0 lg:right-0 lg:top-[var(--y)] lg:-translate-y-1/2 lg:pl-24')} style={{ '--y': `${n.to}px`, '--i': i }}>
              <h3 className="font-display text-lg font-semibold tracking-tight">{n.title}</h3>
              <p className="mt-1 max-w-sm text-muted">{n.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
