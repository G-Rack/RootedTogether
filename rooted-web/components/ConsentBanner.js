'use client';

import { useEffect, useState } from 'react';
import { needsConsentChoice, regionKnown, setConsent, OPEN_CONSENT_EVENT } from '@/lib/tracking';

// A small bar at the bottom of the page, shown only to visitors who must be asked first
// (EU/EEA, UK, Switzerland, or a location we cannot tell). Accept and Reject look exactly alike.
// Nothing from Google, Meta or TikTok is switched on until Accept. Everyone else is not interrupted.
// The choice is remembered on this device and can be changed from "Cookie settings" in the footer.
export default function ConsentBanner({ privacyHref = '/privacy' }) {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const open = () => setShow(true);
    const evaluate = () => setShow(needsConsentChoice(true));
    window.addEventListener(OPEN_CONSENT_EVENT, open);
    window.addEventListener('rt-region-ready', evaluate);
    // First visit: wait briefly for the region check so people outside the UK/EEA never see the bar.
    let timer;
    if (regionKnown()) evaluate();
    else timer = setTimeout(evaluate, 2000);
    return () => {
      window.removeEventListener(OPEN_CONSENT_EVENT, open);
      window.removeEventListener('rt-region-ready', evaluate);
      if (timer) clearTimeout(timer);
    };
  }, []);

  if (!show) return null;
  const choose = (granted) => {
    setConsent(granted);
    setShow(false);
  };
  const btn = {
    padding: '10px 22px', borderRadius: 999, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
    background: '#6B4226', color: '#fff', border: '1.5px solid #6B4226', minWidth: 96,
  };

  return (
    <div
      role="dialog"
      aria-label="Cookie choices"
      style={{
        position: 'fixed', left: 12, right: 12, bottom: 12, zIndex: 9999, maxWidth: 720, margin: '0 auto',
        background: '#FBF6EF', color: '#2E1B10', border: '1px solid #EADBC8', borderRadius: 18,
        boxShadow: '0 12px 36px rgba(46,27,16,0.22)', padding: '16px 18px',
        display: 'flex', flexWrap: 'wrap', gap: 14, alignItems: 'center', justifyContent: 'space-between',
      }}
    >
      <p style={{ margin: 0, flex: '1 1 320px', fontSize: 14, lineHeight: 1.55, color: '#6F5846' }}>
        We use cookies and similar technology from Google, Meta and TikTok to measure how our adverts perform. Nothing is switched on unless you accept, and the website works the same either way.{' '}
        <a href={privacyHref} style={{ color: '#6B4226', textDecoration: 'underline' }}>Privacy Policy</a>
      </p>
      <div style={{ display: 'flex', gap: 8 }}>
        <button type="button" onClick={() => choose(false)} style={btn}>Reject</button>
        <button type="button" onClick={() => choose(true)} style={btn}>Accept</button>
      </div>
    </div>
  );
}
