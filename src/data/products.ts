export type ProductStatus = 'live' | 'upcoming' | 'exploration' | 'concept';

export interface Product {
  id: string;
  slug: string;
  route: string;
  name: string;
  status: ProductStatus;
  statusLabel: string;
  category: string;
  tagline: string;
  summary: string;
  platforms: string[];
  liveUrl?: string;
  androidPackage?: string;
  sourceRepo?: string;
  privacyPosture: string;
  highlights: string[];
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
    category: 'Education · Ages 6–8',
    tagline: 'Gentle, offline-first math practice for Grades 1–2.',
    summary:
      'Built around Tinku the elephant, Tinku Math delivers procedurally generated practice with targeted misconception hints, spaced repetition, and a calm PIN-gated Parent Zone.',
    platforms: ['Web PWA', 'Android (Capacitor 8)'],
    liveUrl: 'https://tinku.stringus.com',
    androidPackage: 'com.stringus.tinku',
    sourceRepo: 'https://github.com/ShanmuganandK/studyapp',
    privacyPosture: '100% on-device storage · 0 accounts · 0 ads · 0 trackers · 0 Android OS permissions',
    highlights: [
      '36 ready skills across 27 pure procedural generators (Grades 1–2; Grade 3 planned)',
      '85 misconception-targeted hints and 84 parent coaching insights',
      'Local JSON backup export/import without cloud sync',
    ],
  },
  {
    id: 'notes',
    slug: 'notes',
    route: '/products/notes',
    name: 'Stringus Notes',
    status: 'upcoming',
    statusLabel: 'Upcoming',
    category: 'Personal Productivity',
    tagline: 'Calm, instant, offline-first personal notes.',
    summary:
      'A focused personal capture and reference workspace designed for fast startup, instant local search, and full ownership without forced subscriptions or cloud lock-in.',
    platforms: ['Web PWA', 'Android (Planned)'],
    privacyPosture: 'Offline-first design · Local ownership · Zero ad tracking',
    highlights: [
      'Distraction-free writing and quick capture',
      'Fast local indexing and portable exports',
      'Built for daily clarity instead of bloated workspace sprawl',
    ],
  },
  {
    id: 'vault',
    slug: 'vault',
    route: '/products/vault',
    name: 'Manage Cards / Personal Vault',
    status: 'exploration',
    statusLabel: 'In Exploration',
    category: 'Personal Security',
    tagline: 'On-device encrypted password and card reference vault.',
    summary:
      'Evolving from our Android Kotlin PasswordManagerApp prototype featuring AES-256-GCM local encryption, password expiry tracking, and biometric-gated card-based organization.',
    platforms: ['Android (Kotlin Prototype)'],
    sourceRepo: 'https://github.com/ShanmuganandK/PasswordManagerApp',
    privacyPosture: 'Zero-server local encryption (AES-256-GCM) · No cloud card storage',
    highlights: [
      'AES-256-GCM encryption and biometric unlock architecture',
      'Password expiry monitoring and structured notes',
      'Clean card-based mobile UX without server accounts',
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
    category: 'Market Companion',
    tagline: 'Clean Nifty 50 intraday tracking without brokerage clutter.',
    summary:
      'Inspired by our React Native Nifty_Intraday_Tracker initiative, combining intraday 15-minute price charts, previous-day close references, volume bars, and market-session status in one focused view.',
    platforms: ['Android / Mobile (React Native Prototype)'],
    sourceRepo: 'https://github.com/ShanmuganandK/Nifty_Intraday_Tracker',
    privacyPosture: 'Read-only market monitoring companion · Informational scope only',
    highlights: [
      '15-minute intraday chart cadence with previous-day close line',
      'Volume bar breakdowns and live market open/closed indicator',
      'Focused single-purpose interface without trading noise',
    ],
  },
  {
    id: 'stream-interface',
    slug: 'stream-interface',
    route: '/products/stream-interface',
    name: 'Stream Interface',
    status: 'concept',
    statusLabel: 'Concept / Lab',
    category: 'Media Player UI',
    tagline: 'Ad-free bring-your-own-playlist streaming player interface.',
    summary:
      'A thoughtful player client focused purely on playback ergonomics, clean EPG/channel navigation, and calm living-room/mobile controls for user-supplied streams.',
    platforms: ['Mobile & TV Interface (Concept)'],
    privacyPosture: 'Player interface only · Zero hosted media · No ad SDKs',
    highlights: [
      'Keyboard, remote, and touch-friendly EPG & channel browsing',
      'Clean visual hierarchy free from clutter or dark patterns',
      'Bring-your-own playlist architecture',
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
