// Gallery groups, built from the `for` tags in libs/themes.js. A theme can sit in more than one group.
import { THEMES, THEME_KEYS } from '@/libs/themes';

export const GROUPS = [
  { id: 'creators', label: 'Creators', tags: ['creator', 'influencer', 'social', 'lifestyle', 'art', 'illustration', 'zine', 'design', 'agency', 'bold', 'playful', 'writer', 'portfolio', 'photography', 'film', 'visual'] },
  { id: 'music', label: 'Music and video', tags: ['music', 'artist', 'podcast', 'dj', 'nightlife'] },
  { id: 'business', label: 'Business and pro', tags: ['professional', 'consultant', 'legal', 'realestate', 'corporate', 'brand', 'business', 'team', 'minimal', 'everyone'] },
  { id: 'shops', label: 'Food and shops', tags: ['food', 'cafe', 'restaurant', 'bakery', 'craft', 'boutique', 'jewellery', 'luxury', 'fashion', 'beauty'] },
  { id: 'events', label: 'Events', tags: ['wedding', 'events', 'planner', 'celebration'] },
  { id: 'learning', label: 'Learning', tags: ['education', 'teacher', 'tutor', 'student', 'science'] },
  { id: 'community', label: 'Causes and community', tags: ['nonprofit', 'community', 'charity', 'volunteer', 'family', 'kids', 'textile', 'heritage'] },
  { id: 'tech', label: 'Gaming and tech', tags: ['gaming', 'streamer', 'esports', 'indie', 'developer', 'tech', 'engineering', 'startup', 'retro'] },
  { id: 'outdoors', label: 'Wellness and outdoors', tags: ['wellness', 'yoga', 'therapy', 'meditation', 'fitness', 'coach', 'sports', 'gym', 'nature', 'outdoor', 'travel', 'hiking'] },
  { id: 'accessible', label: 'Accessible and dark', tags: ['accessible', 'highcontrast', 'plain', 'dark'] },
];

export const groupsOf = (key) => GROUPS.filter((g) => THEMES[key].for.some((t) => g.tags.includes(t))).map((g) => g.id);

export const COUNTS = Object.fromEntries(GROUPS.map((g) => [g.id, THEME_KEYS.filter((k) => groupsOf(k).includes(g.id)).length]));

const SAY = { realestate: 'real estate', highcontrast: 'high contrast', dj: 'DJs', everyone: 'everyone', nepal: 'Nepal', indie: 'indie games', esports: 'esports' };
export const forLine = (key) => THEMES[key].for.slice(0, 3).map((t) => SAY[t] || t).join(', ');
