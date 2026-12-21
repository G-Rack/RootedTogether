'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSession } from '@/components/SessionProvider';
import StoreBadges from '@/components/StoreBadges';
import CookieSettingsLink from '@/components/CookieSettingsLink';

export default function Footer() {
  const pathname = usePathname();
  const { session, loading, isCreator } = useSession();
  // The signed-in home page carries its own small footer line.
  if (pathname === '/' && (session || loading)) return null;

  return (
    <div className="section-x footer-wrap" style={{ paddingBlock: '48px 40px', background: 'var(--white)', borderTop: '1px solid rgba(107,66,38,0.1)' }}>
      <div
        className="footer-grid"
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 32,
        }}
      >
        <div className="footer-brand" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <span className="serif" style={{ fontSize: 19, fontWeight: 700, color: 'var(--brown)' }}>Rooted Together</span>
          <div className="muted" style={{ fontSize: 13, lineHeight: 1.6, maxWidth: 260 }}>
            A faith-based mentorship community — on the app, and now in the marketplace.
          </div>
          <div style={{ marginTop: 10 }}>
            <StoreBadges showLabel={false} location="footer" />
          </div>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="muted" style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4 }}>Marketplace</div>
          <Link href="/?type=course" style={{ fontSize: 13.5 }}>Courses</Link>
          <Link href="/?type=ebook" style={{ fontSize: 13.5 }}>Ebooks</Link>
          <Link href="/?type=audio" style={{ fontSize: 13.5 }}>Audiobooks</Link>
          <Link href="/?type=meditation" style={{ fontSize: 13.5 }}>Meditations</Link>
          <Link href="/?type=routine" style={{ fontSize: 13.5 }}>Daily Routines</Link>
          <Link href="/?type=call" style={{ fontSize: 13.5 }}>1:1 Calls</Link>
          <Link href="/?type=bundle" style={{ fontSize: 13.5 }}>Bundles</Link>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="muted" style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4 }}>For Creators</div>
          <Link href="/creators" style={{ fontSize: 13.5 }}>Sell on Rooted Together</Link>
          {isCreator && <Link href="/dashboard" style={{ fontSize: 13.5 }}>Creator Dashboard</Link>}
          {isCreator && <Link href="/dashboard/payouts" style={{ fontSize: 13.5 }}>Payouts</Link>}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div className="muted" style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: 0.4 }}>Company</div>
          <a href="/get-app" style={{ fontSize: 13.5 }}>Get the App</a>
          <Link href="/#how-it-works" style={{ fontSize: 13.5 }}>About</Link>
          <a href="mailto:admin@rootedtogether.club" style={{ fontSize: 13.5 }}>Contact</a>
          <Link href="/privacy" style={{ fontSize: 13.5 }}>Privacy Policy</Link>
          <Link href="/terms" style={{ fontSize: 13.5 }}>Terms of Service</Link>
          <CookieSettingsLink style={{ fontSize: 13.5, color: 'var(--brown)' }} />
        </div>
      </div>
      <div
        style={{
          maxWidth: 1280,
          margin: '32px auto 0',
          paddingTop: 20,
          borderTop: '1px solid rgba(107,66,38,0.08)',
          fontSize: 12,
          color: 'var(--text-soft)',
        }}
      >
        © {new Date().getFullYear()} Rooted Together, Inc. All rights reserved.
      </div>
    </div>
  );
}
