import { PiArrowUpRightBold, PiLifebuoyBold, PiSealCheckBold, PiBriefcaseBold } from 'react-icons/pi';
import { FaLinkedinIn } from 'react-icons/fa6';
import JsonLd from '@/components/JsonLd';
import { Envelope, InRegister } from '@/components/art';
import { breadcrumbLd } from '@/libs/structuredData';
import { CONTACT_EMAIL, VERIFY_EMAIL } from '@/libs/site';
import { pageMeta } from '@/libs/seo';

export const metadata = pageMeta({
  title: 'Contact',
  description: 'Get help with your Mero Link page, request a verified badge, or talk to us about partnerships.',
  path: '/contact',
});

const CHANNELS = [
  { icon: PiLifebuoyBold, title: 'Help with your page', body: 'Something broken or confusing? Tell us what happened.', href: `mailto:${CONTACT_EMAIL}?subject=Help%20with%20my%20page`, label: CONTACT_EMAIL, tone: 'bg-lime' },
  { icon: PiSealCheckBold, title: 'Verified badge', body: 'Creators, brands and public figures can request a badge.', href: `mailto:${VERIFY_EMAIL}?subject=Verification%20request`, label: VERIFY_EMAIL, tone: 'bg-sky' },
  { icon: PiBriefcaseBold, title: 'Partnerships', body: 'Agencies, events and brands working with many creators.', href: `mailto:${CONTACT_EMAIL}?subject=Partnership`, label: CONTACT_EMAIL, tone: 'bg-butter' },
  { icon: FaLinkedinIn, title: 'LinkedIn', body: 'Follow along as we build.', href: 'https://www.linkedin.com/company/merolink/', label: 'linkedin.com/company/merolink', tone: 'bg-pink' },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd('Contact', '/contact')} />
      <section className="shell pb-16 pt-12 sm:pt-16">
        <div className="grid items-end gap-6 md:grid-cols-[1.2fr_1fr]">
          <div>
            <h1 className="font-display text-[clamp(2.75rem,7vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.04em]">Say hello.</h1>
            <p className="mt-6 max-w-sm text-lg text-muted">A real person reads every email, usually within a day.</p>
          </div>
          <InRegister className="mx-auto w-full max-w-[340px] md:ml-auto md:mr-0">
            <Envelope title="An envelope with a letter and a stamp" className="w-full" />
          </InRegister>
        </div>

        {/* Letters in a tray: rows, not cards */}
        <ul className="mt-12 divide-y-2 divide-ink border-y-2 border-ink">
          {CHANNELS.map(({ icon: Icon, title, body, href, label, tone }) => (
            <li key={title}>
              <a
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className="group grid grid-cols-[auto_1fr_auto] items-center gap-4 py-5 transition-colors hover:bg-surface-2 sm:grid-cols-[auto_1fr_1fr_auto] sm:gap-6 sm:px-4"
              >
                <span className={`grid h-12 w-12 place-items-center rounded-tile text-on-sticker ${tone}`}><Icon className="h-6 w-6" aria-hidden /></span>
                <span className="min-w-0">
                  <span className="block font-display text-xl font-bold">{title}</span>
                  <span className="block text-sm text-muted">{body}</span>
                  <span className="mt-1 block truncate text-sm font-medium text-accent-text sm:hidden">{label}</span>
                </span>
                <span className="hidden truncate font-medium text-accent-text sm:block">{label}</span>
                <PiArrowUpRightBold className="text-muted transition group-hover:translate-x-0.5 group-hover:text-ink" aria-hidden />
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
