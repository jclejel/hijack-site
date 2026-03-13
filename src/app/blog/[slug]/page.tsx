import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import remarkGfm from 'remark-gfm'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getAllBlogPosts, getBlogPost } from '@/lib/content'
import { Badge } from '@/components/ui/Badge'
import { formatDate } from '@/lib/utils'
import { buildMetadata } from '@/lib/metadata'
import type { BlogPost } from '@/lib/content'

const categoryVariant: Record<BlogPost['category'], 'cyber' | 'ai' | 'neutral'> = {
  cybersecurity: 'cyber',
  ai: 'ai',
  opinion: 'neutral',
  analysis: 'neutral',
}

export async function generateStaticParams() {
  const posts = getAllBlogPosts()
  return posts.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug)
  if (!post) return {}
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
  })
}

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = getBlogPost(params.slug)
  if (!post) notFound()

  return (
    <article className="section-y">
      <div className="section-x max-w-screen-2xl mx-auto">
        {/* Back */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-[#4a4f52] hover:text-[#0f0f0f] transition-colors mb-10"
        >
          <ArrowLeft size={16} />
          Back to Blog
        </Link>

        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="flex items-center gap-3 mb-5">
            <Badge variant={categoryVariant[post.category]}>{post.category}</Badge>
            <span className="text-sm text-[#4a4f52]">{post.readingTime}</span>
            <span className="text-sm text-[#4a4f52]">·</span>
            <span className="text-sm text-[#4a4f52]">{formatDate(post.date)}</span>
          </div>
          <h1 className="font-display font-extrabold text-[clamp(1.75rem,4vw,3.25rem)] text-[#0f0f0f] leading-tight text-balance">
            {post.title}
          </h1>
          <p className="mt-5 text-xl text-[#4a4f52] leading-relaxed">
            {post.excerpt}
          </p>
        </div>

        {/* Divider */}
        <div className="h-px bg-border max-w-3xl mb-12" />

        {/* Content */}
        <div className="max-w-3xl prose prose-lg prose-headings:font-display prose-headings:font-bold prose-a:text-accent-cyber prose-code:text-accent-ai prose-code:bg-surface prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-sm prose-pre:bg-[#0f0f0f] prose-pre:text-[#f5f5f5]">
          <MDXRemote
            source={post.content}
            options={{
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [
                  rehypeSlug,
                  [rehypeAutolinkHeadings, { behavior: 'wrap' }],
                ],
              },
            }}
          />
        </div>

        {/* Tags */}
        {post.tags.length > 0 && (
          <div className="max-w-3xl mt-12 pt-8 border-t border-border">
            <div className="flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <Badge key={tag} variant="neutral">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
