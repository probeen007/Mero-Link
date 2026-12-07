// Long-form legal layout: contents list (sticky beside the text on laptops), numbered sections, a print-style header.
// `sections` is [{ title, body }]; the text itself stays in the page files.
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

export default function LegalPage({ title, updated, intro, art, sections }) {
  return (
    <article className="shell pb-16 pt-12 sm:pt-16">
      <header className="grid items-end gap-6 border-b-2 border-ink pb-10 md:grid-cols-[1fr_auto]">
        <div>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.25rem)] font-extrabold leading-none tracking-[-0.035em]">{title}</h1>
          <p className="mt-4 text-sm text-muted">Last updated {updated}</p>
        </div>
        {art && <div className="hidden w-44 md:block" aria-hidden>{art}</div>}
      </header>

      <div className="mt-10 grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-16">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-display text-sm font-bold">On this page</p>
          <ol className="mt-3 grid gap-1 text-[15px]">
            {sections.map((s, i) => (
              <li key={s.title}>
                <a href={`#${slug(s.title)}`} className="flex min-h-11 items-center gap-3 text-muted transition-colors hover:text-ink lg:min-h-9">
                  <span className="w-5 font-display text-xs font-bold text-accent-text">{i + 1}</span>{s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="max-w-[68ch] text-[17px] leading-7 text-muted [&_a]:font-medium [&_a]:text-accent-text [&_a]:underline [&_strong]:text-ink">
          <p className="text-xl leading-9 text-ink">{intro}</p>
          {sections.map((s, i) => (
            <section key={s.title} id={slug(s.title)} aria-labelledby={`${slug(s.title)}-h`} className="mt-12 scroll-mt-24">
              <h2 id={`${slug(s.title)}-h`} className="font-display text-2xl font-bold leading-tight text-ink">
                <span className="mr-3 font-display text-base font-bold text-accent-text">{i + 1}</span>{s.title}
              </h2>
              <div className="mt-3 grid gap-4 [&_li]:ml-5 [&_li]:list-disc [&_ul]:grid [&_ul]:gap-2">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
