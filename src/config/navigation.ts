export type NavItem = {
  label: string
  href: string
  variant?: 'default' | 'cta'
}

export const navItems: NavItem[] = [
  { label: 'About', href: '/about' },
  { label: 'Insights', href: '/blog' },
  { label: 'Work', href: '/work' },
  { label: 'Get in Touch', href: '/get-in-touch', variant: 'cta' },
]
