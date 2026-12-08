import Link from 'next/link';
import HeroForm from '@/components/forms/HeroForm';
import HeroStack from '@/components/marketing/HeroStack';
import Strip from '@/components/marketing/Strip';
import Words from '@/components/marketing/Words';
import LiveEditor from '@/components/marketing/LiveEditor';
import AddressHolds from '@/components/marketing/AddressHolds';
import ThemeWall from '@/components/marketing/ThemeWall';
import JsonLd from '@/components/JsonLd';
import { THEME_KEYS } from '@/libs/themes';
import { HOME_FAQ } from '@/libs/faq';
import { faqLd, softwareLd } from '@/libs/structuredData';
import { pageMeta } from '@/libs/seo';

export const metadata = pageMeta({
  title: 'Mero Link: Free link in bio with animated themes',
  description: `One link that represents you: your socials, shop, music and contact details on a page that looks like you. ${THEME_KEYS.length} themes, live editor, QR codes and analytics. Free.`,
  path: '/',
  absolute: true,
});

const H2 = 'font-display text-[clamp(1.875rem,4vw,3rem)] font-semibold leading-[1.08] tracking-[-0.03em] text-balance';

export default function Home() {
  return (
    <>
      <JsonLd data={[softwareLd, faqLd(HOME_FAQ)]} />

      <section className="shell grid items-center gap-10 pb-14 pt-10 sm:pt-14 lg:grid-cols-[11fr_9fr] lg:gap-8 lg:pb-16 lg:pt-16">
        <div>
          <h1 className="animate-fade-up font-display text-[clamp(2.5rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-balance">
            One link that is you
          </h1>
          <p className="mt-5 max-w-md animate-fade-up text-lg text-muted [animation-delay:.1s]">
            Your socials, shop, music, work and contact details behind one address with your name.
          </p>
          <HeroForm className="mt-8 animate-fade-up [animation-delay:.2s]" />
        </div>
        <HeroStack />
      </section>

      <div className="animate-fade-up [animation-delay:.7s]"><Strip /></div>

      <section className="shell pt-24 lg:pt-32" aria-labelledby="live-h">
        <h2 id="live-h" className={`${H2} mb-12`}>Change anything</h2>
        <LiveEditor />
      </section>

      <section className="shell pt-24 lg:pt-32" aria-labelledby="holds-h">
        <AddressHolds heading={(
          <div className="lg:sticky lg:top-28">
            <h2 id="holds-h" className={`${H2} max-w-xs`}>What one address holds</h2>
            <p className="mt-4 max-w-xs text-muted">Videos and music from YouTube, Vimeo, Spotify and TikTok play on the page too.</p>
          </div>
        )} />
      </section>

      <section className="shell pt-24 lg:pt-32" aria-labelledby="themes-h">
        <h2 id="themes-h" className={`${H2} max-w-3xl`}>A look for every kind of page</h2>
        <p className="mb-10 mt-4 max-w-xl text-lg text-muted">{THEME_KEYS.length} themes. Pick one, then change any colour, font or button.</p>
        <ThemeWall />
      </section>

      <section className="mt-24 border-y border-line py-24 text-center lg:mt-32 lg:py-32" aria-label="Free">
        <div className="shell">
          <p className="mx-auto max-w-5xl font-display text-[clamp(2.5rem,8vw,6.5rem)] font-semibold leading-[1] tracking-[-0.045em] text-balance">
            <Words text="Free. No plans, no trial, no card." />
          </p>
          <p className="mx-auto mt-8 max-w-md text-lg text-muted">Every theme, the editor, videos, QR codes and analytics are included.</p>
        </div>
      </section>

      <section className="shell grid gap-10 py-24 lg:grid-cols-[1fr_1.6fr] lg:py-32" aria-labelledby="faq-h">
        <div>
          <h2 id="faq-h" className={H2}>Questions</h2>
          <p className="mt-4 text-muted">Something else? <Link href="/contact" className="font-semibold text-accent-text underline">Write to us</Link>.</p>
        </div>
        <div className="divide-y divide-line border-y border-line">
          {HOME_FAQ.map(({ q, a }) => (
            <details key={q} className="group py-5">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {q}
                <span className="shrink-0 text-xl text-muted transition-transform group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 max-w-[60ch] text-muted">{a}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="shell border-t border-line pb-24 pt-16" aria-labelledby="end-h">
        <h2 id="end-h" className="mb-8 font-display text-2xl font-semibold tracking-tight">Pick your name</h2>
        <HeroForm />
      </section>
    </>
  );
}
