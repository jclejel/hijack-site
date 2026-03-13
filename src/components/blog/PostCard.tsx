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
  post: BlogPost
}

export function PostCard({ post }: Props) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <Card hover className="h-full flex flex-col p-6 md:p-8">
        <div className="flex items-center gap-3 mb-4">
          <Badge variant={categoryVariant[post.category]}>{post.category}</Badge>
          <span className="text-xs text-[#4a4f52]">{post.readingTime}</span>
        </div>
        <h3 className="font-display font-bold text-lg text-[#0f0f0f] leading-snug mb-3 group-hover:text-accent-cyber transition-colors">
          {post.title}
        </h3>
        <p className="text-sm text-[#4a4f52] leading-relaxed flex-1 mb-6">
          {post.excerpt}
        </p>
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xs text-[#4a4f52]">{formatDate(post.date)}</span>
          <ArrowRight
            size={16}
            className="text-[#4a4f52] group-hover:text-accent-cyber group-hover:translate-x-1 transition-all"
          />
        </div>
      </Card>
    </Link>
  )
}
