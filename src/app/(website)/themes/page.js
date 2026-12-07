import ThemeThumb from '@/components/profile/ThemeThumb';
import JsonLd from '@/components/JsonLd';
import { Button } from '@/components/ui';
import { ThemeSwatches, Character, Print, InRegister } from '@/components/art';
import { THEMES, THEME_KEYS } from '@/libs/themes';
import { demoFor } from '@/libs/demo';
import { breadcrumbLd } from '@/libs/structuredData';
import { pageMeta } from '@/libs/seo';
import ThemeFilter from './ThemeFilter';
import { GROUPS, COUNTS, groupsOf, forLine } from './groups';

const N = THEME_KEYS.length;

export const metadata = pageMeta({
  title: `${N} free animated link in bio themes`,
  description: `Browse all ${N} Mero Link themes, from minimal and professional to music, gaming, food, events and accessible. Each one moves, and you can change its colors, fonts and buttons.`,
  path: '/themes',
});

const PAPER = ['bg-lime', 'bg-sky', 'bg-butter', 'bg-pink'];

export default function ThemesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd('Themes', '/themes')} />
      <section className="shell grid items-center gap-8 pb-10 pt-12 sm:pt-16 md:grid-cols-[1.4fr_1fr]">
        <div>
          <h1 className="font-display text-[clamp(2.5rem,6.5vw,4.75rem)] font-extrabold leading-[0.98] tracking-[-0.04em]">
            {N} looks for whatever you do.
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted">
            Every card is a real page, rendered live. Filter by what you make or sell, open one that fits, and it becomes the start of your page. You can change its colors, fonts and buttons later.
          </p>
        </div>
        <InRegister className="mx-auto w-full max-w-[320px] md:max-w-none">
          <ThemeSwatches title="A paint tin and brush with color swatches" className="w-full" />
        </InRegister>
      </section>

      <section className="shell" aria-label="All themes">
        <ThemeFilter groups={GROUPS.map(({ id, label }) => ({ id, label }))} counts={COUNTS} total={N}>
          <ul className="tgrid grid grid-cols-1 gap-x-6 gap-y-12 min-[520px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {THEME_KEYS.map((key, i) => {
              const t = THEMES[key];
              return (
                <li key={key} id={key} data-g={groupsOf(key).join(' ')} className="scroll-mt-40">
                  <Print className={`flex justify-center rounded-panel p-5 ${PAPER[i % 4]} ${i % 2 ? 'rotate-[0.6deg]' : '-rotate-[0.6deg]'}`}>
                    <div className="overflow-hidden rounded-[20px] border-[5px] border-ink shadow-lift">
                      <ThemeThumb {...demoFor(key, i)} scale={0.5} />
                    </div>
                  </Print>
                  <h2 className="mt-4 font-display text-2xl font-bold">{t.name}</h2>
                  <p className="text-muted">{t.vibe}</p>
                  <p className="mt-1 text-sm text-muted">For {forLine(key)}</p>
                  <Button href={`/login?theme=${key}`} variant="secondary" size="sm" className="mt-3" aria-label={`Use the ${t.name} theme`}>Use this theme</Button>
                </li>
              );
            })}
          </ul>
        </ThemeFilter>
      </section>

      <section className="shell mt-24 grid items-end gap-6 sm:grid-cols-[1fr_auto]">
        <div className="max-w-lg pb-4">
          <h2 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">Not sure yet?</h2>
          <p className="mt-3 text-lg text-muted">Start with any of them. Your links, bio and photo move with you when you switch.</p>
          <Button href="/login" size="lg" className="mt-7">Claim your link</Button>
        </div>
        <Character who="photographer" title="A photographer raising a camera" className="hidden w-44 sm:block" />
      </section>
    </>
  );
}
