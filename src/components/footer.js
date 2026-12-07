import Link from 'next/link';
import { FaLinkedinIn } from 'react-icons/fa6';
import { PiEnvelopeSimpleBold } from 'react-icons/pi';
import { Logo } from '@/components/ui';
import Pattern from '@/components/art/patterns';
import { CitySkyline } from '@/components/art/spots3';
import { CONTACT_EMAIL } from '@/libs/site';

const COLUMNS = [
  { title: 'Product', links: [['Themes', '/themes'], ['Pricing', '/pricing'], ['Linktree alternative', '/linktree-alternative'], ['Log in', '/login']] },
  { title: 'Company', links: [['About', '/about'], ['Contact', '/contact']] },
  { title: 'Legal', links: [['Privacy', '/privacy'], ['Terms', '/terms']] },
];

const SOCIAL = 'grid h-11 w-11 place-items-center rounded-full border border-line transition-colors hover:border-ink';

export default function Footer() {
  return (
    <footer className="mt-24 bg-surface-2">
      {/* Mixed-world skyline standing on the footer rule. Cropped, not squeezed, on phones. */}
      <div aria-hidden className="print mx-auto max-w-[1100px] overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <CitySkyline preserve="xMidYMax slice" className="h-24 w-full sm:h-auto" />
      </div>
      <div>
        <div className="shell grid gap-10 py-14 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm text-muted">One link for everything you make. Built in Kathmandu, used everywhere.</p>
            <div className="mt-5 flex gap-2">
              <a href="https://www.linkedin.com/company/merolink/" target="_blank" rel="noopener noreferrer" aria-label="Mero Link on LinkedIn" className={SOCIAL}><FaLinkedinIn aria-hidden /></a>
              <a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email Mero Link" className={SOCIAL}><PiEnvelopeSimpleBold aria-hidden /></a>
            </div>
          </div>
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h2 className="font-display text-sm font-bold">{col.title}</h2>
              <ul className="mt-4 grid gap-1">
                {col.links.map(([label, href]) => (
                  <li key={href}><Link href={href} className="inline-block py-1.5 text-sm text-muted transition-colors hover:text-ink">{label}</Link></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div aria-hidden className="h-[30px]"><Pattern kind="bunting" className="text-ink opacity-90" /></div>
        <div className="shell flex flex-wrap justify-between gap-2 py-6 text-sm text-muted">
          <p>© {new Date().getFullYear()} Mero Link</p>
          <p>Made in Kathmandu</p>
        </div>
      </div>
    </footer>
  );
}
