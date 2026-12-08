'use client';
import { useState } from 'react';
import { SITE_HOST } from '@/libs/site';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import {
  PiLinkSimpleBold, PiPaintBrushBold, PiChartLineUpBold, PiGearSixBold, PiArrowSquareOutBold,
  PiCopyBold, PiDeviceMobileBold, PiCheckBold, PiWarningBold, PiCircleNotchBold,
} from 'react-icons/pi';
import { Logo } from '@/components/ui';
import ThemeToggle from '@/components/ThemeToggle';
import { useEditor } from './EditorProvider';
import { copyPageLink } from './CopyLink';
import Dialog from './Dialog';
import Milestones from './MilestoneToast';
import PhonePreview from './PhonePreview';
import TourButton from './Tour';

const NAV = [
  { href: '/account', label: 'Links', icon: PiLinkSimpleBold },
  { href: '/appearance', label: 'Appearance', icon: PiPaintBrushBold },
  { href: '/analytics', label: 'Analytics', icon: PiChartLineUpBold },
  { href: '/settings', label: 'Settings', icon: PiGearSixBold },
];

function SaveStatus() {
  const { status, retry } = useEditor();
  if (status === 'error') {
    return (
      <button type="button" onClick={retry} className="inline-flex h-11 items-center gap-1.5 rounded-full px-2 text-sm font-medium text-red-600 dark:text-red-400">
        <PiWarningBold aria-hidden /> <span>Not saved<span className="max-sm:sr-only">. Retry</span></span>
      </button>
    );
  }
  const busy = status === 'saving' || status === 'pending';
  return (
    <span className="inline-flex items-center gap-1.5 text-sm text-muted" role="status">
      {busy ? <PiCircleNotchBold className="animate-spin" aria-hidden /> : <PiCheckBold aria-hidden />}
      <span className="max-sm:sr-only">{busy ? 'Saving' : 'Saved'}</span>
    </span>
  );
}

function UrlPill() {
  const { uri } = useEditor();
  return (
    <div className="flex min-w-0 items-center rounded-full border border-line bg-surface py-0.5 pl-3.5 pr-0.5">
      <a href={`/${uri}`} target="_blank" rel="noopener noreferrer" className="truncate text-sm font-medium hover:underline">
        {SITE_HOST}/{uri}<span className="sr-only"> (opens in a new tab)</span>
      </a>
      <button type="button" onClick={() => copyPageLink(uri)} className="grid h-10 w-10 shrink-0 place-items-center rounded-full hover:bg-surface-2" aria-label="Copy profile link">
        <PiCopyBold aria-hidden />
      </button>
    </div>
  );
}

export default function Shell({ children }) {
  const path = usePathname();
  const [previewOpen, setPreviewOpen] = useState(false);
  const { uri } = useEditor();
  const showPreview = path !== '/analytics';

  return (
    <div className="min-h-[100dvh] bg-bg lg:grid lg:grid-cols-[232px_minmax(0,1fr)]">
      {/* Sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-[100dvh] flex-col border-r border-line bg-surface px-4 py-6 lg:flex">
        <Link href="/" className="px-2"><Logo /></Link>
        <nav className="mt-10 grid gap-1" aria-label="Dashboard">
          {NAV.map(({ href, label, icon: Icon }) => {
            const active = path === href;
            return (
              <Link
                key={href}
                href={href}
                aria-current={active ? 'page' : undefined}
                className={clsx(
                  'flex min-h-11 items-center gap-3 rounded-full px-3.5 text-[15px] font-medium transition-colors',
                  active ? 'bg-ink text-bg' : 'text-muted hover:bg-surface-2 hover:text-ink',
                )}
              >
                <Icon className="h-5 w-5" aria-hidden /> {label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto grid gap-3">
          <TourButton size="sm" variant="ghost" className="justify-start" />
          <a
            href={`/${uri}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-between rounded-2xl bg-lime px-4 text-sm font-semibold text-on-sticker"
          >
            View my page <PiArrowSquareOutBold aria-hidden />
          </a>
        </div>
      </aside>

      <div className="min-w-0">
        {/* Top bar: URL, copy, save status. Sticky so the save state is always in view. */}
        <header className="sticky top-0 z-20 border-b border-line bg-bg/90 backdrop-blur-md">
          <div className="flex h-16 items-center gap-2 px-4 sm:gap-3 sm:px-6">
            <Link href="/" className="shrink-0 lg:hidden"><Logo compact /></Link>
            <UrlPill />
            <div className="ml-auto flex shrink-0 items-center gap-2 sm:gap-3"><SaveStatus /><ThemeToggle /></div>
          </div>
        </header>

        <div className={clsx('mx-auto px-4 pb-28 pt-6 sm:px-6 lg:pb-12', showPreview ? 'max-w-[1180px] xl:grid xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-10' : 'max-w-5xl')}>
          <main id="main" className="min-w-0">{children}</main>
          {showPreview && (
            <aside className="hidden xl:block" aria-label="Live preview">
              <div className="sticky top-24">
                <PhonePreview />
                <p className="mt-4 text-center text-sm text-muted">Live preview</p>
              </div>
            </aside>
          )}
        </div>
      </div>

      <Milestones />

      {/* Bottom nav (phones and tablets): 4 labelled tabs plus Preview, 44px+ targets. */}
      <nav className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-surface/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden" aria-label="Dashboard">
        <div className={clsx('grid', showPreview ? 'grid-cols-5' : 'grid-cols-4')}>
          {NAV.map(({ href, label, icon: Icon }) => (
            <Link key={href} href={href} aria-current={path === href ? 'page' : undefined}
              className={clsx('flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium', path === href ? 'text-ink' : 'text-muted')}>
              <Icon className={clsx('h-6 w-6 rounded-full', path === href && 'bg-butter p-1 text-on-sticker')} aria-hidden /> {label}
            </Link>
          ))}
          {showPreview && (
            <button type="button" onClick={() => setPreviewOpen(true)} className="flex min-h-14 flex-col items-center justify-center gap-0.5 text-[11px] font-medium text-accent-text">
              <PiDeviceMobileBold className="h-6 w-6" aria-hidden /> Preview
            </button>
          )}
        </div>
      </nav>

      {showPreview && (
        <>
          <button
            type="button"
            onClick={() => setPreviewOpen(true)}
            className="sticker fixed bottom-6 right-6 z-30 hidden h-12 items-center gap-2 rounded-full bg-accent px-5 font-semibold text-accent-ink lg:max-xl:inline-flex"
          >
            <PiDeviceMobileBold aria-hidden /> Preview
          </button>
          {/* Sheet on phones, dialog on tablets. The side panel replaces it from xl. */}
          <Dialog open={previewOpen} onClose={() => setPreviewOpen(false)} label="Live preview" variant="sheet" className="xl:hidden">
            <p className="mb-3 pr-10 font-display text-lg font-bold">Live preview</p>
            <PhonePreview />
          </Dialog>
        </>
      )}
    </div>
  );
}
