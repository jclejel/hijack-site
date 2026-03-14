import { getAllNewsItems } from '@/lib/content'
import { NewsCategoryFilter } from '@/components/news/NewsCategoryFilter'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata({
  title: 'News',
  description: 'Breaking news on cybersecurity incidents, AI developments, and technology policy.',
  path: '/news',
})

export default function NewsPage() {
  const items = getAllNewsItems()

  return (
    <div className="section-y">
      <div className="section-x max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6b5c52] mb-3">
            Intelligence
          </p>
          <h1 className="font-display font-extrabold text-[clamp(2rem,5vw,4rem)] text-[#1c1410]">
            News
          </h1>
          <p className="mt-4 text-lg text-[#6b5c52] max-w-xl">
            Curated breaking news on cybersecurity incidents, AI regulation, and the forces shaping digital risk.
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-border mb-8" />

        {/* Filtered List */}
        <NewsCategoryFilter items={items} />
      </div>
    </div>
  )
}
