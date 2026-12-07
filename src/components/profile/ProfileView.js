// The one renderer for a profile page. Used by the public page, the dashboard
// live preview, the marketing hero and the /themes gallery. No hooks, so it
// renders on the server; interactivity is limited to the VideoBlock island.
import './profile.css';
import './fx.css';
import './fx-more.css';
import Image from 'next/image';
import { PiSealCheckFill, PiMapPinBold, PiArrowUpRightBold } from 'react-icons/pi';
import { resolveTheme, normalizeThemeKey } from '@/libs/themes';
import { SOCIAL_MAP, socialHref } from '@/libs/socials';
import { Backdrop, Overlay } from './Effects';
import VideoBlock from './VideoBlock';
import { extractVideoInfo } from '@/libs/videoExtractor';

// `still`: thumbnail mode for galleries, rendered inside other links/buttons,
// so it must not contain anchors or interactive elements of its own.
export default function ProfileView({ page, user, preview = false, still = false, uri }) {
  const A = still ? 'span' : 'a';
  const { attrs, style } = resolveTheme(page);
  const name = page?.displayName || user?.name || (uri ? `@${uri}` : '');
  // next/image throws on anything but a full https URL (e.g. a half-typed URL in
  // the editor, or an old http:// avatar), so fall back to the default icon.
  // Our own demo photos live under /images/demo.
  const avatar = /^(https:\/\/[^\s/]+\.[^\s]+|\/images\/demo\/[a-z]+\.webp)$/.test(user?.image || '') ? user.image : '/icon-192x192.png';
  const socials = Object.entries(page?.buttons || {}).filter(([k, v]) => Object.hasOwn(SOCIAL_MAP, k) && v);
  const blocks = (page?.links || []).filter((l) => !l.hidden && (l.type === 'header' ? l.title : /^https?:\/\/\S+\.\S/.test(l.url || '')));
  const videos = (page?.videos || []).filter((v) => extractVideoInfo(v?.url));
  const layout = ['grid', 'compact'].includes(page?.linkStyle) ? page.linkStyle : 'list';
  const videoBlock = videos.length > 0 && !still ? <VideoBlock videos={videos} /> : null;
  const videosFirst = page?.videoPosition !== 'after';
  let i = 0;

  return (
    <div className="ml-profile" data-layout={layout} data-preview={preview || undefined} {...attrs} style={style}>
      <div className="ml-bg" aria-hidden>
        <Backdrop effect={attrs['data-effect']} />
      </div>

      <div className="ml-inner">
        <header className="ml-head">
          <div className="ml-avatar ml-anim" style={{ '--i': i++ }}>
            <Image src={avatar} alt={name ? `${name} profile photo` : 'Profile photo'} width={208} height={208} priority={!preview} />
          </div>
          {name && (
            <h1 className="ml-name ml-anim" style={{ '--i': i++ }}>
              <span>{name}</span>
              {user?.isVerified && <PiSealCheckFill className="ml-verified" aria-label="Verified" />}
            </h1>
          )}
          {page?.location && (
            <p className="ml-loc ml-anim" style={{ '--i': i++ }}>
              <PiMapPinBold aria-hidden /> {page.location}
            </p>
          )}
          {page?.bio && <p className="ml-bio ml-anim" style={{ '--i': i++ }}>{page.bio}</p>}
          {socials.length > 0 && (
            <ul className="ml-socials ml-anim" style={{ '--i': i++ }}>
              {socials.map(([key, value]) => {
                const { icon: Icon, label } = SOCIAL_MAP[key];
                return (
                  <li key={key}>
                    <A className="ml-social" {...(!still && { href: socialHref(key, value), target: '_blank', rel: 'noopener noreferrer me', 'data-track': true })} aria-label={label}>
                      <Icon aria-hidden />
                    </A>
                  </li>
                );
              })}
            </ul>
          )}
        </header>

        {videosFirst && videoBlock}

        {blocks.length > 0 ? (
          <ul className="ml-links">
            {blocks.map((b) =>
              b.type === 'header' ? (
                <li key={b.key} className="ml-section ml-anim" style={{ '--i': i++ }}>
                  <h2>{b.title}</h2>
                </li>
              ) : (
                <li key={b.key} className="ml-anim" data-featured={b.featured || undefined} style={{ '--i': i++ }}>
                  <A className="ml-btn" {...(!still && { href: b.url, target: '_blank', rel: 'noopener noreferrer', 'data-track': true })} data-featured={b.featured || undefined}>
                    {b.icon ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img className="ml-thumb" src={b.icon} alt="" loading="lazy" width={40} height={40} />
                    ) : (
                      <span className="ml-thumb ml-thumb-empty" aria-hidden />
                    )}
                    <span className="ml-btn-text">
                      <span className="ml-btn-title">{b.title || b.url.replace(/^https?:\/\/(www\.)?/, '')}</span>
                      {b.subtitle && <span className="ml-btn-sub">{b.subtitle}</span>}
                      {!still && <span className="ml-sr"> (opens in a new tab)</span>}
                    </span>
                    <PiArrowUpRightBold className="ml-arrow" aria-hidden />
                  </A>
                </li>
              ),
            )}
          </ul>
        ) : preview ? (
          <p className="ml-empty">Your links will show up here.</p>
        ) : null}

        {!videosFirst && videoBlock}

        <footer className="ml-foot" style={{ gap: 8, flexWrap: 'wrap' }}>
          <A className="ml-made" {...(!still && { href: `/?ref=${encodeURIComponent(uri || 'profile')}` })}>
            <span className="ml-made-mark">m</span> Made with Mero Link
          </A>
          {!still && !preview && (
            <a
              className="ml-made"
              href={`/login?theme=${normalizeThemeKey(page?.theme)}`}
              aria-label="Get this look: start your own page with this theme"
              style={{ padding: '6px 14px', color: 'var(--p-fg)', boxShadow: 'inset 0 0 0 1px var(--mix-2)' }}
            >
              Get this look
            </a>
          )}
        </footer>
      </div>

      <div className="ml-overlay" aria-hidden>
        <Overlay effect={attrs['data-effect']} />
      </div>
    </div>
  );
}
