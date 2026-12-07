export const SITE_URL = 'https://merolink.me';
export const SITE_NAME = 'Mero Link';
export const SITE_DESCRIPTION =
  'Mero Link is a free link in bio page with 16 animated themes, a live editor, videos, QR codes and click analytics. Claim merolink.me/yourname in a minute.';
export const CONTACT_EMAIL = 'pro.victus07@gmail.com';
export const VERIFY_EMAIL = 'prootech123@gmail.com';

// Click counts are keyed by the URL as the browser normalises it.
export const normalizeUrl = (u) => { try { return new URL(u).href; } catch { return u; } };
