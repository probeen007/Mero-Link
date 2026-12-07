import Link from 'next/link';
import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { PiLockKeyBold } from 'react-icons/pi';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import LoginWithGoogle from '@/components/buttons/LoginWithGoogle';
import ThemeThumb from '@/components/profile/ThemeThumb';
import { SignInDoor, InRegister, Print } from '@/components/art';
import { THEMES } from '@/libs/themes';
import { demoFor } from '@/libs/demo';
import { pageMeta } from '@/libs/seo';

export const metadata = pageMeta({
  title: 'Log in or sign up',
  description: 'Sign in to Mero Link with Google to claim your link in bio and edit your page.',
  path: '/login',
});

// ?theme and ?name travel to the claim step. Both are validated, so the callback is always a same-origin path.
function carry({ theme, name }) {
  const q = new URLSearchParams();
  const t = typeof theme === 'string' && Object.hasOwn(THEMES, theme) ? theme : null;
  const n = typeof name === 'string' && /^[a-z0-9._-]{1,30}$/i.test(name) ? name.toLowerCase() : null;
  if (t) q.set('theme', t);
  if (n) q.set('name', n);
  return { theme: t, name: n, to: q.size ? `/account?${q}` : '/account' };
}

const STORED = [
  'Your name, email and photo from Google.',
  'What you put on your page: links, bio, theme.',
  'Page views and link taps, with no visitor IP addresses.',
];

export default async function LoginPage({ searchParams }) {
  const sp = await searchParams;
  const { theme, name, to } = carry(sp);
  const session = await getServerSession(authOptions);
  if (session) redirect(to);

  return (
    <section className="shell grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1fr_1.05fr]">
      <div className="mx-auto w-full max-w-md lg:mx-0">
        <h1 className="font-display text-[clamp(2.5rem,6vw,4rem)] font-extrabold leading-[1] tracking-[-0.035em]">
          {name ? <>Claim <span className="text-accent-text">{name}</span>.</> : 'Come on in.'}
        </h1>
        <p className="mt-4 text-lg text-muted">
          {theme ? `Sign in and your page starts with the ${THEMES[theme].name} theme.` : 'Log in, or make your page in a minute. It is the same button for both.'}
        </p>
        <div className="mt-8">
          <LoginWithGoogle callbackUrl={to} />
        </div>
        {sp.error && (
          <p className="mt-4 rounded-tile bg-red-500/10 px-4 py-3 text-sm text-red-700 dark:text-red-300" role="alert">
            Sign in didn&apos;t work. Please try again.
          </p>
        )}

        <div className="mt-8 border-t border-line pt-6">
          <h2 className="flex items-center gap-2 font-display text-base font-bold"><PiLockKeyBold aria-hidden /> What we keep</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted">
            {STORED.map((s) => <li key={s}>{s}</li>)}
          </ul>
          <p className="mt-3 text-sm text-muted">We never see your Google password and never post for you.</p>
        </div>
        <p className="mt-6 text-sm text-muted">
          By continuing you agree to our <Link href="/terms" className="font-medium text-ink underline">Terms</Link> and{' '}
          <Link href="/privacy" className="font-medium text-ink underline">Privacy Policy</Link>.
        </p>
      </div>

      <InRegister className="relative mx-auto w-full max-w-[520px]">
        <Print className="rounded-panel bg-butter p-6 sm:p-10">
          <SignInDoor title="An open door with a welcome mat and a key" className="mx-auto w-full max-w-[380px]" />
          {theme && (
            <div className="absolute -bottom-6 right-4 hidden rotate-3 overflow-hidden rounded-[18px] border-4 border-ink shadow-sticker sm:block">
              <ThemeThumb {...demoFor(theme, 0)} scale={0.34} />
            </div>
          )}
        </Print>
      </InRegister>
    </section>
  );
}
