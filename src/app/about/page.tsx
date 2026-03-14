import Link from 'next/link'
import { ArrowRight, Shield, Brain, Globe, Lock } from 'lucide-react'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata({
  title: 'About',
  description: 'Learn about Hijack and the mission to make cybersecurity and AI intelligence accessible.',
  path: '/about',
})

const expertise = [
  {
    icon: Shield,
    label: 'Threat Intelligence',
    desc: 'Deep analysis of emerging attack vectors, APT groups, and adversarial techniques.',
  },
  {
    icon: Brain,
    label: 'AI Security',
    desc: 'Exploring the intersection of machine learning and offensive/defensive security.',
  },
  {
    icon: Lock,
    label: 'Zero Trust Architecture',
    desc: 'Practical guidance on identity-centric security frameworks for modern enterprises.',
  },
  {
    icon: Globe,
    label: 'Policy & Regulation',
    desc: 'Cutting through regulatory complexity — AI Act, GDPR, NIST CSF, and beyond.',
  },
]

export default function AboutPage() {
  return (
    <div className="section-y">
      <div className="section-x max-w-screen-2xl mx-auto">
        {/* Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20 md:mb-28">
          <div className="space-y-6">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6b5c52]">
              About Hijack
            </p>
            <h1 className="font-display font-extrabold text-[clamp(2rem,5vw,4rem)] text-[#1c1410] leading-tight text-balance">
              The intelligence layer for cybersecurity professionals.
            </h1>
            <p className="text-lg text-[#6b5c52] leading-relaxed">
              Hijack is a cybersecurity and AI intelligence platform built for practitioners, researchers, and decision-makers who need signal, not noise.
            </p>
            <p className="text-[#6b5c52] leading-relaxed">
              In a landscape flooded with vendor press releases and recycled threat reports, Hijack exists to offer something different: original analysis, technical depth, and perspectives grounded in real-world security operations.
            </p>
            <Link
              href="/get-in-touch"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1c1410] border-b border-[#1c1410] pb-0.5 hover:gap-3 transition-all"
            >
              Get in touch <ArrowRight size={15} />
            </Link>
          </div>

          {/* Accent Block */}
          <div className="relative">
            <div className="bg-nav rounded-sm p-8 md:p-12 h-full min-h-[300px] flex flex-col justify-between">
              <div className="space-y-2">
                <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6b5c52]">
                  Est. 2024
                </p>
                <p className="font-display font-bold text-3xl text-[#1c1410]">
                  Hijack
                </p>
              </div>
              <div className="space-y-4">
                <div className="h-px bg-[#1c1410]/15" />
                <p className="text-sm text-[#6b5c52] font-medium italic leading-relaxed">
                  &ldquo;The people who are crazy enough to think they can change the world are the ones who do.&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Expertise Grid */}
        <div className="mb-20 md:mb-28">
          <div className="mb-10">
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6b5c52] mb-3">
              Focus Areas
            </p>
            <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.5rem)] text-[#1c1410]">
              What we cover
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {expertise.map(({ icon: Icon, label, desc }) => (
              <div
                key={label}
                className="p-6 md:p-8 bg-surface border border-border rounded-sm hover:border-[#b2b8bb] transition-colors"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 bg-[#1c1410] text-white rounded-sm">
                    <Icon size={18} />
                  </div>
                  <h3 className="font-display font-semibold text-[#1c1410]">{label}</h3>
                </div>
                <p className="text-sm text-[#6b5c52] leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#1c1410] rounded-sm p-10 md:p-16 text-center">
          <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.5rem)] text-white mb-4">
            Want to connect?
          </h2>
          <p className="text-[#a0a6a9] mb-8 max-w-md mx-auto">
            Whether you want to collaborate, share a tip, or just say hello — the door is open.
          </p>
          <Link
            href="/get-in-touch"
            className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-[#1c1410] font-semibold rounded-sm hover:bg-[#f5f5f5] transition-colors"
          >
            Get in Touch <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  )
}
