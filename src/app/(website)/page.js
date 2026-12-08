import Link from 'next/link';
import HeroForm from '@/components/forms/HeroForm';
import HeroPreview from '@/components/marketing/HeroPreview';
import Identity from '@/components/marketing/Identity';
import Features from '@/components/marketing/Features';
import ThemeWall from '@/components/marketing/ThemeWall';
import Reveal from '@/components/marketing/Reveal';
import HowItWorks from '@/components/marketing/HowItWorks';
import JsonLd from '@/components/JsonLd';
import { THEME_KEYS } from '@/libs/themes';
import { HOME_FAQ } from '@/libs/faq';
import { faqLd, softwareLd } from '@/libs/structuredData';
import { pageMeta } from '@/libs/seo';
import { SITE_HOST } from '@/libs/site';

export const metadata = pageMeta({
  title: 'Mero Link: Free link in bio with animated themes',
  description: `One link that represents you: your socials, shop, music and contact details on a page that looks like you. ${THEME_KEYS.length} themes, live editor, QR codes and analytics. Free.`,
  path: '/',
  absolute: true,
});

const H2 = 'font-display text-[clamp(1.875rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-balance';
const LEAD = 'mt-4 max-w-xl text-lg text-muted';

export default function Home() {
  return (
    <>
      <JsonLd data={[softwareLd, faqLd(HOME_FAQ)]} />

      <HeroPreview>
        <h1 className="animate-fade-up font-display text-[clamp(2.5rem,5.6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance">
          The one link that is you
        </h1>
        <p className="mt-5 max-w-md text-lg text-muted">
          Mero Link is your link. One address for your socials, shop, music, work and contact details. Free.
        </p>
      </HeroPreview>

      <section className="shell grid gap-12 py-20 lg:grid-cols-[5fr_7fr] lg:gap-16 lg:py-28" aria-labelledby="id-h">
        <Reveal>
          <h2 id="id-h" className={H2}>Everything you are online, connected</h2>
          <p className={LEAD}>People find you in five different apps. Give them one page that has all of it.</p>
          <p className="mt-8 inline-flex h-12 items-center rounded-full border border-line bg-surface px-5 font-mono text-sm shadow-lift">
            <span className="text-muted">{SITE_HOST}/</span><span className="font-semibold">yourname</span>
          </p>
        </Reveal>
        <Reveal><Identity /></Reveal>
      </section>

      <section className="border-y border-line bg-surface-2 py-20 lg:py-24" aria-labelledby="tour-h">
        <div className="shell">
          <Reveal>
            <h2 id="tour-h" className={`${H2} max-w-2xl`}>How it works</h2>
            <p className={LEAD}>Four steps from sign in to a shared page.</p>
          </Reveal>
          <div className="mt-10"><HowItWorks /></div>
        </div>
      </section>

      <section className="shell py-20 lg:py-28" aria-labelledby="themes-h">
        <Reveal className="mb-10">
          <h2 id="themes-h" className={`${H2} max-w-3xl`}>A look for every kind of page</h2>
          <p className={LEAD}>{THEME_KEYS.length} themes. Pick one, then change any colour, font or button.</p>
        </Reveal>
        <ThemeWall />
      </section>

      <section className="shell pb-20 lg:pb-28" aria-labelledby="feat-h">
        <Reveal><h2 id="feat-h" className={`${H2} max-w-2xl`}>Built in, not bolted on</h2></Reveal>
        <div className="mt-10"><Features /></div>
      </section>

      <section className="shell grid gap-10 border-t border-line py-20 lg:grid-cols-[1fr_1.6fr] lg:py-28" aria-labelledby="faq-h">
        <div>
          <h2 id="faq-h" className={H2}>Questions</h2>
          <p className="mt-4 text-muted">Something else? <Link href="/contact" className="font-semibold text-accent-text underline">Write to us</Link>.</p>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {HOME_FAQ.map(({ q, a }) => (
            <details key={q} className="group py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 max-w-[60ch] text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="shell pb-20">
        <Reveal className="rounded-panel border border-line bg-surface-2 p-8 sm:p-12">
          <h2 className={H2}>Claim your link</h2>
          <p className={LEAD}>Pick your name now. Change the rest whenever you like.</p>
          <HeroForm className="mt-8" />
        </Reveal>
      </section>
    </>
  );
}
