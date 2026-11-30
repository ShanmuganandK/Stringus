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
  heroHeadline: 'Stringing people together, without owning their data.',
  tagline:
    'Stringus builds everyday technology that brings people together—putting security first, storing none of what you share, and ensuring every byte remains owned by you, exportable and usable on your own terms.',
  brandMeaning:
    'Stringus means “String Us”—people holding hands together in the digital world. Our solutions are stitched together for everyday life so customers stay connected while owning and exporting every piece of their own data.',
  activeFocusSummary:
    'Tinku Math is our sole active shipping focus today. Upcoming and exploratory tools stay openly documented on our studio bench until they earn full craft.',
  operatorLine: 'Stringus · Based in Dubai, UAE',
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
      'In a world crowded with AI tools, social networks, and cloud form platforms that bring people together only to collect and store what they share, Stringus takes a distinct path. From Dubai, UAE, we stitch together everyday consumer solutions with security first—storing zero customer data on organization servers so every record stays owned, exportable, and usable by you.',
    principle:
      'Bring people together with technology—where security comes first, we store none of your data, and every byte remains yours to export and use.',
    statusNote: 'Independent IT organization · Based in Dubai, UAE',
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
