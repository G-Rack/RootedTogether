'use client';

import { trackStoreClick } from '@/lib/tracking';

// The "Get the free app" prompt shown after someone leaves their email or finishes the course guide.
// `location` says where it was shown, and goes to Google as store_click's click_location
// (quiz_result, lesson1_thanks, night1_thanks, gift_thanks). The button opens /get-app, which
// sends the person to the right store for their phone.
export const GET_APP_LINE = 'Get the free app: read the Bible, a daily devotional and your Spiritual Family, free on iPhone and Android.';

export default function GetAppCta({ location, style, label = 'Get the free app', line = GET_APP_LINE }) {
  return (
    <div
      style={{ marginTop: 20, padding: '18px 20px', borderRadius: 16, background: '#F1E4D3', border: '1px solid #EADBC8', textAlign: 'left', ...style }}
    >
      <p style={{ margin: '0 0 12px', fontSize: 15, lineHeight: 1.55, color: '#2E1B10' }}>{line}</p>
      <a
        href="/get-app"
        className="btn btn-primary"
        style={{ minHeight: 46 }}
        onClick={() => trackStoreClick('get_app', location)}
      >
        {label}
      </a>
    </div>
  );
}
