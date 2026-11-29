export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  handle: string;
  url: string;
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
    'Independent B2C consumer technology studio building thoughtful, privacy-respecting apps for real everyday problems.',
  activeFocusSummary:
    'Tinku Math is our sole active shipping focus today. Upcoming and exploratory tools stay openly documented on our studio bench until they earn full craft.',
  operatorLine: 'Operated by Stringus, based in the UAE.',
  contacts: {
    primary: 'hello@stringus.com',
    tinku: 'tinku@stringus.com',
  },
  nav: [
    { label: 'Products', href: '/products' },
    { label: 'Tinku Math', href: '/products/tinku' },
    { label: 'About', href: '/about' },
    { label: 'Founder', href: '/founder' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavLink[],
  secondaryNav: [
    { label: 'Privacy Commitment', href: '/privacy' },
    { label: 'Tinku Math Policy', href: 'https://tinku.stringus.com/privacy.html' },
  ] satisfies NavLink[],
  founder: {
    name: 'Shanmuganand Kanniappan',
    role: 'Founder & Software Architect',
    origin: 'Chennai, India',
    location: 'Dubai, UAE',
    quote: 'Our Contribution to the Society should be significant!',
    bio: 'A software architect by trade and short-film storyteller at heart, Shanmuganand founded Stringus to craft calm, honest consumer apps that solve tangible everyday needs without surrendering user trust.',
    focus: ['B2C Consumer Apps', 'Software Architecture', 'Generative AI', 'Short Filmmaking'],
    socials: [
      {
        platform: 'GitHub',
        handle: 'ShanmuganandK',
        url: 'https://github.com/ShanmuganandK',
      },
      {
        platform: 'LinkedIn',
        handle: 'shanmuganand-profile',
        url: 'https://www.linkedin.com/in/shanmuganand-profile/',
      },
      {
        platform: 'X',
        handle: '@TinkuShanmu',
        url: 'https://x.com/TinkuShanmu',
      },
      {
        platform: 'Instagram',
        handle: '@tinku.shanmu',
        url: 'https://www.instagram.com/tinku.shanmu/',
      },
    ] satisfies SocialLink[],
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
      id: 'founder',
      label: 'Say hello to Shan',
      prompt: 'Hi Shan, I wanted to connect regarding Stringus and your work.',
      recommendedMailbox: 'hello',
    },
  ] satisfies ConversationTopic[],
} as const;
