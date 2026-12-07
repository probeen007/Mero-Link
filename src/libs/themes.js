// Profile themes are plain data. ProfileView + profile.css turn them into a page:
// colours/fonts/radius become --p-* CSS variables, `button`, `avatar`, `align`,
// `effect` and `entrance` become data-attributes that profile.css styles.
import { FONT_CHOICES } from '@/libs/fontChoices';

import { THEMES } from '@/libs/themeData';

export { THEMES };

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
