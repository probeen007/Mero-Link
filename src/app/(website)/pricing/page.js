import { PiCheckBold } from 'react-icons/pi';
import { SITE_HOST } from '@/libs/site';
import JsonLd from '@/components/JsonLd';
import { Button } from '@/components/ui';
import { PriceTag, InRegister, Print } from '@/components/art';
import { breadcrumbLd, faqLd } from '@/libs/structuredData';
import { THEME_KEYS } from '@/libs/themes';
import { pageMeta } from '@/libs/seo';

const N = THEME_KEYS.length;

export const metadata = pageMeta({
  title: 'Pricing: free link in bio',
  description: `Mero Link is free: unlimited links, ${N} animated themes, a theme builder, videos, QR codes and 30-day analytics. No paid plans.`,
  path: '/pricing',
});

const FREE = [
  `Your own ${SITE_HOST}/name`,
  'Unlimited links, section headers and featured links',
  `All ${N} animated themes`,
  'Theme builder: colors, fonts, buttons, backgrounds',
  'YouTube, Vimeo, Spotify and TikTok embeds',
  '30-day analytics with per-link click rates',
  'QR code and share card',
];

const FAQ = [
  { q: 'Is the free plan really free?', a: 'Yes. No trial, no card. The free plan includes every feature listed and has no link limit.' },
  { q: 'Are there paid plans?', a: 'Not right now. Everything on this page is what you get, for free.' },
  { q: 'If paid extras ever arrive, will my free page change?', a: 'No. Anything listed here stays free, and your page keeps working exactly as it does today.' },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[breadcrumbLd('Pricing', '/pricing'), faqLd(FAQ)]} />

      {/* Poster hero: the price tag is the explanation */}
      <section className="shell grid items-center gap-8 pb-12 pt-12 sm:pt-16 md:grid-cols-[1fr_1fr]">
        <div>
          <h1 className="font-display text-[clamp(2.75rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">Free. No catch.</h1>
          <p className="mt-6 max-w-md text-lg text-muted">
            Everything you need for a page that is all you costs nothing. No paid plans, no trial, no card.
          </p>
        </div>
        <InRegister className="mx-auto w-full max-w-[420px] md:ml-auto">
          <PriceTag title="A tag marked free, tied to a shopping bag" className="w-full" />
        </InRegister>
      </section>

      {/* One plan: free */}
      <section className="shell" aria-label="What you get">
        <div className="mx-auto max-w-3xl">
          <Print className="relative border-2 border-ink bg-surface p-7 shadow-sticker sm:p-10 rounded-panel">
            <div className="flex flex-wrap items-baseline gap-x-4">
              <h2 className="font-display text-3xl font-extrabold">Free</h2>
              <p><span className="font-display text-5xl font-extrabold">$0</span> <span className="text-muted">forever</span></p>
            </div>
            <ul className="mt-7 grid gap-3 sm:grid-cols-1">
              {FREE.map((f) => (
                <li key={f} className="flex gap-3">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-lime text-on-sticker"><PiCheckBold className="h-3 w-3" aria-hidden /></span>
                  {f}
                </li>
              ))}
            </ul>
            <Button href="/login" size="lg" className="mt-9 w-full sm:w-auto">Claim your link</Button>
          </Print>

        </div>
      </section>

      <section className="shell mt-20 grid gap-8 lg:grid-cols-[1fr_1.6fr]" aria-labelledby="pfaq">
        <h2 id="pfaq" className="font-display text-4xl font-extrabold tracking-tight">Pricing questions</h2>
        <div className="grid divide-y divide-line border-y border-line">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group py-4">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
                {q}
                <span className="text-2xl leading-none transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-2 max-w-xl text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
