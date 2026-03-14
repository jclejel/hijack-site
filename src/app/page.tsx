import { Hero as AnimatedHero } from '@/components/ui/animated-hero'
import { BriefIntro } from '@/components/home/BriefIntro'
import { FeaturedPosts } from '@/components/home/FeaturedPosts'
import { NewsTeaser } from '@/components/home/NewsTeaser'
import { getAllBlogPosts, getAllNewsItems } from '@/lib/content'

export default function HomePage() {
  const posts = getAllBlogPosts()
  const newsItems = getAllNewsItems()
  const featuredPosts = posts.filter((p) => p.featured).slice(0, 3)
  const recentPosts = featuredPosts.length >= 3 ? featuredPosts : posts.slice(0, 3)

  return (
    <>
      <AnimatedHero />
      <BriefIntro />
      <FeaturedPosts posts={recentPosts} />
      <NewsTeaser items={newsItems} />
    </>
  )
}
