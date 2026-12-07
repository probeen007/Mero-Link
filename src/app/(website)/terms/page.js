import { ThemeSwatches } from '@/components/art';
import LegalPage from '@/components/marketing/LegalPage';
import { CONTACT_EMAIL } from '@/libs/site';
import { pageMeta } from '@/libs/seo';

export const metadata = pageMeta({
  title: 'Terms of Service',
  description: 'The rules for using Mero Link.',
  path: '/terms',
});

export default function TermsPage() {
  return (
        <LegalPage
      title="Terms of Service"
      updated="November 1, 2026"
      art={<ThemeSwatches title="" className="w-full" />}
      intro={<>By creating a Mero Link page you agree to these terms. They are written to be readable; if anything is unclear, email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</>}
      sections={[
        {
          title: 'Your account',
          body: (
            <>
              <p>You sign in with a Google account and are responsible for what is published on your page. One page per account. Usernames are first come, first served, and we may reclaim names that impersonate others or sit unused for a long time.</p>
            </>
          ),
        },
        {
          title: "What you can't post",
          body: (
            <>
              <ul>
              <li>Anything illegal, or links to malware, phishing or scams.</li>
              <li>Content that harasses, threatens or impersonates someone.</li>
              <li>Sexual content involving minors, or non-consensual intimate content.</li>
              <li>Spam, or links designed to mislead visitors about where they lead.</li>
              </ul>
              <p>We may hide or remove pages that break these rules, and suspend accounts that do it repeatedly.</p>
            </>
          ),
        },
        {
          title: 'Your content',
          body: (
            <>
              <p>You own what you post. You give us permission to host and display it on your page and in previews of your page (for example the share image) so the service works.</p>
            </>
          ),
        },
        {
          title: 'The service',
          body: (
            <>
              <p>Mero Link is provided as is. We work hard to keep it fast and online but can&apos;t promise it will never be unavailable. Free features may change; if we remove something significant we will give notice.</p>
            </>
          ),
        },
        {
          title: 'Ending',
          body: (
            <>
              <p>You can ask us to delete your page at any time. We may end accounts that break these terms.</p>
            </>
          ),
        },
      ]}
    />
  );
}
