import JsonLd from '@/components/JsonLd';
import HeroForm from '@/components/forms/HeroForm';
import Reveal from '@/components/marketing/Reveal';
import { Button } from '@/components/ui';
import { ChartOnPaper, DrawOn, LinkChain, MusicVideo, QrStall, ShareSend, ThemeSwatches } from '@/components/art';
import { THEME_KEYS } from '@/libs/themes';
import { breadcrumbLd, faqLd } from '@/libs/structuredData';
import { pageMeta } from '@/libs/seo';

const N = THEME_KEYS.length;

export const metadata = pageMeta({
  title: 'A Linktree alternative with animated themes',
  description: `Comparing link in bio tools? Mero Link is free and has ${N} animated themes, live editing, videos that play on the page and a click rate for every link.`,
  path: '/linktree-alternative',
});

const H2 = 'font-display text-[clamp(2rem,4.5vw,3.25rem)] font-extrabold leading-[1.02] tracking-[-0.03em]';

const TODAY = [
  { art: ThemeSwatches, title: `${N} themes and a builder`, body: 'Pick a theme, then change colours, fonts, buttons and backgrounds. Themes can animate, and they stop when a visitor asks their device for less motion.' },
  { art: ChartOnPaper, title: 'A click rate for every link', body: 'Views, taps and click rate per link over the last 30 days, in the free plan.' },
  { art: MusicVideo, title: 'Videos and music on the page', body: 'YouTube, Vimeo, Spotify and TikTok play where visitors are. They load only when someone taps play.' },
  { art: QrStall, title: 'A QR code and share card', body: 'Download a QR code for print and a share card for social posts, made from your page.' },
];

const ASK = [
  ['Can I see my page while I edit it?', 'Yes. The real page sits beside the editor and updates as you type, and changes save on their own.'],
  ['Can videos and music play on the page?', 'Yes, for YouTube, Vimeo, Spotify and TikTok.'],
  ['Do I get numbers for each link?', 'Yes. Views, taps and click rate per link, free.'],
  ['Can I use my own domain?', 'Not yet. Your page lives at merolink.me/yourname. A custom domain is planned for a paid plan.'],
  ['What does it cost?', 'The features on this page are free today. Paid plans are planned later and will be announced before anything changes.'],
  ['Can I take my links with me?', 'Your links are text and URLs, so you can copy them out at any time.'],
];

const MOVE = [
  ['Claim your name', 'Sign in with Google and pick merolink.me/yourname.'],
  ['Copy your links over', 'Paste each link into the editor. Drag to put them in order.'],
  ['Pick a theme', 'Try a few. Your links stay where they are.'],
  ['Swap the bio link', 'Change the link in your Instagram, TikTok and YouTube bios when you are happy.'],
];

const FAQ = [
  { q: 'Is Mero Link free?', a: `Yes. Unlimited links, all ${N} themes, videos and analytics are free.` },
  { q: 'Can I move my links from Linktree?', a: 'Yes. Paste each link into the Mero Link editor. Most pages take a few minutes to rebuild.' },
  { q: 'Will my old link keep working?', a: 'Your old page is a separate page. Change the link in your social bios once your Mero Link page is ready.' },
  { q: 'What does Linktree offer for free?', a: "That changes over time, so check Linktree's own pricing page before you decide. We would rather you compare with current facts." },
];

export default function LinktreeAlternative() {
  return (
    <>
      <JsonLd data={[breadcrumbLd('Linktree alternative', '/linktree-alternative'), faqLd(FAQ)]} />

      <section className="shell grid items-center gap-10 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h1 className="font-display text-[clamp(2.6rem,6vw,4.75rem)] font-extrabold leading-[0.96] tracking-[-0.04em]">
            A link in bio page that looks like you
          </h1>
          <p className="mt-5 max-w-lg text-lg text-muted">
            Linktree and Mero Link do the same basic job: one link for your bio. Mero Link puts more of your personality on the page, and it is free.
          </p>
          <HeroForm className="mt-8" />
        </div>
        <DrawOn className="mx-auto w-full max-w-md"><LinkChain /></DrawOn>
      </section>

      <section className="shell py-16" aria-labelledby="today-h">
        <Reveal><h2 id="today-h" className={`${H2} max-w-2xl`}>What you get today</h2></Reveal>
        <ul className="mt-10 divide-y-2 divide-ink border-y-2 border-ink">
          {TODAY.map(({ art: Art, title, body }) => (
            <li key={title} className="grid items-center gap-5 py-7 sm:grid-cols-[10rem_1fr] sm:gap-10">
              <DrawOn className="w-32 sm:w-40"><Art /></DrawOn>
              <div>
                <h3 className="font-display text-2xl font-extrabold tracking-tight">{title}</h3>
                <p className="mt-2 max-w-xl text-muted">{body}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-tint-lime py-20" aria-labelledby="ask-h">
        <div className="shell">
          <Reveal>
            <h2 id="ask-h" className={`${H2} max-w-3xl`}>Questions to ask any link in bio tool</h2>
            <p className="mt-4 max-w-xl text-lg text-muted">Here are our answers. Ask the same of the others, using their current plans.</p>
          </Reveal>
          <dl className="mt-10 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {ASK.map(([q, a]) => (
              <div key={q}>
                <dt className="font-display text-lg font-bold">{q}</dt>
                <dd className="mt-1.5 max-w-md text-muted">{a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell py-20" aria-labelledby="move-h">
        <h2 id="move-h" className={`${H2} max-w-2xl`}>Switching takes about five minutes</h2>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {MOVE.map(([title, body], i) => (
            <li key={title} className="border-t-2 border-ink pt-4">
              <span className="font-mono text-sm text-muted">{i + 1}</span>
              <h3 className="mt-1 font-display text-xl font-bold">{title}</h3>
              <p className="mt-1.5 text-muted">{body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="shell grid gap-10 pb-20 lg:grid-cols-[1fr_1.6fr]" aria-labelledby="lfaq">
        <h2 id="lfaq" className={H2}>Good to know</h2>
        <dl className="grid gap-8">
          {FAQ.map(({ q, a }) => (
            <div key={q}>
              <dt className="font-display text-lg font-bold">{q}</dt>
              <dd className="mt-2 max-w-prose text-muted">{a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="shell pb-20">
        <Reveal className="print grid items-center gap-6 overflow-hidden rounded-panel border-2 border-ink bg-sky p-6 text-on-sticker shadow-sticker [--ink:17_16_20] sm:p-10 md:grid-cols-[1.3fr_1fr]">
          <div>
            <h2 className={H2}>See your page first</h2>
            <p className="mt-3 max-w-md text-lg">Type your name on the home page and watch your page appear before you sign in.</p>
            <Button href="/" variant="ink" size="lg" className="mt-6">Try your name</Button>
          </div>
          <DrawOn className="mx-auto w-full max-w-[14rem]"><ShareSend /></DrawOn>
        </Reveal>
      </section>
    </>
  );
}
