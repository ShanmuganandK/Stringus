export interface NavLink {
  label: string;
  href: string;
}

export interface ConversationTopic {
  id: string;
  label: string;
  prompt: string;
  recommendedMailbox: 'hello' | 'tinku';
}

export const SITE = {
  name: 'Stringus',
  domain: 'https://stringus.com',
  heroHeadline: 'Software that connects people without keeping their data.',
  tagline:
    'Stringus builds everyday apps that bring people together, put security first, store none of what you share, and let you export and use every record yourself.',
  brandMeaning:
    'Stringus comes from the phrase "String Us." Picture people each holding the same shared string: connected through simple tools while keeping complete ownership of everything they share and save.',
  activeFocusSummary:
    'Tinku Math is our active product right now. Everything else on the Stringus bench stays in plain sight while it earns full release readiness.',
  contacts: {
    primary: 'hello@stringus.com',
    tinku: 'tinku@stringus.com',
  },
  nav: [
    { label: 'Products', href: '/products' },
    { label: 'Tinku Math', href: '/products/tinku' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavLink[],
  secondaryNav: [
    { label: 'Privacy Commitment', href: '/privacy' },
    { label: 'Tinku Math Policy', href: 'https://tinku.stringus.com/privacy.html' },
  ] satisfies NavLink[],
  ethos: {
    headline: 'Why we call ourselves Stringus',
    description:
      'Plenty of social apps, online forms, and AI platforms connect people by saving everything they type onto company servers. Stringus works the other way around. We build practical software with security first, store zero customer records on organization servers, and make sure every file stays yours to export and reuse anywhere.',
    principle:
      'Bring people together with useful software, put security first, store none of your data, and leave every record exportable in your hands.',
    statusNote: 'Stringus | Independent consumer software',
  },
  topics: [
    {
      id: 'tinku',
      label: 'Question about Tinku Math',
      prompt: 'I would like to ask about Tinku Math (curriculum, parent mode, or feedback).',
      recommendedMailbox: 'tinku',
    },
    {
      id: 'android-beta',
      label: 'Android beta and testing',
      prompt: 'I would like to join or share feedback on the Tinku Math Android closed test.',
      recommendedMailbox: 'tinku',
    },
    {
      id: 'suggest-problem',
      label: 'Suggest an everyday problem',
      prompt: 'Here is a daily problem I think Stringus should look into next:',
      recommendedMailbox: 'hello',
    },
    {
      id: 'upcoming',
      label: 'Ask about bench apps',
      prompt: 'I have a question or idea for one of the upcoming apps on the Stringus bench:',
      recommendedMailbox: 'hello',
    },
    {
      id: 'general',
      label: 'General inquiries',
      prompt: 'Hello Stringus team, I wanted to get in touch about:',
      recommendedMailbox: 'hello',
    },
  ] satisfies ConversationTopic[],
} as const;
