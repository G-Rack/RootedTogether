import { headers } from 'next/headers';
import GetAppClient from './GetAppClient';

// rootedtogether.club/get-app: the one link to share for the app.
// iPhone and iPad go to the App Store, Android goes to Google Play (after the store_click event is sent).
// On a computer it shows what the app does, a QR code for the phone, and both store buttons.
export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Get the free Rooted Together app',
  description: 'Free for adults 18 and over, on iPhone and Android. Read the Bible, a daily devotional, and join a Spiritual Family.',
  alternates: { canonical: '/get-app' },
};

export default async function GetAppPage() {
  const ua = (await headers()).get('user-agent') || '';
  const device = /iPhone|iPad|iPod/i.test(ua) ? 'ios' : /Android/i.test(ua) ? 'android' : 'desktop';
  return <GetAppClient device={device} />;
}
