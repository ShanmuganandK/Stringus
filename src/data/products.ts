export type ProductStatus = 'live' | 'upcoming' | 'exploration' | 'concept';

export interface PrivacyFact {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  slug: string;
  route: string;
  name: string;
  status: ProductStatus;
  statusLabel: string;
  isCurrentFocus: boolean;
  category: string;
  tagline: string;
  summary: string;
  problemStatement: string;
  approach: string;
  platforms: string[];
  liveUrl?: string;
  androidPackage?: string;
  privacyPosture: string;
  privacyFacts: PrivacyFact[];
  highlights: string[];
  roadmapNext: string[];
  faqs: ProductFaq[];
  disclosure?: string;
}

export interface LabExperiment {
  id: string;
  name: string;
  stage: string;
  stack: string;
  summary: string;
}

export const PRODUCTS: Product[] = [
  {
    id: 'tinku',
    slug: 'tinku',
    route: '/products/tinku',
    name: 'Tinku Math',
    status: 'live',
    statusLabel: 'Live Web PWA | Android in Play Review',
    isCurrentFocus: true,
    category: 'Education | Ages 6 to 8',
    tagline: 'Offline-first math practice for Grades 1 and 2.',
    summary:
      'Built around Tinku the elephant, Tinku Math gives children steady practice with targeted hints, spaced review, and a quiet PIN-protected Parent Zone.',
    problemStatement:
      'Most math apps for young kids pack in streak timers, banner ads, mandatory sign-ups, and tracking SDKs, then flash harsh red error screens when a child misses a question.',
    approach:
      'Tinku Math pairs 27 question generators with 85 short hints tailored to common mistakes and 84 parent coaching notes. Progress stays in local device storage with zero network calls.',
    platforms: ['Web PWA', 'Android (Capacitor 8)'],
    liveUrl: 'https://tinku.stringus.com',
    androidPackage: 'com.stringus.tinku',
    privacyPosture: 'On-device storage | 0 accounts | 0 ads | 0 trackers | 0 Android permissions',
    privacyFacts: [
      { label: 'Accounts & Cloud Sync', value: 'None. Saved only in localStorage on your device.' },
      { label: 'Advertising & Trackers', value: 'Zero tracking SDKs and zero off-origin requests.' },
      { label: 'Android Permissions', value: 'Zero OS permissions requested.' },
      { label: 'Data Portability', value: 'Export or import your full progress as JSON anytime.' },
    ],
    highlights: [
      '36 ready skills across 27 question generators (Grades 1 and 2 live, Grade 3 planned)',
      '85 short hints aimed at specific mistakes and 84 parent coaching notes',
      'Calm answer reveals and an unscored bonus question instead of harsh failure screens',
    ],
    roadmapNext: [
      'Finish Google Play 14-day closed testing and roll out publicly',
      'Add Grade 3 lessons once the Grades 1 and 2 launch settles',
      'Keep improving tactile math visuals and backup import tools',
    ],
    faqs: [
      {
        question: 'Does Tinku Math need an internet connection or login?',
        answer:
          'No. Once loaded in your browser or installed on Android, Tinku Math works completely offline with no accounts, logins, or cloud servers.',
      },
      {
        question: 'When will the Android app be public?',
        answer:
          'The Android Capacitor 8 release (com.stringus.tinku) is currently moving through Google Play closed testing and review. You can use the full Web PWA today at tinku.stringus.com.',
      },
      {
        question: 'What topics does it cover?',
        answer:
          'Grades 1 and 2 math across 36 skills: counting, place value, addition, subtraction, early multiplication, shapes, measurement, coins, clocks, pictographs, and basic fractions using region-neutral visuals.',
      },
    ],
  },
  {
    id: 'notes',
    slug: 'notes',
    route: '/products/notes',
    name: 'Stringus Notes',
    status: 'upcoming',
    statusLabel: 'Upcoming',
    isCurrentFocus: false,
    category: 'Personal Productivity',
    tagline: 'Quick, offline personal notes you actually own.',
    summary:
      'A fast writing and reference app built for quick startup, local search, and plain file ownership without forced cloud accounts or subscriptions.',
    problemStatement:
      'Many note apps have grown into slow workspaces that demand a cloud login and recurring payments just to save a grocery list or a quick idea.',
    approach:
      'Stringus Notes opens quickly, keeps notes in plain local storage, searches instantly offline, and exports cleanly whenever you want to move them.',
    platforms: ['Web PWA', 'Android (Planned)'],
    privacyPosture: 'Offline first | Local file ownership | Zero ad trackers',
    privacyFacts: [
      { label: 'Storage Model', value: 'Local-first device storage' },
      { label: 'Export Format', value: 'Plain readable files (planned)' },
      { label: 'Monetization Noise', value: 'No ads or attention traps' },
    ],
    highlights: [
      'Fast capture without workspace bloat',
      'Instant local search across notes',
      'Clean plain-text and Markdown export owned by you',
    ],
    roadmapNext: [
      'Begin active prototyping after Tinku Math Android launch settles',
      'Design offline search and a reliable local backup format',
    ],
    faqs: [
      {
        question: 'When will Stringus Notes start active development?',
        answer:
          'Active work stays dedicated to Tinku Math right now. Stringus Notes is queued next once Tinku clears its launch milestones.',
      },
      {
        question: 'Will it lock notes inside a proprietary cloud?',
        answer:
          'No. Local ownership and plain-text portability are firm design rules before we build a single screen.',
      },
    ],
  },
  {
    id: 'vault',
    slug: 'vault',
    route: '/products/vault',
    name: 'Manage Cards / Personal Vault',
    status: 'exploration',
    statusLabel: 'In Exploration',
    isCurrentFocus: false,
    category: 'Personal Security',
    tagline: 'On-device encrypted password and card reference vault.',
    summary:
      'Evolving from an internal Android Kotlin security prototype using AES-256-GCM local encryption, password expiry reminders, and biometric unlock.',
    problemStatement:
      'People often save sensitive logins and card notes inside unencrypted phone memos or hand them over to cloud vaults they would rather not trust.',
    approach:
      'Keys and encrypted vaults stay strictly on your own phone using AES-256-GCM local encryption and device biometrics. Stringus servers never receive or hold a single secret.',
    platforms: ['Android (Kotlin Prototype)'],
    privacyPosture: 'On-device AES-256-GCM encryption | Zero server storage',
    privacyFacts: [
      { label: 'Encryption Standard', value: 'AES-256-GCM on device' },
      { label: 'Server Footprint', value: 'Zero backend storage or sync' },
      { label: 'Access Control', value: 'Device lock and biometric gate' },
    ],
    highlights: [
      'AES-256-GCM encryption and biometric unlock architecture',
      'Password expiry monitoring and structured notes',
      'Clean card-based mobile UX without server accounts',
    ],
    roadmapNext: [
      'Evaluate standalone password vs personal reference vault scope against PCI DSS expectations',
      'Keep the architecture strictly local-only before committing to a public release',
    ],
    faqs: [
      {
        question: 'Why does Stringus highlight PCI DSS boundaries here?',
        answer:
          'Storing payment card numbers carries strict security and compliance rules. By keeping the design strictly on-device with zero Stringus backend servers ever touching cardholder data, we keep clear architectural boundaries before deciding whether card storage remains in scope.',
      },
    ],
    disclosure:
      'Architecture Disclosure: Designed strictly as an on-device, zero-server personal vault to respect PCI DSS boundaries. Stringus never transmits, processes, or stores cardholder data or secrets on backend servers.',
  },
  {
    id: 'nifty-tracker',
    slug: 'nifty-tracker',
    route: '/products/nifty-tracker',
    name: 'Nifty 50 Intraday Tracker',
    status: 'exploration',
    statusLabel: 'In Exploration',
    isCurrentFocus: false,
    category: 'Market Companion',
    tagline: 'Focused Nifty 50 intraday charts without brokerage clutter.',
    summary:
      'Derived from an internal React Native market-companion prototype combining 15-minute intraday charts, previous close lines, volume bars, and market-session status in one clear screen.',
    problemStatement:
      'Checking where the Nifty 50 stands during the day usually means opening heavy brokerage apps packed with order tickets, margin prompts, and constant popups.',
    approach:
      'A calm, read-only companion built around 15-minute price curves, yesterday’s closing level, volume bars, and live market open or closed status.',
    platforms: ['Android / Mobile (React Native Prototype)'],
    privacyPosture: 'Read-only market view | Zero brokerage credentials needed',
    privacyFacts: [
      { label: 'Brokerage Credentials', value: 'Never requested' },
      { label: 'Scope', value: 'Read-only market visualization' },
      { label: 'Tracking Noise', value: 'Zero ad SDKs or spam alerts' },
    ],
    highlights: [
      '15-minute intraday chart cadence with previous-day close line',
      'Volume bar breakdowns and live market open or closed indicator',
      'Focused single-purpose interface without trading noise',
    ],
    roadmapNext: [
      'Assess reliable public market-data licensing before moving past exploration',
      'Keep strictly informational with zero order execution or financial advice',
    ],
    faqs: [
      {
        question: 'Is this a stock-trading or advisory app?',
        answer:
          'No. It is an exploratory read-only intraday chart companion without order execution, brokerage login, or investment advice.',
      },
    ],
  },
  {
    id: 'stream-interface',
    slug: 'stream-interface',
    route: '/products/stream-interface',
    name: 'Stream Interface',
    status: 'concept',
    statusLabel: 'Concept / Lab',
    isCurrentFocus: false,
    category: 'Media Player UI',
    tagline: 'Clean player interface for your own playlists, with zero ads.',
    summary:
      'A media player shell focused on readable guide browsing, smooth remote and touch controls, and uncluttered playback for streams you supply yourself.',
    problemStatement:
      'Many IPTV and playlist players feel stuck in dated interfaces buried under banner ads, sluggish channel lists, and clumsy remote navigation.',
    approach:
      'Build a crisp, fast bring-your-own-playlist player interface focused purely on typography, channel guide layout, and comfortable TV remote and touch controls.',
    platforms: ['Mobile & TV Interface (Concept)'],
    privacyPosture: 'Player interface only | Zero hosted media | Zero ad SDKs',
    privacyFacts: [
      { label: 'Media Hosting', value: 'None. Uses only playlists you supply yourself.' },
      { label: 'Playlist Privacy', value: 'Stored locally on your device' },
      { label: 'Ad SDKs', value: 'Zero pre-roll or banner ads' },
    ],
    highlights: [
      'Keyboard, TV remote, and touch-friendly channel guide browsing',
      'Clear visual hierarchy free from dark patterns',
      'Bring-your-own playlist architecture',
    ],
    roadmapNext: [
      'Stay in concept stage while Tinku Math completes launch',
      'Validate responsive TV and mobile playback controls',
    ],
    faqs: [
      {
        question: 'Does Stream Interface include channels, TV streams, or movies?',
        answer:
          'No. Stringus builds the playback and navigation interface only. Users bring their own legal stream sources or local playlists; Stringus never hosts or supplies content.',
      },
    ],
    disclosure:
      'Interface-Only Boundary: Stringus builds the playback and navigation interface only. Stringus does not host, supply, curate, or distribute any media streams or video content.',
  },
];

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    id: 'mindcraft-games',
    name: 'Mindcraft Games',
    stage: 'Internal R&D Exploration',
    stack: 'React Native | Expo | TypeScript',
    summary:
      'Multi-game casual platform testing modular mini-game design and steady mobile touch controls.',
  },
  {
    id: 'prime-number-ai',
    name: 'Prime Number AI: The Dimensions Project',
    stage: 'Internal R&D Exploration',
    stack: 'Python | Feature Engineering | Neural Networks',
    summary:
      'Experimental ML research modeling integers as multi-dimensional arithmetic entities to inspect structural prime patterns.',
  },
];
