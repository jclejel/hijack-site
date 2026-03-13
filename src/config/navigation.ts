export type NavItem = {
  label: string
  href: string
  variant?: 'default' | 'cta'
}

export const navItems: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Blog', href: '/blog' },
  { label: 'News', href: '/news' },
  { label: 'Get in Touch', href: '/get-in-touch', variant: 'cta' },
]
