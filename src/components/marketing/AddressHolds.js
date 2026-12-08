import clsx from 'clsx';
import ProfileView from '@/components/profile/ProfileView';

const PAGE = {
  displayName: 'Camille Laurent', location: 'Lyon', theme: 'paper', bgMode: 'theme', linkStyle: 'list',
  bio: 'Pastry cook. Cakes to order, a baking class and the recipes I use.',
  buttons: { instagram: 'https://instagram.com', tiktok: 'https://tiktok.com', whatsapp: 'https://wa.me' },
  videos: [{ url: 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', platform: 'youtube', title: 'Laminating croissant dough' }],
  links: [
    { key: 'h1', title: 'Order a cake', subtitle: 'Two weeks notice please', url: 'https://example.com/cakes', featured: true },
    { key: 'h2', title: 'The recipe book', subtitle: 'PDF, 42 recipes', url: 'https://example.com/book' },
    { key: 'h3', title: 'Buy me a coffee', subtitle: 'Tips go to the next class', url: 'https://example.com/tip' },
    { key: 'h4', title: 'Book a class or an event', url: 'https://example.com/book-a-call' },
  ],
};
const USER = { image: '/images/demo/camille.webp' };

// y is where the leader line meets the page (px from its top). Mobile ignores it and stacks the notes.
const NOTES = [
  { y: 325, title: 'Social icons', text: 'Each network gets its own icon.' },
  { y: 477, title: 'Video and music', text: 'YouTube, Vimeo, Spotify and TikTok play here.' },
  { y: 754, title: 'A shop link', text: 'Your store or a single product.' },
  { y: 817, title: 'A payment link', text: 'A tip jar, a donation page or a checkout.' },
  { y: 900, title: 'Contact', text: 'Email, phone number or a booking page.' },
];

// One real profile with notes on its real parts. Decorative: inert, so nothing on it can be tabbed to or clicked.
export default function AddressHolds({ heading }) {
  return (
    <div className="grid gap-10 lg:grid-cols-[1fr_390px_1.2fr] lg:gap-0">
      <div>{heading}</div>
      <div aria-hidden inert className="ml-still relative h-[1000px] w-full max-w-[390px] overflow-hidden rounded-tile border border-line shadow-lift [mask-image:linear-gradient(to_bottom,black_92%,transparent)]">
        <ProfileView page={PAGE} user={USER} uri="camille" preview />
      </div>
      <ul className="relative lg:ml-0">
        {NOTES.map((n, i) => (
          <li key={n.title} className={clsx('lg:absolute lg:left-0 lg:right-0 lg:top-[var(--y)] lg:-translate-y-1/2 lg:pl-24', i && 'mt-6 lg:mt-0')} style={{ '--y': `${n.y}px` }}>
            <span aria-hidden className="absolute left-0 top-1/2 hidden h-px w-20 bg-ink/40 lg:block" />
            <h3 className="font-display text-lg font-semibold tracking-tight">{n.title}</h3>
            <p className="mt-1 max-w-sm text-muted">{n.text}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
