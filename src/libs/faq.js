import { SITE_HOST } from '@/libs/site';
import { THEME_KEYS } from '@/libs/themes';

const N = THEME_KEYS.length;

export const HOME_FAQ = [
  { q: 'What is Mero Link?', a: 'Mero Link is my link: one address that stands for you and leads to your socials, your shop, your music and your work.' },
  { q: 'Is Mero Link free?', a: `Yes, and there are no paid plans. Unlimited links, all ${N} themes, the theme builder, videos, QR codes and analytics are free.` },
  { q: 'How is Mero Link different from Linktree?', a: 'Both give you one link for your bio. Mero Link adds animated themes you can restyle, a live preview that saves while you edit, videos and music that play on the page, and a click rate for every link, all free. Check Linktree\'s own site for what it includes today.' },
  { q: 'What can I put on my page?', a: 'Links with optional thumbnails and subtitles, featured links, section headers, social icons for 20+ networks, and YouTube, Vimeo, Spotify or TikTok embeds.' },
  { q: 'Will my page show up on Google?', a: 'Each page is rendered on the server with its own title, description, share image and structured data, so search engines and link previews can read it properly.' },
  { q: 'Do I need to install anything?', a: 'No. Sign in with Google, pick a username, and edit from any phone or computer browser.' },
  { q: 'Can I use my own domain?', a: `Not yet. Your page lives at ${SITE_HOST}/yourname.` },
];
