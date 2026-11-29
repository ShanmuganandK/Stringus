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
  sourceRepo?: string;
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
  repoName: string;
  repoUrl: string;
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
    statusLabel: 'Live Web PWA · Android in Play Review',
    isCurrentFocus: true,
    category: 'Education · Ages 6–8',
    tagline: 'Gentle, offline-first math practice for Grades 1–2.',
    summary:
      'Built around Tinku the elephant, Tinku Math delivers procedurally generated practice with targeted misconception hints, spaced repetition, and a calm PIN-gated Parent Zone.',
    problemStatement:
      'Most kids math apps bury early learners under loud streak timers, banner ads, account walls, and telemetry SDKs while showing red failure screens when a child slips.',
    approach:
      'Tinku Math pairs 27 deterministic procedural question generators with 85 concise misconception-specific hints and 84 parent coaching insights, keeping 100% of progress inside on-device storage with zero network dependency.',
    platforms: ['Web PWA', 'Android (Capacitor 8)'],
    liveUrl: 'https://tinku.stringus.com',
    androidPackage: 'com.stringus.tinku',
    sourceRepo: 'https://github.com/ShanmuganandK/studyapp',
    privacyPosture:
      '100% on-device storage · 0 accounts · 0 ads · 0 trackers · 0 Android OS permissions',
    privacyFacts: [
      { label: 'Accounts & Cloud Sync', value: 'None — 100% localStorage' },
      { label: 'Advertising & Trackers', value: 'Zero SDKs, zero off-origin calls' },
      { label: 'Android Permissions', value: 'Zero OS permissions requested' },
      { label: 'Data Portability', value: 'Parent-triggered JSON export & import' },
    ],
    highlights: [
      '36 ready skills across 27 pure procedural generators (Grades 1–2; Grade 3 planned)',
      '85 misconception-targeted hints and 84 diagnostic parent coaching tips',
      'Non-punitive feedback flow with calm reveal and unscored bonus confidence check',
    ],
    roadmapNext: [
      'Complete Google Play 14-day closed testing and public store rollout',
      'Expand Grade 3 curriculum modules once Grade 1–2 launch stabilizes',
      'Continue refining tactile learning aids and parent backup ergonomics',
    ],
    faqs: [
      {
        question: 'Does Tinku Math require an internet connection or login?',
        answer:
          'No. Once loaded in your browser or installed on Android, Tinku Math runs completely offline with zero user accounts, logins, or cloud servers.',
      },
      {
        question: 'How is Android availability progressing?',
        answer:
          'The Android Capacitor 8 release (com.stringus.tinku) is actively moving through Google Play closed testing and review. The full Web PWA is live today at tinku.stringus.com.',
      },
      {
        question: 'What curriculum does it follow?',
        answer:
          'Grade 1 and Grade 2 fundamentals (36 skills covering counting, place value, addition, subtraction, early multiplication, shapes, measurement, coins, clocks, pictographs, and basic fractions) using region-neutral visuals.',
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
    tagline: 'Calm, instant, offline-first personal notes.',
    summary:
      'A focused personal capture and reference workspace designed for fast startup, instant local search, and full ownership without forced subscriptions or cloud lock-in.',
    problemStatement:
      'Modern note apps increasingly resemble heavy enterprise wikis with slow cold starts, mandatory cloud sign-in, and recurring paywalls just to save plain personal thoughts.',
    approach:
      'Stringus Notes prioritizes sub-second launch, local-first Markdown/text portability, predictable folder/tag organization, and clean typography for daily clarity.',
    platforms: ['Web PWA', 'Android (Planned)'],
    privacyPosture: 'Offline-first design · Local ownership · Zero ad tracking',
    privacyFacts: [
      { label: 'Storage Model', value: 'Local-first device storage' },
      { label: 'Export Format', value: 'Plain readable files (planned)' },
      { label: 'Monetization Noise', value: 'No ads or attention traps' },
    ],
    highlights: [
      'Distraction-free writing and quick capture',
      'Fast local indexing and portable exports',
      'Built for daily clarity instead of bloated workspace sprawl',
    ],
    roadmapNext: [
      'Begin active prototyping after Tinku Math Android launch stabilizes',
      'Design offline search and conflict-safe local backup format',
    ],
    faqs: [
      {
        question: 'When will Stringus Notes start active development?',
        answer:
          'Active focus remains dedicated solely to Tinku Math right now. Stringus Notes is queued as our next upcoming productivity initiative once Tinku clears launch milestones.',
      },
      {
        question: 'Will it lock notes inside a proprietary cloud?',
        answer:
          'No. Local ownership and clean plain-text portability are core design constraints before writing a single screen.',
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
      'Evolving from our Android Kotlin PasswordManagerApp prototype featuring AES-256-GCM local encryption, password expiry tracking, and biometric-gated card-based organization.',
    problemStatement:
      'Many everyday users keep sensitive credentials and reference details scattered in unencrypted notes or rely on subscription clouds they do not want holding personal secrets.',
    approach:
      'Building on the PasswordManagerApp Kotlin foundation (AES-256-GCM encryption, expiry alerts, structured notes, and biometric unlock), any Stringus evolution keeps keys and encrypted vaults strictly on the user’s device.',
    platforms: ['Android (Kotlin Prototype)'],
    sourceRepo: 'https://github.com/ShanmuganandK/PasswordManagerApp',
    privacyPosture: 'Zero-server local encryption (AES-256-GCM) · No cloud card storage',
    privacyFacts: [
      { label: 'Encryption Standard', value: 'AES-256-GCM on device' },
      { label: 'Server Footprint', value: 'Zero backend storage or sync' },
      { label: 'Access Control', value: 'Device lock & biometric gate' },
    ],
    highlights: [
      'AES-256-GCM encryption and biometric unlock architecture',
      'Password expiry monitoring and structured notes',
      'Clean card-based mobile UX without server accounts',
    ],
    roadmapNext: [
      'Evaluate standalone password vs personal reference vault scope against PCI DSS expectations',
      'Keep architecture strictly local-only before committing to a public release track',
    ],
    faqs: [
      {
        question: 'Why does Stringus highlight PCI DSS boundaries here?',
        answer:
          'Storing payment card numbers carries strict security and compliance responsibilities. By keeping the design strictly on-device with zero Stringus backend servers ever touching cardholder data, we maintain clear architectural boundaries before deciding whether card storage remains in scope.',
      },
    ],
    disclosure:
      'Architecture Disclosure: Designed strictly as an on-device, zero-server personal vault to respect PCI DSS boundaries — Stringus never transmits, processes, or stores cardholder data or secrets on backend servers.',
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
    tagline: 'Clean Nifty 50 intraday tracking without brokerage clutter.',
    summary:
      'Inspired by our React Native Nifty_Intraday_Tracker initiative, combining intraday 15-minute price charts, previous-day close references, volume bars, and market-session status in one focused view.',
    problemStatement:
      'Checking intraday movement on the Nifty 50 often means opening heavy brokerage apps packed with order tickets, margin promos, and distracting alerts.',
    approach:
      'A calm, read-only market companion derived from our React Native prototype: 15-minute intraday curves, previous-close reference line, volume context, and live market open/closed indicators.',
    platforms: ['Android / Mobile (React Native Prototype)'],
    sourceRepo: 'https://github.com/ShanmuganandK/Nifty_Intraday_Tracker',
    privacyPosture: 'Read-only market monitoring companion · Informational scope only',
    privacyFacts: [
      { label: 'Brokerage Credentials', value: 'Never requested' },
      { label: 'Scope', value: 'Read-only market visualization' },
      { label: 'Tracking Noise', value: 'Zero ad SDKs or spam alerts' },
    ],
    highlights: [
      '15-minute intraday chart cadence with previous-day close line',
      'Volume bar breakdowns and live market open/closed indicator',
      'Focused single-purpose interface without trading noise',
    ],
    roadmapNext: [
      'Assess reliable public market-data licensing before moving past exploration',
      'Keep strictly informational with zero brokerage execution or financial advice',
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
    tagline: 'Ad-free bring-your-own-playlist streaming player interface.',
    summary:
      'A thoughtful player client focused purely on playback ergonomics, clean EPG/channel navigation, and calm living-room/mobile controls for user-supplied streams.',
    problemStatement:
      'Many IPTV and playlist players feel stuck in cluttered 2010s UI designs stuffed with banner ads, sluggish channel lists, and confusing remote navigation.',
    approach:
      'Design a crisp, fast bring-your-own-playlist player shell focused entirely on legibility, keyboard/remote D-pad ergonomics, and clean EPG browsing.',
    platforms: ['Mobile & TV Interface (Concept)'],
    privacyPosture: 'Player interface only · Zero hosted media · No ad SDKs',
    privacyFacts: [
      { label: 'Media Hosting', value: 'None — user-supplied playlists only' },
      { label: 'Playlist Privacy', value: 'Stored locally on device' },
      { label: 'Ad SDKs', value: 'Zero pre-roll or banner ads' },
    ],
    highlights: [
      'Keyboard, remote, and touch-friendly EPG & channel browsing',
      'Clean visual hierarchy free from clutter or dark patterns',
      'Bring-your-own playlist architecture',
    ],
    roadmapNext: [
      'Remain in concept phase while Tinku Math completes launch',
      'Validate responsive living-room TV and mobile playback controls',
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
    repoName: 'ShanmuganandK/mindcraft-games',
    repoUrl: 'https://github.com/ShanmuganandK/mindcraft-games',
    stack: 'React Native · Expo · TypeScript',
    summary:
      'Multi-game casual platform exploring modular mini-game architecture and consistent mobile interaction patterns.',
  },
  {
    id: 'prime-number-ai',
    name: 'Prime Number AI: The Dimensions Project',
    repoName: 'ShanmuganandK/Primenumber_nueral_network',
    repoUrl: 'https://github.com/ShanmuganandK/Primenumber_nueral_network',
    stack: 'Python · Feature Engineering · Neural Networks',
    summary:
      'Experimental ML research modeling integers as multi-dimensional arithmetic entities (primorial endings, parity densities, digit-sum ratios) to study structural prime footprints.',
  },
];
