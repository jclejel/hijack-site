'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { navItems } from '@/config/navigation'
import { cn } from '@/lib/utils'

export function Navigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  // Close mobile nav on route change
  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 bg-nav transition-all duration-300',
          scrolled ? 'h-16 shadow-md' : 'h-20'
        )}
      >
        <div className="h-full section-x flex items-center justify-between max-w-screen-2xl mx-auto">
          {/* Left: Logo */}
          <div className="flex-1 flex items-center justify-start">
            <Link href="/" className="flex items-center flex-shrink-0">
              <Image
                src="/assets/images/logo.png"
                alt="Hijack"
                width={160}
                height={48}
                className={cn(
                  'object-contain transition-all duration-300',
                  scrolled ? 'h-11' : 'h-14'
                )}
                style={{ width: 'auto' }}
                priority
              />
            </Link>
          </div>

          {/* Center: Desktop Nav (Links only) */}
          <nav className="hidden lg:flex items-center gap-8 px-4">
            {navItems
              .filter((item) => item.variant !== 'cta')
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'nav-link-underline text-[14px] font-medium tracking-[0.02em] uppercase text-[#1c1410] transition-opacity',
                    pathname === item.href ? 'active opacity-100' : 'opacity-80 hover:opacity-100'
                  )}
                >
                  {item.label}
                </Link>
              ))}
          </nav>

          {/* Right: CTA & Mobile Hamburger */}
          <div className="flex-1 flex items-center justify-end gap-8">
            <div className="hidden lg:flex items-center">
              {navItems
                .filter((item) => item.variant === 'cta')
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="inline-flex items-center justify-center px-6 py-3 bg-[#1c1410] text-white text-[14px] font-medium tracking-[0.02em] uppercase rounded-sm hover:bg-[#2d2018] transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                ))}
            </div>

            <button
              className="lg:hidden p-2 rounded-sm text-[#1c1410] hover:bg-black/10 transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle navigation"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            className="fixed inset-0 z-40 bg-white flex flex-col pt-20"
          >
            <nav className="flex flex-col section-x pt-10 gap-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'py-4 text-2xl font-display font-bold border-b border-border text-[#1c1410] transition-colors hover:text-[#6b5c52]',
                    item.variant === 'cta' && 'text-accent-cyber'
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Spacer to push content below fixed nav */}
      <div className="h-20" />
    </>
  )
}
