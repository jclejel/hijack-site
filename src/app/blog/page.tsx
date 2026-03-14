import { getAllBlogPosts } from '@/lib/content'
import { PostCard } from '@/components/blog/PostCard'
import { buildMetadata } from '@/lib/metadata'

export const metadata = buildMetadata({
  title: 'Insights',
  description: 'In-depth analysis and perspectives on cybersecurity, AI, and emerging technology.',
  path: '/blog',
})

export default function BlogPage() {
  const posts = getAllBlogPosts()

  return (
    <div className="section-y">
      <div className="section-x max-w-screen-2xl mx-auto">
        {/* Hero Header — Viracis style */}
        <div className="py-12 md:py-20 border-b border-border mb-12">
          <h1 className="font-display font-extrabold text-[clamp(2.5rem,6vw,5rem)] text-[#1c1410] leading-[1.1]">
            Insights
          </h1>
          <p className="mt-5 text-lg md:text-xl text-[#6b5c52] max-w-2xl leading-relaxed">
            Research, analysis, and expert perspectives from the Hijack Security team.
          </p>
        </div>

        {/* 3-Column Post Grid */}
        {posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {posts.map((post) => (
              <PostCard key={post.slug} post={post} />
            ))}
          </div>
        ) : (
          <div className="py-24 text-center">
            <p className="text-[#6b5c52]">Posts coming soon.</p>
          </div>
        )}
      </div>
    </div>
  )
}
