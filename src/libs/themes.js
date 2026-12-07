// Profile themes are plain data. ProfileView + profile.css turn them into a page:
// colours/fonts/radius become --p-* CSS variables, `button`, `avatar`, `align`,
// `effect` and `entrance` become data-attributes that profile.css styles.
import { FONT_CHOICES } from '@/libs/fontChoices';

export const THEMES = {
  paper: {
    name: 'Paper', vibe: 'Clean, quiet, lets your links talk', for: ['minimal','professional','everyone'],
    bg: '#F7F7F5', fg: '#141414', muted: '#6B6B6B', card: '#141414', cardFg: '#FFFFFF', accent: '#141414', line: 'rgba(20,20,20,.1)',
    display: 'geist', body: 'geist', button: 'fill', radius: 14, avatar: 'circle', align: 'center', effect: 'paper', entrance: 'rise', dark: false,
  },
  midnight: {
    name: 'Midnight', vibe: 'Dark, warm glow, zero noise', for: ['dark','creator','tech'],
    bg: '#0C0C10', fg: '#F4F4F5', muted: '#A1A1AA', card: '#1B1B22', cardFg: '#F4F4F5', accent: '#FF4D2E', line: 'rgba(255,255,255,.09)',
    display: 'geist', body: 'geist', button: 'fill', radius: 16, avatar: 'circle', align: 'center', effect: 'glow', entrance: 'rise', dark: true,
  },
  sticker: {
    name: 'Sticker', vibe: 'Bold borders, hard shadows, pure fun', for: ['creator','art','playful','kids'],
    bg: '#FFE27A', fg: '#111014', muted: '#4A4636', card: '#FFFFFF', cardFg: '#111014', accent: '#FF4D2E', line: '#111014',
    display: 'bricolage', body: 'geist', button: 'hard', radius: 18, avatar: 'squircle', align: 'center', effect: 'confetti', entrance: 'pop', dark: false,
  },
  bubblegum: {
    name: 'Bubblegum', vibe: 'Soft pastels and floating bubbles', for: ['kids','family','beauty','playful'],
    bg: 'linear-gradient(180deg,#FFD6EA 0%,#FFBEDC 45%,#D2C0FF 100%)', fg: '#3B0A2A', muted: '#6E2F58', card: 'rgba(255,255,255,.8)', cardFg: '#3B0A2A', accent: '#FF4FA3', line: 'rgba(255,255,255,.95)',
    display: 'fredoka', body: 'fredoka', button: 'fill', radius: 999, avatar: 'blob', align: 'center', effect: 'bubbles', entrance: 'pop', dark: false,
  },
  brutal: {
    name: 'Brutal', vibe: 'Raw grid, loud type, no apologies', for: ['design','agency','bold'],
    bg: '#F2F2F0', fg: '#0A0A0A', muted: '#3D3D3D', card: '#D4F55A', cardFg: '#0A0A0A', accent: '#0A0A0A', line: '#0A0A0A',
    display: 'archivo', body: 'geist', button: 'hard', radius: 0, avatar: 'square', align: 'left', effect: 'grid', entrance: 'slide', dark: false,
  },
  aurora: {
    name: 'Aurora', vibe: 'Northern lights drifting behind glass', for: ['dark','wellness','music','tech'],
    bg: '#060A18', fg: '#F5F7FF', muted: 'rgba(245,247,255,.68)', card: 'rgba(255,255,255,.08)', cardFg: '#F5F7FF', accent: '#7CF7D4', line: 'rgba(255,255,255,.16)',
    display: 'space', body: 'geist', button: 'glass', radius: 20, avatar: 'circle', align: 'center', effect: 'aurora', entrance: 'blur', dark: true,
  },
  cosmos: {
    name: 'Cosmos', vibe: 'Deep space, slow stars, shooting streaks', for: ['dark','science','gaming','music'],
    bg: 'radial-gradient(ellipse at 50% 115%,#211857 0%,#090717 55%,#04030B 100%)', fg: '#EEF0FF', muted: 'rgba(238,240,255,.64)', card: 'rgba(255,255,255,.06)', cardFg: '#EEF0FF', accent: '#B9A6FF', line: 'rgba(255,255,255,.14)',
    display: 'space', body: 'geist', button: 'glass', radius: 16, avatar: 'circle', align: 'center', effect: 'stars', entrance: 'blur', dark: true,
  },
  terminal: {
    name: 'Terminal', vibe: 'Green phosphor and a blinking caret', for: ['developer','tech','retro'],
    bg: '#050805', fg: '#7CFF8A', muted: 'rgba(124,255,138,.62)', card: 'transparent', cardFg: '#7CFF8A', accent: '#7CFF8A', line: 'rgba(124,255,138,.45)',
    display: 'mono', body: 'mono', button: 'outline', radius: 2, avatar: 'square', align: 'left', effect: 'scanlines', entrance: 'type', dark: true,
  },
  synthwave: {
    name: 'Synthwave', vibe: 'Sunset sun, endless neon grid', for: ['music','retro','gaming'],
    bg: 'linear-gradient(180deg,#0D0018 0%,#1E0333 55%,#3A0750 100%)', fg: '#FFE9FF', muted: 'rgba(255,233,255,.72)', card: 'rgba(16,0,28,.6)', cardFg: '#FFE9FF', accent: '#FF5FD2', line: '#FF5FD2',
    display: 'righteous', body: 'outfit', button: 'outline', radius: 6, avatar: 'circle', align: 'center', effect: 'synth', entrance: 'rise', dark: true,
  },
  arcade: {
    name: 'Arcade', vibe: '8-bit sky, pixel clouds, press start', for: ['gaming','retro','kids'],
    bg: '#2F5FD6', fg: '#FFFFFF', muted: 'rgba(255,255,255,.92)', card: '#FFD23F', cardFg: '#1B1B3A', accent: '#FFD23F', line: '#1B1B3A',
    display: 'pixel', body: 'mono', button: 'pixel', radius: 0, avatar: 'square', align: 'center', effect: 'pixels', entrance: 'pop', dark: false,
  },
  neonnoir: {
    name: 'Neon Noir', vibe: 'City rain and a glitching sign', for: ['dark','music','nightlife','gaming'],
    bg: 'linear-gradient(180deg,#0B0716 0%,#150A26 100%)', fg: '#E9F1FF', muted: 'rgba(233,241,255,.62)', card: 'rgba(10,8,20,.65)', cardFg: '#E9F1FF', accent: '#00E5FF', line: 'rgba(0,229,255,.55)',
    display: 'rajdhani', body: 'rajdhani', button: 'outline', radius: 4, avatar: 'hex', align: 'center', effect: 'rain', entrance: 'rise', dark: true,
  },
  editorial: {
    name: 'Editorial', vibe: 'Newsprint grain and serif headlines', for: ['writer','fashion','portfolio','luxury'],
    bg: '#F1EEE8', fg: '#1C1B19', muted: '#625D52', card: 'transparent', cardFg: '#1C1B19', accent: '#B4271B', line: 'rgba(28,27,25,.85)',
    display: 'dmserif', body: 'geist', button: 'underline', radius: 0, avatar: 'arch', align: 'left', effect: 'grain', entrance: 'rise', dark: false,
  },
  botanical: {
    name: 'Botanical', vibe: 'Sage greens and drifting leaves', for: ['nature','wellness','craft','food'],
    bg: 'linear-gradient(180deg,#E9F1E1 0%,#CFE0C3 100%)', fg: '#1F3A2B', muted: '#3F5C49', card: '#1F3A2B', cardFg: '#F1F6EC', accent: '#E07A4F', line: 'rgba(31,58,43,.15)',
    display: 'youngserif', body: 'nunito', button: 'fill', radius: 18, avatar: 'leaf', align: 'center', effect: 'leaves', entrance: 'rise', dark: false,
  },
  ocean: {
    name: 'Ocean', vibe: 'Rolling waves in deep blue', for: ['nature','travel','wellness'],
    bg: 'linear-gradient(180deg,#012440 0%,#01497C 60%,#0B5A88 100%)', fg: '#F2FAFF', muted: 'rgba(242,250,255,.88)', card: 'rgba(255,255,255,.08)', cardFg: '#EAF6FF', accent: '#7FDBFF', line: 'rgba(255,255,255,.2)',
    display: 'outfit', body: 'outfit', button: 'glass', radius: 22, avatar: 'circle', align: 'center', effect: 'waves', entrance: 'rise', dark: true,
  },
  sakura: {
    name: 'Sakura', vibe: 'Blush pink and falling petals', for: ['beauty','fashion','wedding','lifestyle'],
    bg: 'linear-gradient(180deg,#FFF6F8 0%,#FFE0E8 100%)', fg: '#4A2B35', muted: '#75505D', card: '#FFFFFF', cardFg: '#4A2B35', accent: '#E8749A', line: 'rgba(232,116,154,.3)',
    display: 'zenmaru', body: 'zenmaru', button: 'fill', radius: 999, avatar: 'circle', align: 'center', effect: 'petals', entrance: 'blur', dark: false,
  },
  himalaya: {
    name: 'Himalaya', vibe: 'Dawn peaks and prayer flags', for: ['travel','outdoor','nepal'],
    bg: 'linear-gradient(180deg,#0B1A36 0%,#22406F 55%,#3D5A92 100%)', fg: '#FFFFFF', muted: 'rgba(255,255,255,.9)', card: 'rgba(255,255,255,.94)', cardFg: '#0F2550', accent: '#DC143C', line: 'rgba(255,255,255,.5)',
    display: 'mukta', body: 'mukta', button: 'fill', radius: 14, avatar: 'circle', align: 'center', effect: 'mountains', entrance: 'rise', dark: true,
  },

  // ---- Added in P2: a theme for every kind of page ----
  ledger: {
    name: 'Ledger', vibe: 'Quiet and exact, for advisors and agents', for: ['professional', 'consultant', 'legal', 'realestate'],
    bg: '#F3F5F8', fg: '#0F1B2D', muted: '#455572', card: '#0F1B2D', cardFg: '#FFFFFF', accent: '#1F5FBF', line: 'rgba(15,27,45,.14)',
    display: 'geist', body: 'geist', button: 'fill', radius: 8, avatar: 'circle', align: 'center', effect: 'ledger', entrance: 'rise', dark: false,
  },
  meridian: {
    name: 'Meridian', vibe: 'One brand colour, drawn with arcs', for: ['corporate', 'brand', 'business', 'team'],
    bg: '#FFFFFF', fg: '#0B1F44', muted: '#44546F', card: '#1553D6', cardFg: '#FFFFFF', accent: '#1553D6', line: 'rgba(11,31,68,.14)',
    display: 'outfit', body: 'outfit', button: 'fill', radius: 12, avatar: 'circle', align: 'left', effect: 'meridian', entrance: 'slide', dark: false,
  },
  ringlight: {
    name: 'Ring Light', vibe: 'Warm glow for creators on camera', for: ['creator', 'influencer', 'social', 'lifestyle'],
    bg: 'linear-gradient(170deg,#FFE3D6 0%,#FFC9B0 55%,#FFB195 100%)', fg: '#2B0F08', muted: '#5E2E20', card: '#2B0F08', cardFg: '#FFF4EE', accent: '#E8472B', line: 'rgba(43,15,8,.16)',
    display: 'bricolage', body: 'geist', button: 'fill', radius: 22, avatar: 'circle', align: 'center', effect: 'ring', entrance: 'pop', dark: false,
  },
  vinyl: {
    name: 'Vinyl', vibe: 'A record spinning behind your releases', for: ['music', 'artist', 'podcast', 'dj'],
    bg: '#16130F', fg: '#F6EFE6', muted: 'rgba(246,239,230,.78)', card: '#F2E9DC', cardFg: '#1A140E', accent: '#FF5A36', line: 'rgba(246,239,230,.16)',
    display: 'bricolage', body: 'geist', button: 'fill', radius: 14, avatar: 'squircle', align: 'center', effect: 'vinyl', entrance: 'rise', dark: true,
  },
  pixelquest: {
    name: 'Pixel Quest', vibe: 'Night sky, pixel stars and a coin to collect', for: ['gaming', 'streamer', 'esports', 'indie'],
    bg: '#161A44', fg: '#FFFFFF', muted: 'rgba(255,255,255,.9)', card: '#FFD23F', cardFg: '#1B1B3A', accent: '#FFD23F', line: '#7C8CFF',
    display: 'pixel', body: 'mono', button: 'pixel', radius: 0, avatar: 'square', align: 'center', effect: 'quest', entrance: 'pop', dark: true,
  },
  sprint: {
    name: 'Sprint', vibe: 'Speed stripes and a heartbeat line', for: ['fitness', 'coach', 'sports', 'gym'],
    bg: '#10140F', fg: '#F4F8EA', muted: 'rgba(244,248,234,.8)', card: '#C6F432', cardFg: '#10140F', accent: '#C6F432', line: '#C6F432',
    display: 'archivo', body: 'geist', button: 'hard', radius: 4, avatar: 'square', align: 'left', effect: 'sprint', entrance: 'slide', dark: true,
  },
  breathe: {
    name: 'Breathe', vibe: 'Rings that swell and settle', for: ['wellness', 'yoga', 'therapy', 'meditation'],
    bg: 'linear-gradient(180deg,#EDF5F0 0%,#D9E8E2 100%)', fg: '#1B3833', muted: '#3F5B55', card: '#FFFFFF', cardFg: '#1B3833', accent: '#2E7A6D', line: 'rgba(27,56,51,.14)',
    display: 'outfit', body: 'nunito', button: 'fill', radius: 24, avatar: 'circle', align: 'center', effect: 'breathe', entrance: 'blur', dark: false,
  },
  nightmarket: {
    name: 'Night Market', vibe: 'String lights and steam off the grill', for: ['food', 'cafe', 'restaurant', 'bakery'],
    bg: 'linear-gradient(180deg,#2A1218 0%,#3A1A1C 100%)', fg: '#FFF3E0', muted: 'rgba(255,243,224,.82)', card: '#FFF3E0', cardFg: '#2A1410', accent: '#FFB23E', line: '#FFB23E',
    display: 'bricolage', body: 'nunito', button: 'fill', radius: 18, avatar: 'squircle', align: 'center', effect: 'market', entrance: 'rise', dark: true,
  },
  gilded: {
    name: 'Gilded', vibe: 'Emerald dark, gold edges, a slow shimmer', for: ['luxury', 'fashion', 'jewellery', 'boutique'],
    bg: 'linear-gradient(180deg,#0A1A16 0%,#0F2A23 100%)', fg: '#F3EEDD', muted: 'rgba(243,238,221,.8)', card: 'transparent', cardFg: '#F3EEDD', accent: '#D8B45C', line: 'rgba(216,180,92,.7)',
    display: 'dmserif', body: 'geist', button: 'outline', radius: 0, avatar: 'arch', align: 'center', effect: 'gilded', entrance: 'blur', dark: true,
  },
  darkroom: {
    name: 'Darkroom', vibe: 'Film edges, grain and a red safelight', for: ['photography', 'portfolio', 'film', 'visual'],
    bg: '#131313', fg: '#EFEFEF', muted: '#B8B8B8', card: 'transparent', cardFg: '#EFEFEF', accent: '#FF5A4F', line: 'rgba(255,255,255,.28)',
    display: 'space', body: 'geist', button: 'underline', radius: 0, avatar: 'square', align: 'left', effect: 'darkroom', entrance: 'rise', dark: true,
  },
  blueprint: {
    name: 'Blueprint', vibe: 'Drafting grid and dimension marks', for: ['developer', 'tech', 'engineering', 'startup'],
    bg: '#123F8E', fg: '#F2F7FF', muted: 'rgba(242,247,255,.86)', card: 'transparent', cardFg: '#F2F7FF', accent: '#9CC4FF', line: 'rgba(242,247,255,.7)',
    display: 'mono', body: 'geist', button: 'outline', radius: 2, avatar: 'square', align: 'left', effect: 'blueprint', entrance: 'type', dark: true,
  },
  notebook: {
    name: 'Notebook', vibe: 'Ruled paper, a highlighter and doodles', for: ['education', 'teacher', 'tutor', 'student'],
    bg: '#FFFEF4', fg: '#1E2A5A', muted: '#435080', card: '#FFE45C', cardFg: '#1E2A5A', accent: '#D9482B', line: '#1E2A5A',
    display: 'fredoka', body: 'nunito', button: 'hard', radius: 10, avatar: 'squircle', align: 'center', effect: 'notebook', entrance: 'pop', dark: false,
  },
  soiree: {
    name: 'Soiree', vibe: 'Blush paper and gold sparkle', for: ['wedding', 'events', 'planner', 'celebration'],
    bg: 'linear-gradient(180deg,#FFF8F5 0%,#FBE4E8 100%)', fg: '#3A1C2B', muted: '#70465A', card: '#FFFFFF', cardFg: '#3A1C2B', accent: '#B5446E', line: 'rgba(181,68,110,.28)',
    display: 'youngserif', body: 'nunito', button: 'fill', radius: 999, avatar: 'arch', align: 'center', effect: 'soiree', entrance: 'blur', dark: false,
  },
  kindred: {
    name: 'Kindred', vibe: 'Overlapping circles for communities', for: ['nonprofit', 'community', 'charity', 'volunteer'],
    bg: '#0E6657', fg: '#FFFFFF', muted: 'rgba(255,255,255,.92)', card: '#FFFFFF', cardFg: '#0B3A32', accent: '#FFC93C', line: 'rgba(255,255,255,.4)',
    display: 'mukta', body: 'mukta', button: 'fill', radius: 16, avatar: 'circle', align: 'center', effect: 'kindred', entrance: 'rise', dark: true,
  },
  contour: {
    name: 'Contour', vibe: 'Topo lines on forest green', for: ['outdoor', 'travel', 'hiking', 'nature'],
    bg: '#1C382D', fg: '#ECF4E6', muted: 'rgba(236,244,230,.84)', card: '#ECF4E6', cardFg: '#15302A', accent: '#F2A33A', line: 'rgba(236,244,230,.3)',
    display: 'outfit', body: 'outfit', button: 'fill', radius: 12, avatar: 'circle', align: 'center', effect: 'contour', entrance: 'rise', dark: true,
  },
  riso: {
    name: 'Risograph', vibe: 'Two-ink print, slightly off register', for: ['art', 'illustration', 'zine', 'design'],
    bg: '#F5F0E6', fg: '#1D2A6B', muted: '#4A5588', card: '#FF73A6', cardFg: '#1D2A6B', accent: '#FF4F8B', line: '#1D2A6B',
    display: 'bricolage', body: 'geist', button: 'hard', radius: 10, avatar: 'squircle', align: 'center', effect: 'riso', entrance: 'pop', dark: false,
  },
  clarity: {
    name: 'Clarity', vibe: 'Maximum contrast, no motion, nothing in the way', for: ['accessible', 'highcontrast', 'plain'],
    bg: '#FFFFFF', fg: '#000000', muted: '#333333', card: '#FFE600', cardFg: '#000000', accent: '#0033CC', line: '#000000',
    display: 'geist', body: 'geist', button: 'hard', radius: 6, avatar: 'circle', align: 'left', effect: 'clarity', entrance: 'rise', dark: false,
  },
  dhaka: {
    name: 'Dhaka', vibe: 'Woven triangle bands in indigo and red', for: ['textile', 'craft', 'heritage', 'nepal'],
    bg: '#F8F0DE', fg: '#1B1A3F', muted: '#4A4773', card: '#1B1A3F', cardFg: '#FBF3E4', accent: '#C9302A', line: '#1B1A3F',
    display: 'mukta', body: 'mukta', button: 'hard', radius: 4, avatar: 'arch', align: 'center', effect: 'dhaka', entrance: 'slide', dark: false,
  },
};

export const THEME_KEYS = Object.keys(THEMES);
// Every use tag in the library, for gallery filters.
export const THEME_USES = [...new Set(THEME_KEYS.flatMap((k) => THEMES[k].for))].sort();
export const DEFAULT_THEME = 'midnight';

// Old theme keys (pre-redesign) mapped to their closest new theme.
const LEGACY = {
  default: 'midnight', light: 'paper', corporate: 'paper',
  starfield: 'cosmos', galaxy: 'cosmos', cosmic: 'cosmos',
  gamer: 'arcade', minecraft: 'arcade',
  coder: 'terminal', hacker: 'terminal',
  elegant: 'editorial', artdeco: 'editorial', medieval: 'editorial', egyptian: 'editorial', viking: 'editorial',
  funky: 'sticker', cartoon: 'sticker',
  feminine: 'bubblegum', anime: 'bubblegum',
  retro: 'synthwave', desertdune: 'synthwave', sunsetcliff: 'synthwave',
  nature: 'botanical', forest: 'botanical', emeraldlake: 'botanical', adventure: 'botanical', tropical: 'botanical',
  arcticglass: 'ocean',
  neon: 'neonnoir', cyberpunk: 'neonnoir', rainycity: 'neonnoir', volcanicforge: 'neonnoir',
  nepal: 'himalaya',
};

export function normalizeThemeKey(key) {
  if (THEMES[key]) return key;
  return LEGACY[key] || DEFAULT_THEME;
}

// ---- Builder options -------------------------------------------------------

export const BUTTON_STYLES = {
  fill: 'Filled', outline: 'Outline', glass: 'Glass', hard: 'Sticker', underline: 'Underline', pixel: 'Pixel',
};

export const RADII = { sharp: 0, soft: 12, round: 20, pill: 999 };

export const GRADIENTS = {
  sunset: { label: 'Sunset', css: 'linear-gradient(160deg,#FF7A59 0%,#FF4D8D 50%,#7B3FE4 100%)', fg: '#FFFFFF' },
  lagoon: { label: 'Lagoon', css: 'linear-gradient(160deg,#00C9A7 0%,#008DC9 100%)', fg: '#FFFFFF' },
  peach: { label: 'Peach', css: 'linear-gradient(160deg,#FFE3C2 0%,#FFB4A2 100%)', fg: '#3A1E14' },
  mint: { label: 'Mint', css: 'linear-gradient(160deg,#E6FFF4 0%,#A8F0D1 100%)', fg: '#0E3B2E' },
  dusk: { label: 'Dusk', css: 'linear-gradient(160deg,#1E1B4B 0%,#6D28D9 100%)', fg: '#FFFFFF' },
  lemon: { label: 'Lemon', css: 'linear-gradient(160deg,#FFF7AE 0%,#D4F55A 100%)', fg: '#1F2A07' },
  ember: { label: 'Ember', css: 'linear-gradient(160deg,#2B0A06 0%,#B3261E 100%)', fg: '#FFFFFF' },
  sky: { label: 'Sky', css: 'linear-gradient(160deg,#E0F2FF 0%,#9CCBFF 100%)', fg: '#0B2545' },
};

export const BG_MODES = ['theme', 'color', 'gradient', 'image'];

// ---- Resolution ------------------------------------------------------------

const HEX = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i;

function readableOn(hex) {
  let h = hex.slice(1);
  if (h.length === 3) h = h.split('').map((c) => c + c).join('');
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b > 0.4 ? '#111014' : '#FFFFFF';
}

const soft = (color, pct) => `color-mix(in srgb, ${color} ${pct}%, transparent)`;

// Old pages stored bgType/adaptBackground. Only an explicit image survives;
// everything else falls back to the theme background.
export function getBgMode(page) {
  if (page?.bgMode && BG_MODES.includes(page.bgMode)) return page.bgMode;
  if (page?.bgType === 'image' && page?.bgImage && !page?.adaptBackground) return 'image';
  return 'theme';
}

// Returns everything ProfileView needs: the base theme, data-attributes and
// the CSS-variable style object with builder overrides applied.
export function resolveTheme(page) {
  const key = normalizeThemeKey(page?.theme);
  const t = THEMES[key];
  const o = page?.themeOverrides || {};

  let { bg, fg, muted, card, cardFg, accent, line } = t;
  let effect = t.effect;
  let dark = t.dark;

  const bgMode = getBgMode(page);
  if (bgMode === 'color' && HEX.test(page?.bgColor || '')) {
    bg = page.bgColor; fg = readableOn(bg); muted = soft(fg, 68); effect = 'none';
  } else if (bgMode === 'gradient' && GRADIENTS[o.gradient]) {
    bg = GRADIENTS[o.gradient].css; fg = GRADIENTS[o.gradient].fg; muted = soft(fg, 72); effect = 'none';
  } else if (bgMode === 'image' && page?.bgImage) {
    bg = `linear-gradient(rgba(8,8,12,.45),rgba(8,8,12,.7)), url("${encodeURI(page.bgImage)}") center/cover`;
    fg = '#FFFFFF'; muted = 'rgba(255,255,255,.75)'; effect = 'none';
  }
  if (bgMode !== 'theme') dark = fg === '#FFFFFF';

  if (HEX.test(o.accent || '')) {
    accent = o.accent; card = o.accent; cardFg = readableOn(o.accent);
  }

  const button = BUTTON_STYLES[o.button] ? o.button : t.button;
  const radius = o.radius in RADII ? RADII[o.radius] : t.radius;
  const display = FONT_CHOICES[o.font] ? o.font : t.display;
  // Pixel fonts are a headline treatment only; keep body copy readable.
  const body = FONT_CHOICES[o.font] && o.font !== 'pixel' ? o.font : t.body;

  return {
    key,
    theme: t,
    dark,
    attrs: {
      'data-button': button,
      'data-avatar': t.avatar,
      'data-align': t.align,
      'data-effect': effect,
      'data-entrance': t.entrance,
      'data-font': display,
    },
    style: {
      '--p-bg': bg,
      '--p-fg': fg,
      '--p-muted': muted,
      '--p-card': card,
      '--p-card-fg': cardFg,
      '--p-accent': accent,
      '--p-line': line,
      '--p-radius': `${radius}px`,
      '--p-font-display': FONT_CHOICES[display].stack,
      '--p-font-body': FONT_CHOICES[body].stack,
    },
  };
}
