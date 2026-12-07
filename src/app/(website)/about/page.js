import JsonLd from '@/components/JsonLd';
import { Button } from '@/components/ui';
import Reveal from '@/components/marketing/Reveal';
import { Character, LinkChain, LinkGarland, Misreg, DrawOn, InRegister } from '@/components/art';
import { breadcrumbLd } from '@/libs/structuredData';
import { pageMeta } from '@/libs/seo';

export const metadata = pageMeta({
  title: 'About',
  description: 'Mero means "my" in Nepali. Mero Link is one link that stands for you and connects all your socials, work and projects. Built in Kathmandu for people everywhere.',
  path: '/about',
});

const BELIEFS = [
  { title: 'Your page should look like you.', body: 'Not like everyone else on the same template. That is why every theme moves and every part of it can be restyled.' },
  { title: 'The basics should be free.', body: 'Unlimited links, analytics and videos are not premium features. They are the point.' },
  { title: 'Fast beats fancy.', body: 'Pages are rendered on the server and load quickly on mobile data, because most visitors are on a phone.' },
];

const CAST = ['illustrator', 'coach', 'developer', 'photographer'];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd('About', '/about')} />

      {/* 1. Big word */}
      <section className="shell pb-4 pt-12 sm:pt-16">
        <p className="text-[clamp(5.5rem,22vw,15rem)] font-bold leading-[0.9]" style={{ fontFamily: 'var(--font-mukta)' }} aria-hidden>
          <Misreg>मेरो</Misreg>
        </p>
        <h1 className="mt-2 max-w-3xl font-display text-[clamp(2.25rem,5.5vw,4rem)] font-extrabold leading-[1] tracking-[-0.035em]">
          Mero means &quot;my&quot;. This is my link.
        </h1>
      </section>

      {/* 2. The idea, with the chain drawing */}
      <section className="shell grid items-center gap-10 py-12 md:grid-cols-[1.1fr_1fr]">
        <div className="grid max-w-xl gap-5 text-lg text-muted">
          <p>
            You are more than one profile. You have socials, videos, a shop, a portfolio, a newsletter, a way to reach you. Mero Link is the one address that stands for all of it.
          </p>
          <p>
            It is your digital identity in a single link: you at the center, everything you are online connected to it. Pick a theme with real character, make it yours, and share one link for everything you make, sell or post.
          </p>
        </div>
        <DrawOn>
          <LinkChain title="A chain of links joining a phone, a play button, a bag and a mail icon" className="mx-auto w-full max-w-[460px]" />
        </DrawOn>
      </section>

      {/* 3. What we believe: a plain editorial list */}
      <section className="shell py-16" aria-labelledby="beliefs-h">
        <h2 id="beliefs-h" className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">What we believe</h2>
        <ol className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-3">
          {BELIEFS.map((b, i) => (
            <Reveal as="li" key={b.title} delay={i * 0.08} className="border-t-4 border-ink pt-5">
              <h3 className="font-display text-2xl font-extrabold leading-tight">{b.title}</h3>
              <p className="mt-3 text-muted">{b.body}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* 4. The people it is for, under one garland */}
      <section className="mt-6 overflow-hidden" aria-label="People who use link in bio pages">
        <LinkGarland className="mx-auto -mb-2 w-full max-w-5xl" />
        <div className="shell grid grid-cols-2 items-end gap-2 sm:grid-cols-4">
          {CAST.map((who) => <Character key={who} who={who} className="mx-auto w-full max-w-[200px]" />)}
        </div>
      </section>

      {/* 5. Origin note + CTA */}
      <section className="relative border-t-4 border-ink">
        <div className="bg-ink text-bg">
          <div className="shell flex flex-col items-start justify-between gap-6 py-12 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-display text-3xl font-extrabold tracking-tight">Make yours in a minute.</h2>
              <p className="mt-2 opacity-80">Free, no card, no app. Built in Kathmandu, for people everywhere.</p>
            </div>
            <Button href="/login" size="lg">Claim your link</Button>
          </div>
        </div>
      </section>
    </>
  );
}
