import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import type { BlogPost } from '@/lib/content'
import { formatDate } from '@/lib/utils'

const categoryVariant: Record<BlogPost['category'], 'cyber' | 'ai' | 'neutral'> = {
  cybersecurity: 'cyber',
  ai: 'ai',
  opinion: 'neutral',
  analysis: 'neutral',
}

type Props = {
  posts: BlogPost[]
}

export function FeaturedPosts({ posts }: Props) {
  if (posts.length === 0) return null

  return (
    <section className="section-y bg-surface">
      <div className="section-x max-w-screen-2xl mx-auto">
        <div className="flex items-end justify-between mb-12">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#6b5c52] mb-2">
              Latest Insights
            </p>
            <h2 className="font-display font-bold text-[clamp(1.5rem,3vw,2.5rem)] text-[#1c1410]">
              Featured Posts
            </h2>
          </div>
          <Link
            href="/blog"
            className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#1c1410] hover:gap-3 transition-all"
          >
            View all <ArrowRight size={16} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.slice(0, 3).map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block">
              <Card hover className="h-full flex flex-col p-6 md:p-8">
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant={categoryVariant[post.category]}>{post.category}</Badge>
                  <span className="text-xs text-[#6b5c52]">{post.readingTime}</span>
                </div>
                <h3 className="font-display font-bold text-lg text-[#1c1410] leading-snug mb-3 group-hover:text-accent-cyber transition-colors">
                  {post.title}
                </h3>
                <p className="text-sm text-[#6b5c52] leading-relaxed flex-1 mb-6">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-xs text-[#6b5c52]">{formatDate(post.date)}</span>
                  <ArrowRight
                    size={16}
                    className="text-[#6b5c52] group-hover:text-accent-cyber group-hover:translate-x-1 transition-all"
                  />
                </div>
              </Card>
            </Link>
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1c1410]"
          >
            View all posts <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}
