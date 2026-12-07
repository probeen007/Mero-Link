import Link from 'next/link';
import { Button, Logo } from '@/components/ui';
import { LostMap, InRegister, Print } from '@/components/art';

export const metadata = { title: 'Page not found', robots: { index: false } };

const WHERE = [
  ['/', 'Home'],
  ['/themes', 'Themes'],
  ['/pricing', 'Pricing'],
  ['/contact', 'Contact'],
];

export default function NotFound() {
  return (
    <main className="min-h-[100dvh]">
      <div className="shell flex h-16 items-center"><Logo /></div>
      <div className="shell grid items-center gap-10 pb-16 pt-6 md:grid-cols-[1fr_1.1fr] md:pt-14">
        <div>
          <p className="font-display text-[clamp(5rem,16vw,9rem)] font-extrabold leading-none tracking-[-0.05em]">404</p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">This page is not on the map.</h1>
          <p className="mt-3 max-w-md text-lg text-muted">
            The address may be mistyped, or the page was removed. If you were looking for a username, it could be free and yours.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Button href="/login" size="lg">Claim your link</Button>
            <Button href="/" variant="secondary" size="lg">Go home</Button>
          </div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {WHERE.map(([href, label]) => (
              <li key={href}><Link href={href} className="inline-flex min-h-11 items-center font-medium underline underline-offset-4">{label}</Link></li>
            ))}
          </ul>
        </div>
        <InRegister>
          <Print className="rounded-panel bg-sky p-6 sm:p-10">
            <LostMap title="A folded map with a dotted path that ends in a question mark" className="mx-auto w-full max-w-[460px]" />
          </Print>
        </InRegister>
      </div>
    </main>
  );
}
