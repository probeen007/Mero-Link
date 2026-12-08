import Link from 'next/link';
import HeroForm from '@/components/forms/HeroForm';
import Strip from '@/components/marketing/Strip';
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

      <section className="shell pb-14 pt-12 sm:pt-16 lg:pb-16 lg:pt-20">
        <h1 className="sr-only">Mero Link: the one link that is you</h1>
        <HeroForm size="xl">
          <p className="mt-6 max-w-lg text-lg text-muted">One link to your socials, shop, music and contact details.</p>
        </HeroForm>
      </section>

      <Strip />

      <section className="shell py-24 lg:py-32" aria-labelledby="holds-h">
        <AddressHolds heading={<h2 id="holds-h" className={`${H2} max-w-xs lg:sticky lg:top-28`}>What one address holds</h2>} />
      </section>

      <section className="shell pb-24 lg:pb-32" aria-labelledby="themes-h">
        <h2 id="themes-h" className={`${H2} max-w-3xl`}>A look for every kind of page</h2>
        <p className="mb-10 mt-4 max-w-xl text-lg text-muted">{THEME_KEYS.length} themes. Pick one, then change any colour, font or button.</p>
        <ThemeWall />
      </section>

      <section className="border-y border-line py-24 lg:py-32" aria-label="Free">
        <div className="shell">
          <p className="font-display text-[clamp(2.5rem,9vw,7.5rem)] font-semibold leading-[0.98] tracking-[-0.045em] text-balance">
            Free. No plans, no trial, no card.
          </p>
          <p className="mt-6 max-w-md text-lg text-muted">Every theme, the editor, videos, QR codes and analytics are included.</p>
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
