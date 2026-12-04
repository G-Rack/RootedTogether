import { ImageResponse } from 'next/og';

// The preview card shown when a link to rootedtogether.club is shared (iMessage, WhatsApp, Facebook,
// Instagram DMs, X). Drawn in code, so there is no image file to keep up to date.
export const alt = 'Rooted Together: faith-based courses, ebooks and guidance. Free on iPhone and Android.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 90px', background: '#FBF6EF', color: '#2E1B10' }}>
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, textTransform: 'uppercase', color: '#6B4226', fontWeight: 700 }}>Rooted Together</div>
        <div style={{ display: 'flex', marginTop: 28, fontSize: 76, lineHeight: 1.08, fontWeight: 700, letterSpacing: -2, fontFamily: 'Georgia, serif' }}>
          Guidance, teaching and encouragement rooted in faith.
        </div>
        <div style={{ display: 'flex', marginTop: 36, fontSize: 32, color: '#6F5846' }}>
          Courses, ebooks and 1:1 calls from Spiritual Mothers, Pastors and Leaders.
        </div>
        <div style={{ display: 'flex', marginTop: 44 }}>
          <div style={{ display: 'flex', padding: '16px 34px', borderRadius: 999, background: '#6B4226', color: '#FBF6EF', fontSize: 30, fontWeight: 700 }}>
            Free on iPhone and Android
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
