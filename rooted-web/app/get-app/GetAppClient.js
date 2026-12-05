'use client';

import { useEffect, useRef } from 'react';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/config';
import { trackStoreClick, getAttribution } from '@/lib/tracking';
import StoreBadges from '@/components/StoreBadges';

const POINTS = [
  'Read the Bible in the King James Version or the Bible in Basic English, with notes and highlights.',
  'A daily devotional with a verse, a reflection and a prayer.',
  'Join a Spiritual Family and message Spiritual Mothers and pastors.',
];

// The ad tags of this visit (this link first, then the last 30 days) ride along to Google Play as the install referrer.
function playUrlWithTags() {
  try {
    const a = getAttribution();
    const tags = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
      .filter((k) => a[k])
      .map((k) => `${k}=${encodeURIComponent(a[k])}`)
      .join('&');
    if (!tags) return PLAY_STORE_URL;
    return `${PLAY_STORE_URL}${PLAY_STORE_URL.includes('?') ? '&' : '?'}referrer=${encodeURIComponent(tags)}`;
  } catch {
    return PLAY_STORE_URL;
  }
}

export default function GetAppClient({ device }) {
  const started = useRef(false);

  // Phones: count the tap, then go straight to the right store.
  useEffect(() => {
    if (device === 'desktop' || started.current) return;
    started.current = true;
    const url = device === 'ios' ? APP_STORE_URL : playUrlWithTags();
    trackStoreClick(device, 'get_app_redirect', () => window.location.replace(url));
  }, [device]);

  if (device !== 'desktop') {
    return (
      <main style={{ background: 'var(--cream)', minHeight: '60vh' }}>
        <div className="container" style={{ maxWidth: 520, paddingBlock: '72px 96px', textAlign: 'center' }}>
          <h1 className="serif" style={{ margin: '0 0 12px', fontSize: 30, fontWeight: 700, color: 'var(--brown)' }}>
            Opening the {device === 'ios' ? 'App Store' : 'Google Play store'}…
          </h1>
          <p className="muted" style={{ margin: '0 0 28px', fontSize: 16.5, lineHeight: 1.6 }}>
            The Rooted Together app is free, for adults 18 and over. If nothing happens, tap below.
          </p>
          <StoreBadges align="center" showLabel={false} location="get_app_page" />
        </div>
      </main>
    );
  }

  return (
    <main style={{ background: 'var(--cream)' }}>
      <style>{`
        .ga-shot{width:100%;display:block;border-radius:28px;box-shadow:0 18px 40px rgba(46,27,16,0.18);border:6px solid #2E1B10;background:#2E1B10}
      `}</style>
      <div className="container" style={{ maxWidth: 1040, paddingBlock: 'clamp(40px, 7vw, 88px)', display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 56 }}>
        <div style={{ flex: '1 1 440px', minWidth: 0 }}>
          <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--brown)' }}>The Rooted Together app</div>
          <h1 className="serif" style={{ margin: '14px 0 0', fontSize: 'clamp(34px, 4.6vw, 52px)', lineHeight: 1.08, letterSpacing: '-0.02em', fontWeight: 700, textWrap: 'balance' }}>
            Get the free app.
          </h1>
          <p style={{ margin: '16px 0 0', fontSize: 18, lineHeight: 1.6, color: '#6F5846' }}>
            Free for adults 18 and over, on iPhone and Android.
          </p>

          <ul style={{ margin: '28px 0 0', padding: 0, listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 14 }}>
            {POINTS.map((t) => (
              <li key={t} style={{ display: 'flex', gap: 12, fontSize: 17, lineHeight: 1.5 }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--brown)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flexShrink: 0, marginTop: 2 }}><path d="M5 12.5l4.5 4.5L19 7" /></svg>
                <span>{t}</span>
              </li>
            ))}
          </ul>

          <div style={{ marginTop: 32 }}>
            <StoreBadges showLabel={false} location="get_app_page" />
          </div>

          <div style={{ marginTop: 32, display: 'flex', alignItems: 'center', gap: 16 }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/get-app/qr.svg" alt="QR code that opens rootedtogether.club/get-app on your phone" width="116" height="116" style={{ background: '#fff', padding: 8, borderRadius: 12, border: '1px solid #EADBC8' }} />
            <div style={{ fontSize: 14.5, lineHeight: 1.5, color: '#6F5846' }}>
              <b style={{ color: 'var(--text)' }}>On a computer?</b><br />Scan this with your phone camera to open the right store.
            </div>
          </div>
        </div>

        <div style={{ flex: '1 1 340px', display: 'flex', justifyContent: 'center', gap: 18, minWidth: 0 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ga-shot" src="/get-app/directory.png" alt="The Directory in the Rooted Together app" width="280" height="612" style={{ maxWidth: '46%', height: 'auto', marginTop: 28 }} />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="ga-shot" src="/get-app/spiritual-family.png" alt="A Spiritual Family in the Rooted Together app" width="280" height="655" style={{ maxWidth: '46%', height: 'auto' }} />
        </div>
      </div>
    </main>
  );
}
