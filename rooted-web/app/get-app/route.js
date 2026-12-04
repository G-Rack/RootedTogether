import { NextResponse } from 'next/server';
import { APP_STORE_URL, PLAY_STORE_URL } from '@/lib/config';

// rootedtogether.club/get-app: sends the visitor to the right store for their phone.
// iPhone and iPad go to the App Store, Android goes to Google Play. On a computer there is no
// single right answer, so it shows both buttons.
export const dynamic = 'force-dynamic';

export async function GET(request) {
  const ua = request.headers.get('user-agent') || '';
  if (/iPhone|iPad|iPod/i.test(ua) && APP_STORE_URL) return NextResponse.redirect(APP_STORE_URL, 302);
  if (/Android/i.test(ua) && PLAY_STORE_URL) {
    // Ad tags on the link (?utm_source=...) ride along as the Play install referrer.
    const q = new URL(request.url).searchParams;
    const tags = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content']
      .filter((k) => q.get(k)).map((k) => `${k}=${encodeURIComponent(q.get(k).slice(0, 100))}`).join('&');
    const url = tags ? `${PLAY_STORE_URL}&referrer=${encodeURIComponent(tags)}` : PLAY_STORE_URL;
    return NextResponse.redirect(url, 302);
  }

  const btn = (href, small, big) =>
    `<a href="${href}" style="display:inline-block;margin:6px;padding:12px 22px;border-radius:12px;background:#6B4226;color:#fff;text-decoration:none;text-align:left;line-height:1.15"><span style="display:block;font-size:12.5px;opacity:.9">${small}</span><b style="display:block;font-size:20px;font-weight:600">${big}</b></a>`;
  const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Get the app | Rooted Together</title></head>
<body style="margin:0;background:#FBF6EF;font-family:Georgia,'Times New Roman',serif;color:#2E1B10;text-align:center"><main style="max-width:520px;margin:0 auto;padding:72px 20px">
<h1 style="font-size:30px;color:#6B4226;margin:0 0 10px">Get the Rooted Together app</h1>
<p style="font-size:17px;line-height:1.6;margin:0 0 24px">Free on iPhone and Android.</p>
${APP_STORE_URL ? btn(APP_STORE_URL, 'Download on the', 'App Store') : ''}${PLAY_STORE_URL ? btn(PLAY_STORE_URL, 'Get it on', 'Google Play') : ''}
</main></body></html>`;
  return new NextResponse(html, { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } });
}
