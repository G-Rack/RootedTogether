'use client';

import { useEffect, useRef, useState } from 'react';
import { track as trackSite } from '@/lib/analytics';
import { trackStoreClick } from '@/lib/tracking';
import { FEELINGS, LENGTHS, pickBook } from '@/lib/bibleBooks';
import AdvisorIcon from './AdvisorIcon';
import styles from './advisor.module.css';

// "Which Bible book fits how I feel right now?" A separate short guide on /advisor:
// how are you feeling, how much to read, then one book with a verse and a reason.
// Nothing is stored and nothing typed is sent anywhere; only the step names are counted.

// "Read" opens /get-app, which sends an iPhone to the App Store, an Android phone to Google Play
// (with the ad tags as the install referrer) and a computer to a page with a QR code.
const APP_LINK = '/get-app';
const openApp = (book) => {
  trackSite('advisor_book_read', { props: { book } });
  trackStoreClick('get_app', 'bible_book');
};

export default function BibleBookGuide({ onExit, onCourses }) {
  const [step, setStep] = useState('feel'); // feel -> length -> result
  const [feeling, setFeeling] = useState(null);
  const [length, setLength] = useState(null);
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
    try { window.scrollTo({ top: 0 }); } catch { /* ignore */ }
  }, [step]);

  const chooseFeeling = (key) => {
    setFeeling(key);
    trackSite('advisor_book_feeling', { props: { feeling: key } });
    setStep('length');
  };
  const chooseLength = (key) => {
    setLength(key);
    const r = pickBook(feeling, key);
    trackSite('advisor_book_result', { props: { feeling, book: r?.main.book } });
    setStep('result');
  };
  const goBack = () => {
    if (step === 'result') setStep('length');
    else if (step === 'length') setStep('feel');
    else onExit();
  };
  const again = () => { setFeeling(null); setLength(null); setStep('feel'); };

  const result = step === 'result' ? pickBook(feeling, length) : null;
  const stepNo = step === 'feel' ? 0 : step === 'length' ? 1 : 2;

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <div className={styles.topbar}>
          <button type="button" className={styles.iconBtn} onClick={goBack} aria-label="Back"><AdvisorIcon name="back" size={26} /></button>
          <div className={styles.segments} role="progressbar" aria-label="Progress" aria-valuemin={0} aria-valuemax={3} aria-valuenow={stepNo + 1}>
            {[0, 1, 2].map((i) => <div key={i} className={`${styles.segment} ${i <= stepNo ? styles.segmentOn : ''}`} />)}
          </div>
          <div className={styles.sideGap} />
        </div>

        {step === 'feel' && (
          <>
            <h1 ref={headingRef} tabIndex={-1} className={styles.h1} id="bb-feel">How are you feeling right now?</h1>
            <p className={styles.sub}>Pick the one that is closest. We will suggest a book of the Bible to read.</p>
            <div className={styles.options} role="group" aria-labelledby="bb-feel">
              {FEELINGS.map((f) => (
                <button
                  key={f.key}
                  type="button"
                  className={styles.opt}
                  onClick={() => chooseFeeling(f.key)}
                  {...(f.care ? { 'data-track': 'off' } : { 'data-track-label': `bible book feeling: ${f.key}` })}
                >
                  <span className={styles.optIcon}><AdvisorIcon name={f.icon} /></span>
                  <span className={styles.optText}>
                    <span className={styles.optLabel}>{f.label}</span>
                    <span className={styles.optSub}>{f.sub}</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'length' && (
          <>
            <h1 ref={headingRef} tabIndex={-1} className={styles.h1} id="bb-len">How much would you like to read?</h1>
            <p className={styles.sub}>Pick the one that fits your week.</p>
            <div className={styles.options} role="group" aria-labelledby="bb-len">
              {LENGTHS.map((l) => (
                <button key={l.key} type="button" className={styles.opt} onClick={() => chooseLength(l.key)}
                  {...(feeling === 'hurting' ? { 'data-track': 'off' } : { 'data-track-label': `bible book length: ${l.key}` })}>
                  <span className={styles.optIcon}><AdvisorIcon name={l.icon} /></span>
                  <span className={styles.optText}>
                    <span className={styles.optLabel}>{l.label}</span>
                    <span className={styles.optSub}>{l.sub}</span>
                  </span>
                </button>
              ))}
            </div>
          </>
        )}

        {step === 'result' && result && (
          <>
            <h1 ref={headingRef} tabIndex={-1} className={styles.h1}>Try the book of {result.main.book}</h1>
            <p className={styles.sub}>For when you feel {result.feeling.label.toLowerCase()}.</p>

            <div className={styles.card}>
              <div className={styles.pickLabel}><AdvisorIcon name="book" size={16} /> Your book &middot; {result.main.chapters} {result.main.chapters === 1 ? 'chapter' : 'chapters'}</div>
              <h2 className={styles.h2}>{result.main.book}</h2>
              <p className={styles.verse} style={{ margin: '10px 0' }}>&ldquo;{result.main.verse}&rdquo; {result.main.ref} (KJV)</p>
              <p className={styles.why}>{result.main.why}</p>
              <a
                href={APP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.primary}
                onClick={() => openApp(result.main.book)}
              >
                Read {result.main.book} free in the app
              </a>
              <p className={styles.small} style={{ margin: '10px 0 0', textAlign: 'center' }}>Free on iPhone and Android. Opens the App Store or Google Play.</p>
            </div>

            {result.feeling.care && (
              <div className={styles.note} style={{ marginTop: 16 }}>
                <p style={{ margin: '0 0 8px' }}><strong>If you are in danger or thinking about harming yourself, please contact your local emergency services now.</strong></p>
                <p style={{ margin: 0 }}>You can find a free helpline at <a href="https://findahelpline.com" target="_blank" rel="noreferrer" className={styles.inlineLink}>findahelpline.com</a>. Please also talk today with someone you trust.</p>
              </div>
            )}

            {result.other && (
              <div className={styles.card} style={{ marginTop: 16 }}>
                <div className={styles.pickLabel}>{length === 'deep' ? 'Or something shorter' : 'Or something longer'}</div>
                <h2 className={styles.h2} style={{ fontSize: 20 }}>{result.other.book}</h2>
                <p className={styles.why} style={{ margin: '0 0 12px' }}>{result.other.why}</p>
                <a href={APP_LINK} target="_blank" rel="noopener noreferrer" className={styles.secondary}
                  onClick={() => openApp(result.other.book)}>
                  Read {result.other.book} in the app
                </a>
              </div>
            )}

            <div className={styles.stack}>
              <button type="button" className={styles.secondary} onClick={onCourses}>Find a course for where I am</button>
              <button type="button" className={styles.linkBtn} onClick={again}>Start again</button>
            </div>
            <p className={styles.small} style={{ marginTop: 8 }}>Scripture is from the King James Version.</p>
          </>
        )}
      </div>
    </div>
  );
}
