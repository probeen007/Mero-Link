'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import clsx from 'clsx';
import { PiListBold, PiXBold } from 'react-icons/pi';
import { Button, Logo } from '@/components/ui';
import Pattern from '@/components/art/patterns';
import ThemeToggle from '@/components/ThemeToggle';

const NAV = [
  { href: '/themes', label: 'Themes' },
  { href: '/pricing', label: 'Pricing' },
  { href: '/linktree-alternative', label: 'Why Mero Link' },
  { href: '/about', label: 'About' },
];

// Hand-drawn underline under the current page.
const Squiggle = () => (
  <svg aria-hidden viewBox="0 0 40 6" className="absolute inset-x-3 -bottom-0.5 h-1.5 w-[calc(100%-1.5rem)] text-accent" preserveAspectRatio="none">
    <path d="M1 3.5C6 .5 9 6 14 3s8 2.5 13 0 8 2 12-.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
  </svg>
);

export default function Header() {
  const { status } = useSession();
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const authed = status === 'authenticated';

  useEffect(() => setOpen(false), [path]);
  useEffect(() => {
    if (!open) return undefined;
    document.body.style.overflow = 'hidden';
    const header = headerRef.current;
    header.querySelector('#mobile-nav a')?.focus();
    // Escape closes and returns focus; Tab wraps inside the header (button, menu links, theme toggle).
    const onKey = (e) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); return; }
      if (e.key !== 'Tab') return;
      const items = [...header.querySelectorAll('a[href],button')].filter((el) => el.offsetParent !== null);
      const first = items[0]; const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; document.removeEventListener('keydown', onKey); };
  }, [open]);

  return (
    // No backdrop-filter while the menu is open: it would make the header the
    // containing block for the fixed menu panel.
    <header ref={headerRef} className={clsx('sticky top-0 z-40 border-b-2 border-ink', open ? 'bg-bg' : 'bg-bg/85 backdrop-blur-md')}>
      <div className="shell flex h-16 items-center gap-6">
        <Link href="/" aria-label="Mero Link home" className="shrink-0"><Logo /></Link>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {NAV.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}
              className={clsx('relative whitespace-nowrap rounded-full px-3.5 py-2 text-[15px] font-semibold transition-colors hover:bg-ink/5', path === href ? 'text-ink' : 'text-muted hover:text-ink')}>
              {label}{path === href && <Squiggle />}
            </Link>
          ))}
        </nav>

        <div className="ml-auto hidden items-center gap-2 lg:flex">
          <ThemeToggle />
          {authed ? (
            <Button href="/account" variant="ink">Dashboard</Button>
          ) : (
            <>
              <Button href="/login" variant="ghost">Log in</Button>
              <Button href="/login">Claim your link</Button>
            </>
          )}
        </div>

        <ThemeToggle className="ml-auto lg:hidden" />
        <button ref={toggleRef} type="button" onClick={() => setOpen(!open)} className="-mr-2 grid h-11 w-11 shrink-0 place-items-center rounded-full hover:bg-ink/5 lg:hidden"
          aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? 'Close menu' : 'Open menu'}>
          {open ? <PiXBold className="h-6 w-6" aria-hidden /> : <PiListBold className="h-6 w-6" aria-hidden />}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-[4.25rem] z-40 flex flex-col gap-1 overflow-y-auto bg-bg px-4 pb-8 pt-4 lg:hidden">
          {NAV.map(({ href, label }) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}
              className={clsx('flex min-h-[56px] items-center rounded-tile px-4 font-display text-2xl font-bold hover:bg-surface-2', path === href && 'bg-surface-2')}>{label}</Link>
          ))}
          <div aria-hidden className="my-4 h-[30px] shrink-0"><Pattern kind="bunting" /></div>
          <div className="mt-auto grid gap-3">
            {authed ? (
              <Button href="/account" variant="ink" size="lg">Dashboard</Button>
            ) : (
              <>
                <Button href="/login" size="lg">Claim your link</Button>
                <Button href="/login" variant="secondary" size="lg">Log in</Button>
              </>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
