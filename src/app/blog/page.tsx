import { getAllBlogPosts } from '@/lib/content'
import { PostCard } from '@/components/blog/PostCard'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata({
  title: 'Blog',
  description: 'In-depth analysis and perspectives on cybersecurity, AI, and emerging technology.',
  path: '/blog',
})

export default function BlogPage() {
  const posts = getAllBlogPosts()

  return (
    <div className="section-y">
      <div className="section-x max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="mb-12 md:mb-16">
          <p className="text-xs font-semibold tracking-[0.2em] uppercase text-[#4a4f52] mb-3">
            Writing
          </p>
          <h1 className="font-display font-extrabold text-[clamp(2rem,5vw,4rem)] text-[#0f0f0f]">
            Blog
          </h1>
          <p className="mt-4 text-lg text-[#4a4f52] max-w-xl">
            Technical depth, security intelligence, and clear thinking on the technologies reshaping risk.
          </p>
        </div>

        {/* Post Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-[#4a4f52]">Posts coming soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
