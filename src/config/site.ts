export const siteConfig = {
  name: 'Hijack Security LLC',
  tagline: 'Cybersecurity & AI Intelligence',
  description:
    'In-depth analysis, news, and perspectives on cybersecurity, artificial intelligence, and the technologies shaping our digital future.',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://hijack.dev',
  ogImage: '/og-default.png',
  author: {
    name: 'Johnny Clejel',
    handle: '@hijack',
  },
  social: {
    twitter: 'https://twitter.com/hijack',
    linkedin: 'https://linkedin.com/in/hijack',
    github: 'https://github.com/hijack',
  },
} as const
