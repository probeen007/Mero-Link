import Link from 'next/link';
import { PiArrowRightBold } from 'react-icons/pi';
import HeroForm from '@/components/forms/HeroForm';
import HeroPreview from '@/components/marketing/HeroPreview';
import Identity from '@/components/marketing/Identity';
import ThemeWall from '@/components/marketing/ThemeWall';
import Reveal from '@/components/marketing/Reveal';
import Tutorial from '@/components/tutorial/Tutorial';
import JsonLd from '@/components/JsonLd';
import { Button } from '@/components/ui';
import { Character, ChartOnPaper, DrawOn, Envelope, HeroScene, InRegister, MusicVideo, Pattern, PhoneInHand, QrStall, ShareSend, ThemeSwatches } from '@/components/art';
import { THEME_KEYS } from '@/libs/themes';
import { HOME_FAQ } from '@/libs/faq';
import { faqLd, softwareLd } from '@/libs/structuredData';
import { pageMeta } from '@/libs/seo';

export const metadata = pageMeta({
  title: 'Mero Link: Free link in bio with animated themes',
  description: `One link for your socials, shop, music and work, on a page that looks like you. ${THEME_KEYS.length} themes, live editor, QR codes and analytics. Free.`,
  path: '/',
  absolute: true,
});

const H2 = 'font-display text-[clamp(2rem,4.5vw,3.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em]';

export default function Home() {
  return (
    <>
      <JsonLd data={[softwareLd, faqLd(HOME_FAQ)]} />

      <HeroPreview scene={<HeroScene cast={['illustrator', 'producer']} />}>
        <h1 className="animate-fade-up font-display text-[clamp(2.75rem,6.4vw,5rem)] font-extrabold leading-[0.96] tracking-[-0.04em]">
          One link that is{' '}
          <span className="whitespace-nowrap underline decoration-accent decoration-[0.1em] underline-offset-[0.14em]">all of you</span>
        </h1>
        <p className="mt-5 max-w-md text-lg text-muted">
          Mero Link means my link. Your socials, shop, music and work, behind one address with your name on it.
        </p>
      </HeroPreview>

      {/* Identity hub */}
      <section className="shell pb-20 pt-12 lg:pb-28 lg:pt-16" aria-labelledby="id-h">
        <Reveal>
          <h2 id="id-h" className={`${H2} max-w-2xl`}>Everything you are online, in one place</h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            People find you in five different apps. Give them one page that has all of it, so nobody has to hunt for your shop or your next show.
          </p>
        </Reveal>
        <div className="mt-12"><Identity /></div>
      </section>

      {/* Tour */}
      <section className="bg-tint-sky py-20 lg:py-24" aria-labelledby="tour-h">
        <div className="shell">
          <Reveal>
            <h2 id="tour-h" className={`${H2} max-w-2xl`}>A page in four steps</h2>
            <p className="mt-4 max-w-xl text-lg text-muted">Watch one get built, or click a step to jump to it.</p>
          </Reveal>
          <div className="mt-10"><Tutorial /></div>
        </div>
      </section>

      {/* Themes by kind of page */}
      <section className="shell py-20 lg:py-28" aria-labelledby="themes-h">
        <Reveal className="mb-10">
          <h2 id="themes-h" className={`${H2} max-w-3xl`}>A look for every kind of page</h2>
          <p className="mt-4 max-w-xl text-lg text-muted">
            {THEME_KEYS.length} themes, from a lawyer&apos;s desk to a night market stall. Pick one, then change any colour, font or button.
          </p>
        </Reveal>
        <ThemeWall />
      </section>

      {/* What is built in */}
      <section className="shell pb-20 lg:pb-28" aria-labelledby="feat-h">
        <Reveal><h2 id="feat-h" className={`${H2} max-w-2xl`}>Built in, not bolted on</h2></Reveal>
        <div className="mt-10 grid gap-4 md:grid-cols-6">
          <Reveal className="print relative grid overflow-hidden rounded-panel border-2 border-ink bg-lime p-6 text-on-sticker [--ink:17_16_20] sm:grid-cols-[1fr_12rem] sm:items-center sm:p-8 md:col-span-4">
            <div>
              <h3 className="font-display text-2xl font-extrabold tracking-tight">Edit with your page beside you</h3>
              <p className="mt-2 max-w-sm">The editor shows your real page and changes it as you type. Everything saves on its own.</p>
            </div>
            <DrawOn className="mx-auto mt-6 w-44 sm:mt-0"><InRegister><ThemeSwatches /></InRegister></DrawOn>
          </Reveal>
          <Reveal delay={0.05} className="relative overflow-hidden rounded-panel border-2 border-ink bg-sky p-6 text-on-sticker [--ink:17_16_20] sm:p-8 md:col-span-2">
            <DrawOn className="mb-5 w-32"><MusicVideo /></DrawOn>
            <h3 className="font-display text-2xl font-extrabold tracking-tight">Videos and music play on your page</h3>
            <p className="mt-2">YouTube, Vimeo, Spotify and TikTok load when someone taps play.</p>
          </Reveal>
          <Reveal delay={0.05} className="rounded-panel border-2 border-ink bg-surface p-6 sm:p-8 md:col-span-2">
            <DrawOn className="mb-5 w-36"><ChartOnPaper /></DrawOn>
            <h3 className="font-display text-2xl font-extrabold tracking-tight">See what people tap</h3>
            <p className="mt-2 text-muted">Views, taps and click rate for every link, over the last 30 days.</p>
          </Reveal>
          <Reveal delay={0.1} className="relative grid overflow-hidden rounded-panel border-2 border-ink bg-butter p-6 text-on-sticker [--ink:17_16_20] sm:grid-cols-[1fr_12rem] sm:items-center sm:p-8 md:col-span-4">
            <Pattern kind="halftone" className="pointer-events-none absolute inset-0 text-ink opacity-10" />
            <div className="relative">
              <h3 className="font-display text-2xl font-extrabold tracking-tight">A QR code and a share card for every page</h3>
              <p className="mt-2 max-w-sm">Put it on a flyer, a menu, a business card or a stall. Scan, and your whole page opens.</p>
            </div>
            <DrawOn className="relative mx-auto mt-6 w-44 sm:mt-0"><QrStall /></DrawOn>
          </Reveal>
        </div>
      </section>

      {/* Mero */}
      <section className="relative overflow-hidden border-y-2 border-ink bg-on-sticker text-white" aria-labelledby="mero-h">
        <div className="shell grid gap-8 py-20 md:grid-cols-[1.2fr_1fr] md:py-28">
          <Reveal>
            <h2 id="mero-h" className={H2}>Mero means &ldquo;my&rdquo;</h2>
            <p className="mt-5 max-w-lg text-lg opacity-80">
              It is the Nepali word for my. This page is your name, your things and your look, and it stays yours. We build it in Kathmandu for people everywhere.
            </p>
            <Link href="/about" className="mt-6 inline-flex h-11 items-center gap-2 font-semibold underline decoration-accent decoration-2 underline-offset-4">
              Read our story <PiArrowRightBold aria-hidden />
            </Link>
          </Reveal>
          <div className="relative hidden items-end justify-end gap-2 md:flex">
            {['photographer', 'coach', 'developer'].map((w) => <div key={w} className="w-32 shrink-0 translate-y-3"><Character who={w} /></div>)}
          </div>
        </div>
        <div aria-hidden className="h-7 text-white"><Pattern kind="dhaka" className="opacity-90" /></div>
      </section>

      {/* FAQ */}
      <section className="shell grid gap-10 py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28" aria-labelledby="faq-h">
        <div>
          <h2 id="faq-h" className={H2}>Questions</h2>
          <DrawOn className="mt-8 hidden w-40 lg:block"><Envelope /></DrawOn>
          <p className="mt-4 text-muted">Something else? <Link href="/contact" className="font-semibold text-accent-text underline">Write to us</Link>.</p>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {HOME_FAQ.map(({ q, a }) => (
            <details key={q} className="group py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 max-w-[60ch] text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Final CTA */}
      <section className="shell pb-20">
        <Reveal className="print grid items-center gap-8 overflow-hidden rounded-panel border-2 border-ink bg-butter p-6 text-on-sticker shadow-sticker [--ink:17_16_20] sm:p-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className={H2}>Your link is waiting</h2>
            <p className="mt-3 max-w-md text-lg">Grab your name now. Make it pretty later.</p>
            <HeroForm dark className="mt-7" />
          </div>
          <DrawOn className="mx-auto w-full max-w-[16rem]"><ShareSend /></DrawOn>
        </Reveal>
      </section>
    </>
  );
}
