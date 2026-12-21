// Terms of Service, at rootedtogether.club/terms.
//
// DRAFT FOR LEGAL REVIEW. Written to protect the company, so it is deliberately one-sided
// in several places (conduct rules, removal, fees, liability). Have a lawyer read it before
// you rely on it, especially the Community Standards (religious-conduct) section, the
// liability cap, the class-action waiver and the creator payout clauses, because what is
// enforceable depends on where you and your members are. Update LAST_UPDATED when it changes.

export const metadata = {
  title: 'Terms of Service | Rooted Together',
  description: 'The terms that apply when you use Rooted Together as a member or a creator.',
};

const LAST_UPDATED = 'November 5, 2026';
const CONTACT = 'admin@rootedtogether.club';

const SECTIONS = [
  {
    title: '1. About these terms',
    body: [
      'These Terms of Service ("Terms") are an agreement between you and Rooted Together, Inc. ("Rooted Together", "we", "us"). They apply to our website at rootedtogether.club, our creator onboarding site, our mobile app and everything we offer through them (together, the "Service").',
      'By creating an account, buying something, publishing something or simply using the Service, you agree to these Terms and to our Community Standards in section 3. If you do not agree, do not use the Service.',
    ],
  },
  {
    title: '2. Who can use Rooted Together',
    body: [
      'You must be at least 18 years old, or the age of majority where you live if that is higher, to create an account. Creator accounts (Spiritual Mothers, pastors, leaders, churches and ministries) must be opened by an adult with the authority to act for the person or organisation they represent.',
      'You must give accurate information, keep it up to date, and keep your password private. You are responsible for everything that happens under your account. Tell us straight away at ' + CONTACT + ' if you think someone else has used it. One person or organisation may hold one account unless we agree otherwise in writing.',
    ],
  },
  {
    title: '3. Community Standards and Christian conduct',
    body: [
      'Rooted Together is a Christian community. Everyone who joins, whether a seeker, a creator or a visitor, agrees to take part in a way that is consistent with Christian faith and character as we understand and apply it. That includes, without limit:',
    ],
    list: [
      'Treating others with love, honesty, patience, humility and respect, including people who see things differently.',
      'Not mocking, blaspheming or attacking the Christian faith, Jesus Christ, the Bible, or other members for their faith.',
      'Not teaching, promoting or selling teaching that contradicts the core beliefs of historic Christianity, or presenting such teaching as Christian.',
      'Not engaging in or promoting sexual immorality, occult practices, witchcraft, divination, or other conduct that we judge to be contrary to Christian values.',
      'Not harassing, bullying, shaming, deceiving, exploiting or manipulating anyone, and never using spiritual authority to pressure or control people.',
      'Not using the Service to spread hatred, violence, scams, false prophecy for profit, or content that is sexually explicit.',
    ],
    after: [
      'We decide, in our sole and final discretion and acting in good faith, whether conduct or content meets these standards. Our decision does not depend on any other organisation, denomination or court. We may update the Community Standards at any time, and the version on this page applies.',
      'If you do not follow and abide by these standards, we may warn you, remove content, restrict features, suspend your account, or remove you from Rooted Together permanently, with or without notice, as set out in section 11.',
    ],
  },
  {
    title: '4. What you must not do',
    body: ['In addition to the Community Standards, you must not:'],
    list: [
      'Break any law, or help anyone else to.',
      'Impersonate another person, church or ministry, or claim credentials, ordination, qualifications or affiliations you do not have.',
      'Upload malware, scrape or copy the Service at scale, probe it for weaknesses, or interfere with how it works.',
      'Collect other people’s personal information without their consent, or contact members for purposes unrelated to the Service.',
      'Take conversations, payments or customers off the Service to avoid our fees on a sale that started on the Service.',
      'Create accounts to dodge a removal or a ban, or share an account.',
      'Pay for or receive payment for reviews, referrals or sign-ups through fake accounts or any other form of fraud.',
    ],
  },
  {
    title: '5. Creators: membership, fees and payouts',
    body: [
      'Membership fee. A creator account requires a one-time membership fee, currently US$49, paid before the account is created. The fee is non-refundable once your account has been created, except where the law requires otherwise or where we choose to refund it. It is for access to the Service and does not guarantee any level of sales or earnings. Creators who join by personal invitation may have the fee waived.',
      'Platform fee. We keep a platform fee from each sale you make through the Service, currently 10% of the sale price. Stripe’s card-processing fee (typically 2.9% plus US$0.30 per sale) is deducted from each sale in addition to our platform fee. Creators who join by personal invitation receive Creator Pro at no charge and pay the Creator Pro platform fee of 5% plus Stripe’s card-processing fee on each sale. Paid items must be priced at US$5.00 or more, and free items are allowed. We may change our fees at any time for future sales, and the fee shown at the time of a sale is the one that applies.',
      'Creator Pro. Creator Pro is an optional annual membership, currently US$39 per year on top of the one-time US$49 creator membership (US$88 in total for the first year if you join as a Creator Pro). It renews automatically every year at the then-current price until you cancel. You can cancel at any time using the billing link in your Stripe receipt; your Creator Pro access continues until the end of the period you have paid for, and we do not give partial refunds for the unused part of a year unless the law requires otherwise. If a renewal payment fails and is not resolved, your Creator Pro access may end. Creators who join by personal invitation may be given Creator Pro at no charge, with no subscription. While you are a Creator Pro member our platform fee is 5% of the sale price instead of 10%, and Stripe’s card-processing fee is deducted from each sale in the same way. Creator Pro also includes a Rooted Pro badge, priority placement on the marketplace, access to the Creator Academy and access to a private members’ community. It does not guarantee any level of sales or earnings. We may change what Creator Pro includes, and its price for future purchasers, at any time. Content you post in the members’ community is Your Content under these Terms and must follow the Community Standards; we may hide or remove it.',
      'Payouts. Payments are processed by Stripe. To receive money you must complete Stripe’s onboarding and accept Stripe’s terms. We do not hold your funds, we are not a bank, and we are not responsible for Stripe’s delays, holds, fees, verification decisions or account actions. You are responsible for the accuracy of your bank and identity details.',
      'Refunds, chargebacks and fraud. If a sale is refunded, disputed, charged back or found to involve fraud or a breach of these Terms, we may reverse or deduct the amount (and any related fees or penalties) from your balance or future payouts, and you agree to repay any shortfall. Stripe does not return its card-processing fee when a sale is refunded, so on a refund that fee is not returned to you (we return our own platform fee on the refunded amount). If a sale is disputed, Stripe charges a dispute fee (currently US$15 per dispute). We currently cover that fee ourselves, but we may deduct it from your balance or future payouts if the dispute results from your breach of these Terms, fraud, or repeated disputes on your sales. We may delay or withhold payouts while we investigate suspected fraud or a breach, to the extent the law allows.',
      'Taxes. You are solely responsible for reporting and paying any taxes on what you earn. We do not give tax advice.',
      'Independent creators. Creators are independent. You are not our employee, agent, partner or franchisee, and we do not endorse, supervise or guarantee any creator, offering or result.',
    ],
  },
  {
    title: '6. Your content and what you sell',
    body: [
      'You keep ownership of the courses, ebooks, routines, posts, photos, messages and other material you upload ("Your Content"). You give Rooted Together a worldwide, royalty-free, non-exclusive licence to host, store, display, reproduce, adapt, promote and distribute Your Content on and in connection with the Service, including in the app, in marketplace listings and in our marketing, for as long as it is on the Service and for a reasonable time afterwards for backups and legal reasons.',
      'You promise that you own Your Content or have every right to use it, that it does not infringe anyone’s rights, and that it is accurate and not misleading. You are responsible for it. We may review, edit, hide or remove any content at any time, but we are not required to monitor the Service.',
      'You are responsible for your own offerings, descriptions, prices, delivery and customer care. Your buyers are your responsibility, and you must honour what you sell.',
    ],
  },
  {
    title: '7. Buying, prayer requests and 1:1 calls',
    body: [
      'Purchases (including courses, ebooks, routines, prayer and meditation requests and 1:1 call bookings) are paid for at checkout through Stripe at the price shown. By paying, you ask for immediate access and agree that digital content cannot be returned once delivered.',
      'Unless the law requires otherwise, all sales are final. If something goes wrong, contact the creator first, and then us at ' + CONTACT + '. We may, but are not obliged to, grant a refund in our discretion.',
      'Free weekly calls for members of a Spiritual Family are a benefit offered by the creator and Rooted Together, may be limited (for example to one call a week of up to 30 minutes), and may be changed or withdrawn at any time.',
    ],
  },
  {
    title: '8. Spiritual guidance is not professional advice',
    body: [
      'Prayer, meditation, mentoring, counselling-style conversations and other spiritual guidance on Rooted Together are offered by independent creators for faith-based support and encouragement. They are not medical, mental-health, legal, financial or other professional advice, and they are not a substitute for a doctor, therapist, lawyer or other qualified professional. We do not verify every creator’s qualifications, and a prayer or a blessing is not a promise of any outcome.',
      'If you or someone else is in danger or in crisis, contact your local emergency number straight away (for example 911 in the United States, or 988 for the Suicide & Crisis Lifeline). Do not rely on the Service in an emergency.',
    ],
  },
  {
    title: '9. Referral program',
    body: [
      'Approved members may earn a share of qualifying net sales from people who sign up in the app using their referral code, under the tiers shown in their dashboard. Referral cuts are worked out on net sales after payment fees, may only begin once the required number of referred people is reached, and are recorded in the Service as a ledger. We decide when and how referral amounts are paid.',
      'We may refuse, reduce, reverse or stop any referral earnings, and close a referral account, if we suspect self-referral, fake accounts, spam, misleading promotion or any breach of these Terms. We may change, pause or end the referral program, its tiers and its rates at any time.',
    ],
  },
  {
    title: '10. Our rights in the Service',
    body: [
      'The Service, including its design, software, name, logo, text and graphics, belongs to Rooted Together or its licensors and is protected by law. You may use it only as these Terms allow. You may not copy, sell, reverse engineer or build a competing service from it.',
      'If you send us feedback or ideas, we may use them freely without paying or crediting you.',
    ],
  },
  {
    title: '11. Suspension and removal',
    body: [
      'We may suspend, restrict or end your account, remove your content, and block you from the Service at any time, with or without notice, if we believe in good faith that you have broken these Terms or the Community Standards, that you have damaged or may damage the community, the Service or another person, or that the law requires it. We may also end any account that has been inactive for a long time.',
      'We are not required to give a warning first, to give a reason, or to follow any particular process. If we remove you for a breach, you are not entitled to a refund of any fee, and we may keep or reverse amounts as described in section 5. You may stop using the Service and close your account at any time from your settings or by contacting us.',
      'Sections that by their nature should survive removal (including sections 5, 6, 8, 10, 11 and 12 to 15) will continue to apply afterwards.',
    ],
  },
  {
    title: '12. Disclaimers',
    body: [
      'The Service is provided "as is" and "as available". To the fullest extent the law allows, we give no warranties of any kind, express or implied, including about quality, accuracy, availability, fitness for a purpose, non-infringement, or the results, income or spiritual outcomes of using the Service. We do not promise that the Service will be uninterrupted, secure or error-free.',
      'Creators and members are responsible for their own words and actions. We are not responsible for what any creator or member says, does, teaches, sells or promises, on or off the Service.',
    ],
  },
  {
    title: '13. Limits on our liability',
    body: [
      'To the fullest extent the law allows, Rooted Together and its officers, directors, employees, contractors and partners will not be liable for any indirect, incidental, special, consequential, exemplary or punitive damages, or for any lost profits, revenue, data, goodwill or opportunity, arising from or related to the Service or these Terms, even if we were told it could happen.',
      'Our total liability to you for all claims relating to the Service or these Terms will not exceed the greater of (a) the amount you paid to us in the 12 months before the claim arose and (b) US$100. Some places do not allow certain limits, so some of this may not apply to you, and nothing in these Terms limits liability that cannot be limited by law.',
    ],
  },
  {
    title: '14. You protect us',
    body: [
      'You agree to defend, indemnify and hold harmless Rooted Together and its officers, directors, employees and partners from any claim, loss, liability, cost or expense (including reasonable legal fees) arising out of Your Content, your offerings and advice, your breach of these Terms or the law, or your use of the Service.',
    ],
  },
  {
    title: '15. Disputes and governing law',
    body: [
      'These Terms are governed by the laws of the jurisdiction in which Rooted Together, Inc. is incorporated, without regard to its conflict-of-law rules. If you have a problem, please write to us at ' + CONTACT + ' first so we can try to settle it informally.',
      'If we cannot settle it, any dispute will be brought only in the courts located in that jurisdiction, and you agree to their jurisdiction and venue. To the extent the law allows, you and we each agree to bring claims only on an individual basis and not as a plaintiff or member of any class, collective or representative action, and you waive any right to a jury trial.',
    ],
  },
  {
    title: '16. Changes',
    body: [
      'We may change these Terms, the Community Standards, our fees and any part of the Service at any time. When a change matters, we will update the date at the top of this page and may notify you by email or in the app. If you keep using the Service after a change takes effect, you accept it. If you do not accept a change, you must stop using the Service.',
    ],
  },
  {
    title: '17. General',
    body: [
      'These Terms (with our Privacy Policy and any other rules we publish for a feature) are the whole agreement between you and us about the Service. If a part is found unenforceable, the rest stays in force. If we do not enforce a right straight away, we have not given it up. You may not transfer your account or rights to anyone else, but we may transfer ours as part of a sale or reorganisation. We are not responsible for delays or failures caused by events outside our reasonable control.',
    ],
  },
  {
    title: '18. Contact',
    body: ['Questions about these Terms? Write to us at ' + CONTACT + '.'],
  },
];

export default function TermsPage() {
  return (
    <div style={{ background: 'var(--cream)' }}>
      <div className="container" style={{ maxWidth: 760, paddingBlock: '56px 96px' }}>
        <h1 className="serif" style={{ fontSize: 34, fontWeight: 700, color: 'var(--brown)', lineHeight: 1.15, margin: 0 }}>
          Terms of Service
        </h1>
        <p className="muted" style={{ fontSize: 13.5, margin: '10px 0 28px' }}>Last updated {LAST_UPDATED}</p>

        <div className="card" style={{ padding: '20px 22px', marginBottom: 32, fontSize: 14.5, lineHeight: 1.65 }}>
          <strong>The short version.</strong> Rooted Together is a Christian community. Be honest, treat people with
          love and respect, and live and serve in a way that is consistent with Christian faith. If you do not, we can
          remove you. Creators pay a one-time membership fee and a platform fee on sales, payments run through Stripe,
          and spiritual guidance here is not professional advice. The full terms below are what actually apply.
        </div>

        {SECTIONS.map((s) => (
          <section key={s.title} style={{ marginBottom: 28 }}>
            <h2 className="serif" style={{ fontSize: 21, fontWeight: 700, color: 'var(--brown)', margin: '0 0 10px' }}>
              {s.title}
            </h2>
            {s.body.map((p, i) => (
              <p key={i} style={{ fontSize: 15, lineHeight: 1.7, margin: '0 0 12px', color: 'var(--text)' }}>{p}</p>
            ))}
            {s.list && (
              <ul style={{ margin: '0 0 12px', paddingLeft: 22 }}>
                {s.list.map((li) => (
                  <li key={li} style={{ fontSize: 15, lineHeight: 1.65, marginBottom: 6 }}>{li}</li>
                ))}
              </ul>
            )}
            {s.after && s.after.map((p, i) => (
              <p key={`a${i}`} style={{ fontSize: 15, lineHeight: 1.7, margin: '0 0 12px' }}>{p}</p>
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
