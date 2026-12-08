// The public address. Set NEXT_PUBLIC_SITE_URL once a custom domain points at Vercel (D-06).
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://mero-link.vercel.app').replace(/\/+$/, '');
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, '');
export const SITE_NAME = 'Mero Link';
export const SITE_DESCRIPTION =
  'Mero Link is a free link in bio page with 34 themes, a live editor, videos, QR codes and click analytics. Claim your name in a minute.';
export const CONTACT_EMAIL = 'pro.victus07@gmail.com';
export const VERIFY_EMAIL = 'prootech123@gmail.com';
