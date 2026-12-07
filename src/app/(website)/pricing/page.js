import { PiCheckBold } from 'react-icons/pi';
import JsonLd from '@/components/JsonLd';
import { Button } from '@/components/ui';
import { PriceTag, InRegister, Print } from '@/components/art';
import { breadcrumbLd, faqLd } from '@/libs/structuredData';
import { CONTACT_EMAIL } from '@/libs/site';
import { THEME_KEYS } from '@/libs/themes';
import { pageMeta } from '@/libs/seo';

const N = THEME_KEYS.length;

export const metadata = pageMeta({
  title: 'Pricing: free link in bio',
  description: `Mero Link is free: unlimited links, ${N} animated themes, a theme builder, videos, QR codes and 30-day analytics. Pro with custom domains is coming.`,
  path: '/pricing',
});

const FREE = [
  'Your own merolink.me/name',
  'Unlimited links, section headers and featured links',
  `All ${N} animated themes`,
  'Theme builder: colors, fonts, buttons, backgrounds',
  'YouTube, Vimeo, Spotify and TikTok embeds',
  '30-day analytics with per-link click rates',
  'QR code and share card',
];

const PRO = ['Everything in Free', 'Use your own domain', 'Remove the Mero Link badge', 'Priority support'];

const FAQ = [
  { q: 'Is the free plan really free?', a: 'Yes. No trial, no card. The free plan includes every feature listed and has no link limit.' },
  { q: 'When is Pro coming?', a: 'We are building it now. Pages on the free plan will keep working exactly as they do today.' },
  { q: 'Will I lose anything if I stay on Free?', a: 'No. Pro only adds a custom domain, badge removal and priority support.' },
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
            Everything you need for a page that is all you costs nothing. A Pro plan will add a few extras for brands.
          </p>
        </div>
        <InRegister className="mx-auto w-full max-w-[420px] md:ml-auto">
          <PriceTag title="A tag marked free, tied to a shopping bag" className="w-full" />
        </InRegister>
      </section>

      {/* Ticket: one stub per plan, perforated edge */}
      <section className="shell" aria-label="Plans">
        <div className="grid md:grid-cols-[1.6fr_1fr]">
          <Print className="relative border-2 border-ink bg-surface p-7 shadow-sticker sm:p-10 md:rounded-l-panel md:border-r-0">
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

          <div className="flex flex-col border-2 border-dashed border-ink bg-bg p-7 sm:p-10 md:rounded-r-panel md:border-l-2">
            <h2 className="font-display text-3xl font-extrabold">Pro</h2>
            <p className="mt-2 inline-flex w-fit rounded-full bg-butter px-3 py-1 text-xs font-bold text-on-sticker">Coming soon</p>
            <ul className="mt-6 grid gap-3 text-muted">
              {PRO.map((f) => (
                <li key={f} className="flex gap-3"><PiCheckBold className="mt-1 shrink-0 text-accent-text" aria-hidden /> {f}</li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              <a
                href={`mailto:${CONTACT_EMAIL}?subject=Mero%20Link%20Pro%20waitlist`}
                className="inline-flex h-12 w-full items-center justify-center rounded-full border-2 border-ink font-semibold transition-colors hover:bg-ink hover:text-bg"
              >
                Join the waitlist
              </a>
            </div>
          </div>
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
