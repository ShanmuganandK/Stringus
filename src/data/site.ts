export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  platform: string;
  handle: string;
  url: string;
}

export const SITE = {
  name: 'Stringus',
  domain: 'https://stringus.com',
  location: 'Dubai, UAE',
  tagline: 'Independent B2C consumer technology studio building thoughtful, privacy-respecting apps for real everyday problems.',
  operatorLine: 'Operated by Stringus, based in the UAE.',
  contacts: {
    tinku: 'tinku@stringus.com',
    general: 'hello@stringus.com',
  },
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'About', href: '/about' },
    { label: 'Founder', href: '/founder' },
    { label: 'Privacy', href: '/privacy' },
    { label: 'Contact', href: '/contact' },
  ] satisfies NavLink[],
  founder: {
    name: 'Shanmuganand Kanniappan',
    role: 'Founder & Software Architect',
    origin: 'Chennai, India',
    location: 'Dubai, UAE',
    quote: 'Our Contribution to the Society should be significant!',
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
} as const;
