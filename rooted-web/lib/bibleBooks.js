// "Which Bible book fits how I feel right now?" Plain lookup, no AI and no outside calls.
// Each feeling has a short pick (a quick read) and a deep pick (a longer book to settle into).
// Verses are the King James Version (public domain).

export const FEELINGS = [
  {
    key: 'anxious', label: 'Anxious or worried', sub: 'My mind will not slow down', icon: 'heart',
    short: { book: 'Philippians', chapters: 4, ref: 'Philippians 4:6', verse: 'Be careful for nothing; but in every thing by prayer and supplication with thanksgiving let your requests be made known unto God.', why: 'Paul wrote it from prison, and it is full of joy and calm. It is short enough to read in one sitting.' },
    deep: { book: 'Matthew', chapters: 28, ref: 'Matthew 6:34', verse: 'Take therefore no thought for the morrow: for the morrow shall take thought for the things of itself.', why: 'Start with the Sermon on the Mount (chapters 5 to 7), where Jesus speaks straight to worry and trust.' },
  },
  {
    key: 'hurting', label: 'Hurting or grieving', sub: 'Something is heavy right now', icon: 'hand', care: true,
    short: { book: '1 Peter', chapters: 5, ref: '1 Peter 5:7', verse: 'Casting all your care upon him; for he careth for you.', why: 'A letter to people who were suffering, and it points to a hope that holds when things are hard.' },
    deep: { book: 'Job', chapters: 42, ref: 'Job 19:25', verse: 'For I know that my redeemer liveth, and that he shall stand at the latter day upon the earth.', why: 'The Bible’s book for deep pain. It lets you be honest with God and does not rush to tidy answers.' },
  },
  {
    key: 'tired', label: 'Tired or worn out', sub: 'I have been giving a lot', icon: 'leaf',
    short: { book: 'Galatians', chapters: 6, ref: 'Galatians 6:9', verse: 'And let us not be weary in well doing: for in due season we shall reap, if we faint not.', why: 'A short, strong reminder that you are loved before you do anything, and that the work is not wasted.' },
    deep: { book: 'Isaiah', chapters: 66, ref: 'Isaiah 40:31', verse: 'But they that wait upon the LORD shall renew their strength; they shall mount up with wings as eagles.', why: 'Chapters 40 to 55 are a long, gentle word of comfort for people who have run out of strength.' },
  },
  {
    key: 'lonely', label: 'Lonely or forgotten', sub: 'I want to know I am not alone', icon: 'user',
    short: { book: 'Ruth', chapters: 4, ref: 'Ruth 1:16', verse: 'Whither thou goest, I will go; and where thou lodgest, I will lodge.', why: 'A quiet story of loss, loyalty and being gathered in. Four short chapters.' },
    deep: { book: 'John', chapters: 21, ref: 'John 14:18', verse: 'I will not leave you comfortless: I will come to you.', why: 'It shows Jesus close to people one by one: the woman at the well, Mary, Thomas. Read chapters 14 to 16 first.' },
  },
  {
    key: 'afraid', label: 'Afraid or unsafe', sub: 'I need courage and a steady place', icon: 'hand',
    short: { book: '2 Timothy', chapters: 4, ref: '2 Timothy 1:7', verse: 'For God hath not given us the spirit of fear; but of power, and of love, and of a sound mind.', why: 'Paul’s last letter, written to a young leader who was afraid. Short, warm and brave.' },
    deep: { book: 'Psalms', chapters: 150, ref: 'Psalm 23:4', verse: 'Yea, though I walk through the valley of the shadow of death, I will fear no evil: for thou art with me.', why: 'Prayers written by people who were afraid and said so. Try Psalms 23, 27 and 91 first.' },
  },
  {
    key: 'guilty', label: 'Guilty or ashamed', sub: 'I need forgiveness and a fresh start', icon: 'sunrise',
    short: { book: '1 John', chapters: 5, ref: '1 John 1:9', verse: 'If we confess our sins, he is faithful and just to forgive us our sins, and to cleanse us from all unrighteousness.', why: 'Plain and tender about forgiveness and being sure of God’s love. Five short chapters.' },
    deep: { book: 'Romans', chapters: 16, ref: 'Romans 8:1', verse: 'There is therefore now no condemnation to them which are in Christ Jesus.', why: 'The clearest account of grace in the Bible. Chapter 8 is where many people finally exhale.' },
  },
  {
    key: 'angry', label: 'Angry or bitter', sub: 'I am struggling to let it go', icon: 'heart',
    short: { book: 'James', chapters: 5, ref: 'James 1:19', verse: 'Let every man be swift to hear, slow to speak, slow to wrath.', why: 'Very practical about words, anger and what we do with it. It reads quickly.' },
    deep: { book: 'Proverbs', chapters: 31, ref: 'Proverbs 15:1', verse: 'A soft answer turneth away wrath: but grievous words stir up anger.', why: 'One short saying a day. Good for slowing down and choosing a wiser way to respond.' },
  },
  {
    key: 'lost', label: 'Unsure which way to go', sub: 'I need direction or purpose', icon: 'compass',
    short: { book: 'Ephesians', chapters: 6, ref: 'Ephesians 2:10', verse: 'For we are his workmanship, created in Christ Jesus unto good works, which God hath before ordained that we should walk in them.', why: 'About who you are in Christ and the life prepared for you. Six chapters, easy to read in a week.' },
    deep: { book: 'Proverbs', chapters: 31, ref: 'Proverbs 3:5-6', verse: 'Trust in the LORD with all thine heart; and lean not unto thine own understanding. In all thy ways acknowledge him, and he shall direct thy paths.', why: 'Wisdom for decisions, one chapter a day for a month. Start with chapter 3.' },
  },
  {
    key: 'grateful', label: 'Thankful or joyful', sub: 'I want to say thank you to God', icon: 'sun',
    short: { book: 'Colossians', chapters: 4, ref: 'Colossians 3:15', verse: 'And let the peace of God rule in your hearts, to the which also ye are called in one body; and be ye thankful.', why: 'A short letter that keeps Christ at the center and keeps coming back to thankfulness.' },
    deep: { book: 'Psalms', chapters: 150, ref: 'Psalm 107:1', verse: 'O give thanks unto the LORD, for he is good: for his mercy endureth for ever.', why: 'The Bible’s songbook of praise. Try Psalms 100, 103, 107 and 136.' },
  },
  {
    key: 'new', label: 'New here, or coming back', sub: 'I want a simple place to start', icon: 'sunrise',
    short: { book: 'Mark', chapters: 16, ref: 'Mark 9:24', verse: 'Lord, I believe; help thou mine unbelief.', why: 'The shortest and fastest account of Jesus’ life. It is the classic first book to read.' },
    deep: { book: 'Luke', chapters: 24, ref: 'Luke 15:20', verse: 'But when he was yet a great way off, his father saw him, and had compassion, and ran, and fell on his neck, and kissed him.', why: 'A warm, careful story of Jesus, with the parables of the lost sheep, the lost coin and the lost son.' },
  },
];

export const LENGTHS = [
  { key: 'short', label: 'Something short', sub: 'A few days, one sitting at a time', icon: 'clock' },
  { key: 'deep', label: 'Something to settle into', sub: 'A longer book, a little each day', icon: 'book' },
];

export function pickBook(feelingKey, lengthKey) {
  const f = FEELINGS.find((x) => x.key === feelingKey);
  if (!f) return null;
  const main = f[lengthKey] || f.short;
  const other = lengthKey === 'deep' ? f.short : f.deep;
  return { feeling: f, main, other: other.book === main.book ? null : other };
}
