'use client';

import { APP_STORE_URL, PLAY_STORE_URL, USE_OFFICIAL_BADGES } from '@/lib/config';
import { trackStoreClick, getAttribution } from '@/lib/tracking';

// Original store-style download buttons (not the official Apple / Google
// badge artwork). Before launch, swap in the official badges from Apple's
// and Google's marketing-resources pages if you want the exact marks.
// Styles live in globals.css under ".store-badge".
function Badge({ href, small, soonSmall, big, icon, tone, onClick }) {
  const live = !!href;
  const inner = (
    <>
      {icon}
      <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.1 }}>
        <span className="sb-small" style={{ fontSize: 15, letterSpacing: 0.3 }}>{live ? small : soonSmall}</span>
        <span className="sb-big" style={{ fontSize: 26, fontWeight: 600, letterSpacing: -0.4, marginTop: 2 }}>{big}</span>
      </span>
    </>
  );
  return live ? (
    <a href={href} target="_blank" rel="noreferrer" onClick={onClick} className={`store-badge${tone === 'onDark' ? ' store-badge-ondark' : ''}`} aria-label={`${small} ${big}`}>
      {inner}
    </a>
  ) : (
    <span className={`store-badge store-badge-soon${tone === 'onDark' ? ' store-badge-ondark' : ''}`} aria-label={`${big}, coming soon`}>
      {inner}
    </span>
  );
}

// Plain white glyphs (no tile), like the official badge layout.
const iosIcon = (
  <svg width="30" height="34" viewBox="0 0 30 34" fill="none" aria-hidden="true">
    <rect x="5" y="2" width="20" height="30" rx="4.5" stroke="#fff" strokeWidth="2.4" />
    <path d="M12 6h6" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M15 12v10M10.8 18l4.2 4.2 4.2-4.2" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const androidIcon = (
  <svg width="30" height="34" viewBox="0 0 30 34" fill="none" aria-hidden="true">
    <path d="M5 3.8v26.4c0 1.4 1.5 2.2 2.7 1.5l20-13.2c1-.7 1-2.2 0-2.9L7.7 2.3C6.5 1.6 5 2.4 5 3.8z" fill="#fff" />
  </svg>
);

// Official badge artwork, used when USE_OFFICIAL_BADGES is true. Download the
// files from Apple's and Google's badge pages and save them as
// public/badges/app-store.svg and public/badges/google-play.png.
function OfficialBadge({ href, src, alt, height, trim = 0, onClick }) {
  // eslint-disable-next-line @next/next/no-img-element
  const img = <img src={src} alt={alt} style={{ height, display: 'block', margin: trim }} />;
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" onClick={onClick} aria-label={alt} style={{ display: 'inline-flex' }}>
      {img}
    </a>
  ) : (
    <span style={{ display: 'inline-flex', opacity: 0.9 }} title="Coming soon">
      {img}
    </span>
  );
}

// `referrer` (e.g. "RT-00042") rides along on the Google Play link. Play hands it
// to the app on first launch, which is how an invited person's code arrives
// without them typing it. (Apple offers nothing equivalent, so iPhone users
// enter the code by hand.)
function withReferrer(url, referrer) {
  if (!url || !referrer || !url.includes('play.google.com')) return url;
  return `${url}${url.includes('?') ? '&' : '?'}referrer=${encodeURIComponent(referrer)}`;
}

// Click handler: counts the tap, and for Google Play passes the ad tags (utm_*) along as the install
// referrer so Play Console and the app can tell which ad or post brought the install. An invite code
// (the `referrer` prop) always wins over ad tags.
function storeClick(store, location, referrer) {
  return (e) => {
    try {
      trackStoreClick(store, location);
      if (store === 'google_play' && !referrer) {
        const a = getAttribution();
        const tags = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
          .filter((k) => a[k]).map((k) => `${k}=${encodeURIComponent(a[k])}`).join('&');
        const href = e.currentTarget.getAttribute('href') || '';
        if (tags && href && !href.includes('referrer=')) {
          e.currentTarget.setAttribute('href', `${href}${href.includes('?') ? '&' : '?'}referrer=${encodeURIComponent(tags)}`);
        }
      }
    } catch { /* never block the download */ }
  };
}

export default function StoreBadges({ align = 'flex-start', tone = 'default', showLabel = true, referrer = '', location = 'site', label = '' }) {
  const live = !!(APP_STORE_URL || PLAY_STORE_URL);
  const playUrl = withReferrer(PLAY_STORE_URL, referrer);
  const onApple = storeClick('app_store', location, referrer);
  const onPlay = storeClick('google_play', location, referrer);
  return (
    <div className="store-badges" style={{ display: 'flex', flexDirection: 'column', gap: 14, alignItems: align }}>
      {showLabel && (
        <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', opacity: 0.8 }}>
          {label || (live ? 'Get the app on iOS and Android' : 'Launching soon on iOS and Android')}
        </div>
      )}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', justifyContent: align }}>
        {USE_OFFICIAL_BADGES ? (
          <>
            <OfficialBadge href={APP_STORE_URL} src="/badges/app-store.svg" alt="Download on the App Store" height={54} onClick={onApple} />
            <OfficialBadge href={playUrl} src="/badges/google-play.png" alt="Get it on Google Play" height={80} trim="-13px" onClick={onPlay} />
          </>
        ) : (
          <>
            <Badge href={APP_STORE_URL} small="Download on the" soonSmall="Coming soon on the" big="App Store" icon={iosIcon} tone={tone} onClick={onApple} />
            <Badge href={playUrl} small="Get it on" soonSmall="Coming soon on" big="Google Play" icon={androidIcon} tone={tone} onClick={onPlay} />
          </>
        )}
      </div>
    </div>
  );
}
