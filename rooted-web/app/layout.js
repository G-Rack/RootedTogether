import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';
import SessionProvider from '@/components/SessionProvider';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GoogleTag from '@/components/GoogleTag';
import Pixels from '@/components/Pixels';
import ConsentBanner from '@/components/ConsentBanner';
import SiteTracker from '@/components/SiteTracker';
import TrackingExtras from '@/components/TrackingExtras';

// Same typefaces as the onboarding site, exposed as CSS variables (see globals.css).
const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const playfair = Playfair_Display({ subsets: ['latin'], weight: ['500', '600', '700'], variable: '--font-playfair', display: 'swap' });

const SITE_URL = 'https://www.rootedtogether.club'; // rootedtogether.club sends visitors here
const SITE_TITLE = 'Rooted Together: Faith-based courses, ebooks and guidance';
const SITE_DESCRIPTION =
  'Courses, ebooks, audiobooks, meditations, routines and 1:1 calls from Spiritual Mothers, Pastors and Leaders. Free to join, and free on iPhone and Android.';

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: '%s',
  },
  description: SITE_DESCRIPTION,
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: 'Rooted Together',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  // Safari on iPhone shows its own "Open in App Store" banner at the top of every page.
  itunes: { appId: '6824957065' },
  alternates: { canonical: '/' },
  // Lets Meta (Facebook) confirm that this domain belongs to Rooted Together (Business Settings > Domains).
  verification: {
    other: { 'facebook-domain-verification': 'nyq5gf1l038x2dmriizyoc8vkfvam7' },
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#FFFFFF',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <GoogleTag />
        <Pixels />
        <TrackingExtras />
        <SessionProvider>
          <SiteTracker />
          <Header />
          {children}
          <Footer />
        </SessionProvider>
        <ConsentBanner />
      </body>
    </html>
  );
}
