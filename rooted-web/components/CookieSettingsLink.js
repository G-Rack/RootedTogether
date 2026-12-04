'use client';

import { openCookieSettings } from '@/lib/tracking';

// "Cookie settings" in the footer: opens the cookie choices again so the visitor can change their mind.
export default function CookieSettingsLink({ style }) {
  return (
    <button
      type="button"
      onClick={openCookieSettings}
      style={{ background: 'none', border: 0, padding: 0, cursor: 'pointer', font: 'inherit', color: 'inherit', textAlign: 'left', ...style }}
    >
      Cookie settings
    </button>
  );
}
