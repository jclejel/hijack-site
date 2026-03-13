import Link from 'next/link'
import { ArrowRight, ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import type { NewsItem } from '@/lib/content'
import { formatDate } from '@/lib/utils'

const categoryVariant: Record<NewsItem['category'], 'cyber' | 'ai' | 'alert' | 'neutral'> = {
  cybersecurity: 'cyber',
  ai: 'ai',
  breach: 'alert',
  policy: 'neutral',
}

type Props = {
  items: NewsItem[]
}

export function NewsTeaser({ items }: Props) {
  if (items.length === 0) return null

  return (
    <section className="section-y bg-white border-t border-border">
      <div className="section-x max-w-screen-2xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#4a4f52] mb-2">
              Breaking
            </p>
            <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.5rem)] text-[#0f0f0f]">
              Latest News
            </h2>
          </div>
          <Link
            href="/news"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#0f0f0f] hover:gap-3 transition-all"
          >
            All news <ArrowRight size={16} />
          </Link>
        </div>

        <div className="divide-y divide-border">
          {items.slice(0, 3).map((item) => (
            <div key={item.slug} className="py-6 group">
              <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                <div className="flex items-center gap-3 flex-shrink-0">
                  <Badge variant={categoryVariant[item.category]}>{item.category}</Badge>
                  <span className="text-xs text-[#4a4f52]">{formatDate(item.date)}</span>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold text-[#0f0f0f] leading-snug group-hover:text-accent-cyber transition-colors">
                    {item.headline}
                  </h3>
                  <p className="mt-1 text-sm text-[#4a4f52] line-clamp-2">{item.summary}</p>
                </div>
                <div className="flex items-center gap-4 flex-shrink-0">
                  <span className="text-xs text-[#4a4f52] hidden md:block">{item.source}</span>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-sm hover:bg-surface transition-colors text-[#4a4f52] hover:text-[#0f0f0f]"
                    aria-label={`Read ${item.headline} at ${item.source}`}
                  >
                    <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center md:hidden">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0f0f0f]"
          >
            All news <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
