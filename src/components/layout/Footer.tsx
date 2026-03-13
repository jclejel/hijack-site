import Image from 'next/image'
import Link from 'next/link'
import { navItems } from '@/config/navigation'
import { siteConfig } from '@/config/site'
import { Twitter, Linkedin, Github } from 'lucide-react'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-footer text-[#f5f5f5]">
      <div className="section-x max-w-screen-2xl mx-auto py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
          {/* Brand */}
          <div className="space-y-4">
            <Image
              src="/assets/images/logo.png"
              alt="Hijack"
              width={120}
              height={36}
              className="object-contain brightness-0 invert h-9"
              style={{ width: 'auto' }}
            />
            <p className="text-sm text-[#a0a6a9] leading-relaxed max-w-xs">
              {siteConfig.description}
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#a0a6a9]">
              Navigation
            </h4>
            <nav className="flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#d0d4d6] hover:text-white transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Connect */}
          <div className="space-y-4">
            <h4 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#a0a6a9]">
              Connect
            </h4>
            <div className="flex gap-4">
              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-sm bg-white/5 hover:bg-white/10 transition-colors text-[#d0d4d6] hover:text-white"
                aria-label="Twitter"
              >
                <Twitter size={18} />
              </a>
              <a
                href={siteConfig.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-sm bg-white/5 hover:bg-white/10 transition-colors text-[#d0d4d6] hover:text-white"
                aria-label="LinkedIn"
              >
                <Linkedin size={18} />
              </a>
              <a
                href={siteConfig.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-sm bg-white/5 hover:bg-white/10 transition-colors text-[#d0d4d6] hover:text-white"
                aria-label="GitHub"
              >
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#a0a6a9]">
            © {year} {siteConfig.name}. All rights reserved.
          </p>
          <p className="text-xs text-[#a0a6a9]">
            Built for the future of security intelligence.
          </p>
        </div>
      </div>
    </footer>
  )
}
