// What the live name preview shows: a made-up page built from the visitor's typed name. Nothing is stored.
const L = (key, title, subtitle, featured) => ({ key, title, ...(subtitle && { subtitle }), url: `https://example.com/${key}`, ...(featured && { featured: true }) });

export const USES = [
  { key: 'creator', label: 'Creator', themes: ['ringlight', 'sticker', 'midnight'], bio: 'Videos, collabs and everything I make, in one place.', socials: ['instagram', 'youtube', 'tiktok'], links: [L('a1', 'Watch the latest video', null, true), L('a2', 'Brand enquiries'), L('a3', 'Join the newsletter')] },
  { key: 'music', label: 'Music', themes: ['vinyl', 'aurora', 'neonnoir'], bio: 'New music, live dates and bookings.', socials: ['spotify', 'youtube', 'soundcloud'], links: [L('b1', 'Listen to the new release', 'Out now', true), L('b2', 'Tour dates'), L('b3', 'Book a live set')] },
  { key: 'business', label: 'Business', themes: ['ledger', 'meridian', 'paper'], bio: 'What we do, how to reach us and where to start.', socials: ['linkedin'], links: [L('c1', 'Book a 30 minute call', null, true), L('c2', 'Services and prices'), L('c3', 'Send us a brief')] },
  { key: 'gaming', label: 'Gaming', themes: ['pixelquest', 'arcade', 'cosmos'], bio: 'Streams, clips and the community Discord.', socials: ['twitch', 'youtube', 'discord'], links: [L('d1', 'Watch live', null, true), L('d2', 'Join the Discord'), L('d3', 'Best clips')] },
  { key: 'wedding', label: 'Wedding', themes: ['soiree', 'sakura', 'gilded'], bio: 'Everything for the day, in one place for our guests.', socials: ['instagram', 'pinterest', 'whatsapp'], links: [L('e1', 'RSVP', 'Please reply soon', true), L('e2', 'Schedule and venue'), L('e3', 'Photos from the day')] },
  { key: 'fitness', label: 'Fitness', themes: ['sprint', 'breathe', 'contour'], bio: 'Classes, plans and a free way to start.', socials: ['instagram', 'youtube'], links: [L('f1', 'Start the free program', null, true), L('f2', 'Book a session'), L('f3', 'Class timetable')] },
  { key: 'food', label: 'Food', themes: ['nightmarket', 'botanical', 'paper'], bio: 'Open hours, the menu and how to reserve.', socials: ['instagram', 'whatsapp'], links: [L('g1', "Today's menu", null, true), L('g2', 'Reserve a table'), L('g3', 'Catering')] },
];

const cap = (w) => w.charAt(0).toUpperCase() + w.slice(1);

// "@mira_clay" -> handle mira_clay, name Mira Clay. "Mira Gurung" -> handle miragurung. Everything is sanitised.
export function parseWho(input) {
  const s = String(input || '').trim().replace(/^@+/, '');
  const handle = s.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9_-]/g, '').slice(0, 30);
  const clean = s.replace(/[^\p{L}\p{N} ._'-]/gu, '').slice(0, 40);
  const handleLike = !/\s/.test(clean) && /[._-]/.test(clean);
  const words = (handleLike ? clean.split(/[._-]+/) : clean.split(/\s+/)).filter(Boolean).slice(0, 4);
  const name = words.map(cap).join(' ');
  const initials = initialsOf(words);
  return { handle, name, initials };
}

// Up to two initials from a list of words; "YN" (your name) when there are none.
export const initialsOf = (words) => words.slice(0, 2).map((w) => Array.from(w)[0].toUpperCase()).join('') || 'YN';

export function previewPage({ name, theme, use }) {
  return {
    displayName: name || 'Your Name', bio: use.bio, theme, bgMode: 'theme', linkStyle: 'list',
    buttons: Object.fromEntries(use.socials.map((b) => [b, `https://${b}.com`])), links: use.links,
  };
}

export const claimHref = (handle, theme) => `/login?${new URLSearchParams({ ...(handle && { name: handle }), theme })}`;
