import { Mail, MapPin, Twitter } from 'lucide-react'
import { ContactForm } from '@/components/contact/ContactForm'
import { buildMetadata } from '@/lib/metadata'
import { siteConfig } from '@/config/site'

export const metadata = buildMetadata({
  title: 'Get in Touch',
  description: 'Reach out for collaboration, media enquiries, security tips, or consulting.',
  path: '/get-in-touch',
})

export default function GetInTouchPage() {
  return (
    <div className="section-y">
      <div className="section-x max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#4a4f52] mb-3">
            Contact
          </p>
          <h1 className="font-display font-extrabold text-[clamp(2rem,5vw,4rem)] text-[#0f0f0f]">
            Get in Touch
          </h1>
          <p className="mt-4 text-lg text-[#4a4f52] max-w-xl">
            Collaboration, press inquiries, consulting, or just want to share something interesting — reach out.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="space-y-4">
              <a
                href={`mailto:hello@hijack.dev`}
                className="flex items-start gap-4 group"
              >
                <div className="p-2.5 bg-surface border border-border rounded-sm group-hover:border-[#0f0f0f] transition-colors">
                  <Mail size={18} className="text-[#4a4f52]" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#4a4f52] mb-0.5">
                    Email
                  </p>
                  <p className="text-sm text-[#0f0f0f] font-medium group-hover:text-accent-cyber transition-colors">
                    hello@hijack.dev
                  </p>
                </div>
              </a>

              <a
                href={siteConfig.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-start gap-4 group"
              >
                <div className="p-2.5 bg-surface border border-border rounded-sm group-hover:border-[#0f0f0f] transition-colors">
                  <Twitter size={18} className="text-[#4a4f52]" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#4a4f52] mb-0.5">
                    Twitter / X
                  </p>
                  <p className="text-sm text-[#0f0f0f] font-medium group-hover:text-accent-cyber transition-colors">
                    {siteConfig.author.handle}
                  </p>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="p-2.5 bg-surface border border-border rounded-sm">
                  <MapPin size={18} className="text-[#4a4f52]" />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-[0.15em] uppercase text-[#4a4f52] mb-0.5">
                    Location
                  </p>
                  <p className="text-sm text-[#0f0f0f] font-medium">Remote · Worldwide</p>
                </div>
              </div>
            </div>

            <div className="h-px bg-border" />

            <div>
              <p className="text-sm font-semibold text-[#0f0f0f] mb-2">Response time</p>
              <p className="text-sm text-[#4a4f52] leading-relaxed">
                I typically respond within 24–48 hours on business days.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  )
}
