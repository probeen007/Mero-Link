// Sample profiles used by the marketing site and the theme gallery to show real renders.
// Everyone here is invented. Photos are CC0 portraits stored in public/images/demo (see audit/image-credits.md).
const img = (slug) => `/images/demo/${slug}.webp`;

const PEOPLE = {
  aarya: { name: 'Aarya Shrestha', place: 'Kathmandu', image: img('aarya'), verified: true },
  rohan: { name: 'Rohan Thapa', place: 'Pokhara', image: img('rohan') },
  mira: { name: 'Mira Gurung', place: 'Bhaktapur', image: img('mira') },
  kabir: { name: 'Kabir Joshi', place: 'Lalitpur', image: img('kabir') },
  elena: { name: 'Elena Markovic', place: 'Belgrade', image: img('elena') },
  marcus: { name: 'Marcus Bell', place: 'Atlanta', image: img('marcus') },
  ingrid: { name: 'Ingrid Solheim', place: 'Bergen', image: img('ingrid') },
  kofi: { name: 'Kofi Mensah', place: 'Accra', image: img('kofi') },
  camille: { name: 'Camille Laurent', place: 'Lyon', image: img('camille') },
  luca: { name: 'Luca Ferrante', place: 'Turin', image: img('luca') },
  priya: { name: 'Priya Nair', place: 'Kochi', image: img('priya') },
  tendai: { name: 'Tendai Moyo', place: 'Harare', image: img('tendai') },
  hannah: { name: 'Hannah Weiss', place: 'Vienna', image: img('hannah') },
};

const L = (key, title, subtitle, featured) => ({ key, title, ...(subtitle && { subtitle }), url: `https://example.com/${key}`, ...(featured && { featured: true }) });

// theme -> who, uri, bio, social buttons, links. Each theme gets a page that fits what it is for.
const BY_THEME = {
  paper: ['hannah', 'hannahweiss', 'Writer and editor. Essays on cities, work and quiet rooms.', ['linkedin', 'medium'], [L('p1', 'Latest essay', 'On the cost of open plan', true), L('p2', 'Book a manuscript review'), L('p3', 'Newsletter archive')]],
  midnight: ['kabir', 'kabir', 'Full-stack dev. I write about shipping small, fast web apps.', ['github', 'linkedin', 'twitter'], [L('k1', 'Blog'), L('k2', 'Hire me for a project', null, true), L('k3', 'Open source work')]],
  sticker: ['aarya', 'aarya', 'Illustrator. Drawing tea shops, temples and the people in between.', ['instagram', 'tiktok', 'behance'], [L('a1', 'Print shop', 'A3 and A4 risograph prints', true), L('a2', 'Commission me'), L('a3', 'Patan sketchbook zine')]],
  bubblegum: ['camille', 'camille.cakes', 'Pastry cook. Birthday cakes in pink, lilac and mint, made to order.', ['instagram', 'tiktok'], [L('c1', 'Order a cake', 'Two weeks notice please', true), L('c2', 'Cupcake boxes'), L('c3', 'Baking class for kids')]],
  brutal: ['luca', 'lucaferrante', 'Poster designer. Big type, few colours, printed in Turin.', ['instagram', 'behance'], [L('l1', 'Poster series 04', null, true), L('l2', 'Studio rates'), L('l3', 'Print drop dates')]],
  aurora: ['ingrid', 'ingrid.solheim', 'Landscape photographer. Fjords, long nights and the northern lights.', ['instagram', 'youtube'], [L('i1', 'Aurora prints', 'Signed, limited to 50', true), L('i2', 'Photo walks in Tromso'), L('i3', 'Camera settings guide')]],
  cosmos: ['ingrid', 'ingrid.sky', 'Astrophotography from a dark sky farm. Tracks, stacks and star charts.', ['instagram', 'youtube'], [L('s1', 'Milky Way timelapse', null, true), L('s2', 'Star tracker tutorial'), L('s3', 'Dark sky map')]],
  terminal: ['kabir', 'kabir.dev', 'Full-stack dev. Notes on databases, queues and boring tech.', ['github', 'linkedin', 'twitter'], [L('t1', 'Read the blog'), L('t2', 'Hire me for a project', null, true), L('t3', 'Dotfiles')]],
  synthwave: ['rohan', 'rohanbeats', 'Lo-fi and synth producer. New EP every full moon.', ['spotify', 'youtube', 'soundcloud'], [L('r1', 'Phewa Nights EP', 'Out now on all platforms', true), L('r2', 'Sample pack vol. 2'), L('r3', 'Book a live set')]],
  arcade: ['kofi', 'kofiplays', 'Streams platformers and speedruns. Live Tuesday and Friday.', ['twitch', 'youtube', 'discord'], [L('g1', 'Watch live on Twitch', null, true), L('g2', 'Join the Discord'), L('g3', 'Speedrun leaderboard')]],
  neonnoir: ['rohan', 'rohan.after.dark', 'Late night sets. Dark house, slow builds, one long mix a month.', ['spotify', 'soundcloud'], [L('n1', 'Midnight mix 012', null, true), L('n2', 'Club dates'), L('n3', 'Booking')]],
  editorial: ['hannah', 'hannah.writes', 'Essays and criticism. Writing about books, buildings and bad weather.', ['medium', 'twitter'], [L('e1', 'The new essay', 'Fifteen minute read', true), L('e2', 'Pitch me a story'), L('e3', 'Past columns')]],
  botanical: ['mira', 'mira.clay', 'Hand-thrown ceramics from a tiny studio near Durbar Square.', ['instagram', 'facebook', 'whatsapp'], [L('m1', 'Shop the new mugs', null, true), L('m2', 'Saturday pottery class', '6 seats per class'), L('m3', 'Wholesale enquiries')]],
  ocean: ['priya', 'priya.dives', 'Dive instructor on the Kerala coast. Open water courses and reef cleanups.', ['instagram', 'youtube'], [L('o1', 'Book an open water course', 'Small groups of four', true), L('o2', 'Reef cleanup dates'), L('o3', 'Gear checklist')]],
  sakura: ['elena', 'elena.flora', 'Florist. Soft bouquets, wedding arches and weekly stems by post.', ['instagram', 'pinterest'], [L('f1', 'Weekly flower box', 'Delivered Fridays', true), L('f2', 'Wedding enquiries'), L('f3', 'Bouquet gallery')]],
  himalaya: ['rohan', 'rohan.treks', 'Trek leader in the Annapurna region. Small groups, slow days.', ['instagram', 'whatsapp'], [L('h1', 'Poon Hill trek, March dates', null, true), L('h2', 'Packing list'), L('h3', 'Ask about a custom route')]],
  ledger: ['hannah', 'weiss.law', 'Immigration lawyer in Vienna. Visas, residence permits and family reunion.', ['linkedin'], [L('w1', 'Book a 30 minute consult', 'English and German', true), L('w2', 'Document checklist'), L('w3', 'Fees')]],
  meridian: ['tendai', 'harare.fieldworks', 'Field Works is a ten person survey and mapping firm based in Harare.', ['linkedin', 'twitter'], [L('d1', 'Request a quote', null, true), L('d2', 'Case studies'), L('d3', 'Careers')]],
  ringlight: ['kofi', 'kofi.daily', 'Daily videos on gadgets, street food and getting things done.', ['tiktok', 'instagram', 'youtube'], [L('v1', 'This week on camera', null, true), L('v2', 'Gear I use'), L('v3', 'Brand enquiries')]],
  vinyl: ['rohan', 'rohan.records', 'Producer. Two EPs, one split 7 inch and a monthly radio hour.', ['spotify', 'soundcloud', 'youtube'], [L('b1', 'Listen to the new EP', 'Also on vinyl', true), L('b2', 'Radio hour archive'), L('b3', 'Tour dates')]],
  pixelquest: ['luca', 'lucaquest', 'Indie dev. Making a tiny dungeon crawler about a lost cat.', ['github', 'twitter', 'discord'], [L('q1', 'Play the demo', 'Runs in the browser', true), L('q2', 'Wishlist on Steam'), L('q3', 'Dev log')]],
  sprint: ['marcus', 'marcusbell', 'Strength and sprint coach. Four day plans for busy people.', ['instagram', 'youtube'], [L('x1', 'Start the 6 week plan', null, true), L('x2', 'Book a form check'), L('x3', 'Free warm up routine')]],
  breathe: ['priya', 'priya.breathe', 'Yoga teacher. Slow flow classes and a ten minute morning practice.', ['instagram', 'youtube'], [L('y1', 'Join the morning practice', 'Free, ten minutes', true), L('y2', 'Weekend retreat'), L('y3', 'Class schedule')]],
  nightmarket: ['camille', 'camille.cuisine', 'Supper club and street kitchen. Open Thursday to Saturday after dark.', ['instagram', 'whatsapp'], [L('z1', 'Tonight\'s menu', null, true), L('z2', 'Reserve a table'), L('z3', 'Catering')]],
  gilded: ['elena', 'elena.atelier', 'Jewellery and bridal design. Made by hand, one piece at a time.', ['instagram', 'pinterest'], [L('j1', 'The new collection', 'Spring pieces', true), L('j2', 'Book a fitting'), L('j3', 'Care guide')]],
  darkroom: ['ingrid', 'ingrid.film', 'Shoots film. Portraits, coastlines and the odd double exposure.', ['instagram'], [L('d1', 'Portfolio', null, true), L('d2', 'Print prices'), L('d3', 'Book a portrait session')]],
  blueprint: ['kabir', 'kabir.build', 'Staff engineer. Systems, diagrams and the occasional soldering iron.', ['github', 'linkedin'], [L('u1', 'Architecture notes', null, true), L('u2', 'Talks'), L('u3', 'Open source')]],
  notebook: ['tendai', 'mr.moyo', 'Maths teacher. Worked examples, revision sheets and free practice papers.', ['youtube', 'telegram'], [L('n1', 'Revision pack for Form 4', null, true), L('n2', 'Weekly worked example'), L('n3', 'Ask a question')]],
  soiree: ['elena', 'elena.events', 'Wedding and event planner. Calm days, good flowers, no surprises.', ['instagram', 'pinterest', 'whatsapp'], [L('w1', 'Plan your day with us', 'Spring and summer dates open', true), L('w2', 'Real weddings'), L('w3', 'Planning checklist')]],
  kindred: ['tendai', 'harare.reads', 'We run a free community library and a Saturday homework club.', ['facebook', 'whatsapp'], [L('c1', 'Donate a book', null, true), L('c2', 'Volunteer on Saturdays'), L('c3', 'Annual report')]],
  contour: ['marcus', 'marcus.trails', 'Trail runner and route mapper. Long weekends in the Appalachians.', ['instagram', 'youtube'], [L('t1', 'This month\'s route', 'GPX file included', true), L('t2', 'Gear list'), L('t3', 'Join a group run')]],
  riso: ['aarya', 'aarya.press', 'Two-colour prints, zines and stickers, pulled by hand in a small studio.', ['instagram', 'behance'], [L('z1', 'New zine: Tea Shops', 'Edition of 200', true), L('z2', 'Print shop'), L('z3', 'Studio visits')]],
  clarity: ['hannah', 'hannah.help', 'Free legal information line. Plain answers, large print and phone support.', ['whatsapp'], [L('a1', 'Call us', 'Monday to Friday, 9 to 17', true), L('a2', 'Read this page aloud'), L('a3', 'Forms in large print')]],
  dhaka: ['mira', 'mira.weaves', 'Weaver. Dhaka cloth made on a hand loom in Palpa, ordered by the metre.', ['instagram', 'whatsapp'], [L('h1', 'Order cloth by the metre', null, true), L('h2', 'Loom visit'), L('h3', 'Care and washing')]],
};

function build(theme) {
  const [who, uri, bio, buttons, links] = BY_THEME[theme];
  const p = PEOPLE[who];
  return {
    uri, theme,
    user: { image: p.image, ...(p.verified && { isVerified: true }) },
    page: { displayName: p.name, location: p.place, bio, buttons: Object.fromEntries(buttons.map((b) => [b, `https://${b}.com`])), links },
  };
}

// The four profiles the home page hero phone cycles through.
export const DEMO_PROFILES = ['sticker', 'synthwave', 'botanical', 'terminal'].map(build);

// A profile in the given theme. Every theme has a page written for it; `index` only matters for unknown keys.
export function demoFor(themeKey, index = 0) {
  const d = BY_THEME[themeKey] ? build(themeKey) : DEMO_PROFILES[index % DEMO_PROFILES.length];
  return { page: { ...d.page, uri: d.uri, theme: themeKey, bgMode: 'theme', linkStyle: 'list' }, user: d.user, uri: d.uri };
}
