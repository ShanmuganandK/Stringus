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
  location: 'Dubai, UAE',
  tagline:
    'Independent IT and B2C consumer software organization building thoughtful, privacy-respecting apps for real everyday problems.',
  activeFocusSummary:
    'Tinku Math is our sole active shipping focus today. Upcoming and exploratory tools stay openly documented on our studio bench until they earn full craft.',
  operatorLine: 'Stringus · Dubai, UAE',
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
    headline: 'An independent IT organization built for calm, trustworthy software',
    description:
      'Operating from Dubai, UAE, Stringus focuses on B2C consumer software designed around clear utility, device-local privacy, and respectful user experience — without surveillance business models.',
    principle:
      'Build software that solves real everyday problems and respects the person holding the screen.',
    statusNote: 'Independent IT and consumer software organization based in Dubai, UAE.',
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
      label: 'Android beta & testing',
      prompt: 'I would like to join or share feedback on the Tinku Math Android closed test.',
      recommendedMailbox: 'tinku',
    },
    {
      id: 'suggest-problem',
      label: 'Suggest an everyday problem',
      prompt: 'Here is a real everyday problem I think Stringus should explore next:',
      recommendedMailbox: 'hello',
    },
    {
      id: 'upcoming',
      label: 'Ask about studio bench apps',
      prompt: 'I have a question or input on one of the upcoming Stringus bench initiatives:',
      recommendedMailbox: 'hello',
    },
    {
      id: 'general',
      label: 'General & partnership inquiries',
      prompt:
        'I would like to connect with the Stringus team regarding a general or partnership inquiry.',
      recommendedMailbox: 'hello',
    },
  ] satisfies ConversationTopic[],
} as const;
