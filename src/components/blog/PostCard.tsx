import Link from 'next/link'
import Image from 'next/image'
import type { BlogPost } from '@/lib/content'
import { formatDate } from '@/lib/utils'

const categoryImages: Record<string, string> = {
  cybersecurity: '/assets/images/blog/cybersecurity-default.jpg',
  ai: '/assets/images/blog/ai-default.jpg',
  opinion: '/assets/images/blog/opinion-default.jpg',
  analysis: '/assets/images/blog/analysis-default.jpg',
}

type Props = {
  post: BlogPost
}

export function PostCard({ post }: Props) {
  const imageUrl = post.coverImage || categoryImages[post.category] || categoryImages.analysis

  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="flex flex-col h-full">
        {/* Cover Image */}
        <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden mb-4 bg-surface">
          {imageUrl ? (
            <Image
              src={imageUrl}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-surface">
              <span className="text-4xl font-display font-bold text-[#1c1410]/10">H</span>
            </div>
          )}
        </div>

        {/* Date */}
        <span className="text-xs font-semibold tracking-[0.1em] uppercase text-accent-cyber mb-2">
          {formatDate(post.date)}
        </span>

        {/* Title */}
        <h3 className="font-display font-bold text-lg md:text-xl text-[#1c1410] leading-snug mb-3 group-hover:text-accent-cyber transition-colors">
          {post.title}
        </h3>

        {/* Author Row */}
        <div className="flex items-center gap-2 mt-auto pt-3">
          <div className="w-7 h-7 rounded-full bg-[#1c1410] flex items-center justify-center">
            <span className="text-xs font-bold text-white">HS</span>
          </div>
          <span className="text-sm text-[#6b5c52]">Hijack Security</span>
        </div>
      </article>
    </Link>
  )
}
