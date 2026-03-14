import { notFound } from 'next/navigation'
import { MDXRemote } from 'next-mdx-remote/rsc'
import rehypeSlug from 'rehype-slug'
import rehypeAutolinkHeadings from 'rehype-autolink-headings'
import remarkGfm from 'remark-gfm'
import Link from 'next/link'
import Image from 'next/image'
import { ArrowLeft } from 'lucide-react'
import { getAllBlogPosts, getBlogPost } from '@/lib/content'
import { formatDate } from '@/lib/utils'
import { buildMetadata } from '@/lib/metadata'
import { PostCard } from '@/components/blog/PostCard'

const categoryImages: Record<string, string> = {
  cybersecurity: '/assets/images/blog/cybersecurity-default.jpg',
  ai: '/assets/images/blog/ai-default.jpg',
  opinion: '/assets/images/blog/opinion-default.jpg',
  analysis: '/assets/images/blog/analysis-default.jpg',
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

  const allPosts = getAllBlogPosts()
  const recentPosts = allPosts.filter((p) => p.slug !== post.slug).slice(0, 3)
  const imageUrl = post.coverImage || categoryImages[post.category] || categoryImages.analysis

  return (
    <article className="section-y">
      <div className="section-x max-w-screen-2xl mx-auto">
        {/* Back Link */}
        <Link
          href="/blog"
          className="inline-flex items-center gap-2 text-sm text-[#6b5c52] hover:text-[#1c1410] transition-colors mb-8"
        >
          <ArrowLeft size={16} />
          Back to Insights
        </Link>

        {/* Cover Image */}
        {imageUrl && (
          <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden mb-8">
            <Image
              src={imageUrl}
              alt={post.title}
              fill
              className="object-cover"
              sizes="(max-width: 1400px) 100vw, 1400px"
              priority
            />
          </div>
        )}

        <div className="flex gap-12 lg:gap-16">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            {/* Post Metadata */}
            <div className="mb-6">
              <span className="text-xs font-semibold tracking-[0.1em] uppercase text-accent-cyber">
                {formatDate(post.date)}
              </span>
            </div>

            {/* Title */}
            <h1 className="font-display font-extrabold text-[clamp(1.75rem,4vw,3.25rem)] text-[#1c1410] leading-tight mb-4">
              {post.title}
            </h1>

            {/* Author */}
            <div className="flex items-center gap-3 mb-8">
              <div className="w-8 h-8 rounded-full bg-[#1c1410] flex items-center justify-center">
                <span className="text-xs font-bold text-white">HS</span>
              </div>
              <span className="text-sm text-[#6b5c52]">Hijack Security Team</span>
              <span className="text-sm text-[#6b5c52]">·</span>
              <span className="text-sm text-[#6b5c52]">{post.readingTime}</span>
            </div>

            {/* Divider */}
            <div className="h-px bg-border mb-10" />

            {/* Content */}
            <div className="prose prose-lg prose-headings:font-display prose-headings:font-bold prose-a:text-accent-cyber prose-code:text-accent-ai prose-code:bg-surface prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-sm prose-pre:bg-[#1c1410] prose-pre:text-[#f5f5f5] max-w-none">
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
              <div className="mt-12 pt-8 border-t border-border">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs font-medium rounded-full bg-surface text-[#6b5c52] border border-border"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar — Recent Posts */}
          <aside className="hidden lg:block w-72 flex-shrink-0">
            <div className="sticky top-24">
              <h3 className="text-xs font-semibold tracking-[0.15em] uppercase text-[#6b5c52] mb-6">
                Recent Posts
              </h3>
              <div className="flex flex-col gap-6">
                {recentPosts.map((p) => {
                  const sideImg = p.coverImage || categoryImages[p.category] || categoryImages.analysis
                  return (
                    <Link key={p.slug} href={`/blog/${p.slug}`} className="group block">
                      <div className="relative w-full aspect-[16/10] rounded-lg overflow-hidden mb-2 bg-surface">
                        {sideImg && (
                          <Image
                            src={sideImg}
                            alt={p.title}
                            fill
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                            sizes="288px"
                          />
                        )}
                      </div>
                      <span className="text-[10px] font-semibold tracking-[0.1em] uppercase text-accent-cyber">
                        {formatDate(p.date)}
                      </span>
                      <h4 className="text-sm font-display font-bold text-[#1c1410] leading-snug mt-1 group-hover:text-accent-cyber transition-colors">
                        {p.title}
                      </h4>
                    </Link>
                  )
                })}
              </div>
            </div>
          </aside>
        </div>

        {/* More from Hijack Security */}
        {recentPosts.length > 0 && (
          <div className="mt-20 pt-12 border-t border-border">
            <h2 className="font-display font-bold text-2xl text-[#1c1410] mb-8">
              More from Hijack Security
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {recentPosts.map((p) => (
                <PostCard key={p.slug} post={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}
