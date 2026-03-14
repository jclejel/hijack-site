'use client'

import { useState } from 'react'
import { ExternalLink } from 'lucide-react'
import { Badge } from '@/components/ui/Badge'
import type { NewsItem } from '@/lib/content'
import { formatDate } from '@/lib/utils'
import { cn } from '@/lib/utils'

type Category = 'all' | NewsItem['category']

const categoryVariant: Record<NewsItem['category'], 'cyber' | 'ai' | 'alert' | 'neutral'> = {
  cybersecurity: 'cyber',
  ai: 'ai',
  breach: 'alert',
  policy: 'neutral',
}

const tabs: { label: string; value: Category }[] = [
  { label: 'All', value: 'all' },
  { label: 'Cybersecurity', value: 'cybersecurity' },
  { label: 'AI', value: 'ai' },
  { label: 'Policy', value: 'policy' },
  { label: 'Breach', value: 'breach' },
]

type Props = {
  items: NewsItem[]
}

export function NewsCategoryFilter({ items }: Props) {
  const [active, setActive] = useState<Category>('all')

  const filtered = active === 'all' ? items : items.filter((i) => i.category === active)

  return (
    <div>
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {tabs.map((tab) => (
          <button
            key={tab.value}
            onClick={() => setActive(tab.value)}
            className={cn(
              'px-4 py-2 text-sm font-semibold rounded-sm transition-all border',
              active === tab.value
                ? 'bg-[#1c1410] text-white border-[#1c1410]'
                : 'bg-white text-[#6b5c52] border-border hover:border-[#1c1410] hover:text-[#1c1410]'
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* News List */}
      {filtered.length === 0 ? (
        <div className="py-16 text-center text-[#6b5c52]">
          No news items in this category yet.
        </div>
      ) : (
        <div className="divide-y divide-border">
          {filtered.map((item) => (
            <div key={item.slug} className="py-6 group">
              <div className="flex flex-col md:flex-row md:items-start gap-4 md:gap-8">
                {/* Meta */}
                <div className="flex md:flex-col items-center md:items-start gap-3 md:gap-1.5 flex-shrink-0 md:w-40">
                  <Badge variant={categoryVariant[item.category]}>{item.category}</Badge>
                  <span className="text-xs text-[#6b5c52]">{formatDate(item.date)}</span>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-display font-semibold text-[#1c1410] leading-snug mb-2 group-hover:text-accent-cyber transition-colors">
                    {item.headline}
                  </h3>
                  <p className="text-sm text-[#6b5c52] leading-relaxed">{item.summary}</p>
                </div>

                {/* Source */}
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className="text-xs font-medium text-[#6b5c52] hidden md:block">
                    {item.source}
                  </span>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-[#1c1410] border border-border rounded-sm hover:border-[#1c1410] hover:bg-surface transition-colors"
                    aria-label={`Read source at ${item.source}`}
                  >
                    Source <ExternalLink size={12} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
