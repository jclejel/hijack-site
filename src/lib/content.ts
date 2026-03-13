import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import readingTime from 'reading-time'

const contentRoot = path.join(process.cwd(), 'content')

export type BlogPost = {
  slug: string
  title: string
  excerpt: string
  date: string
  category: 'cybersecurity' | 'ai' | 'opinion' | 'analysis'
  tags: string[]
  coverImage?: string
  featured: boolean
  readingTime: string
  content: string
}

export type NewsItem = {
  slug: string
  headline: string
  source: string
  sourceUrl: string
  date: string
  category: 'cybersecurity' | 'ai' | 'policy' | 'breach'
  summary: string
}

function getFileSlugs(dir: string): string[] {
  const dirPath = path.join(contentRoot, dir)
  if (!fs.existsSync(dirPath)) return []
  return fs
    .readdirSync(dirPath)
    .filter((f) => f.endsWith('.mdx') || f.endsWith('.md'))
    .map((f) => f.replace(/\.(mdx|md)$/, ''))
}

function readFile(dir: string, slug: string): { data: Record<string, unknown>; content: string } {
  const mdxPath = path.join(contentRoot, dir, `${slug}.mdx`)
  const mdPath = path.join(contentRoot, dir, `${slug}.md`)
  const filePath = fs.existsSync(mdxPath) ? mdxPath : mdPath
  const raw = fs.readFileSync(filePath, 'utf8')
  const { data, content } = matter(raw)
  return { data, content }
}

export function getAllBlogPosts(): BlogPost[] {
  const slugs = getFileSlugs('blog')
  return slugs
    .map((slug) => {
      const { data, content } = readFile('blog', slug)
      const stats = readingTime(content)
      return {
        slug,
        title: data.title as string,
        excerpt: data.excerpt as string,
        date: data.date as string,
        category: (data.category as BlogPost['category']) ?? 'analysis',
        tags: (data.tags as string[]) ?? [],
        coverImage: data.coverImage as string | undefined,
        featured: Boolean(data.featured),
        readingTime: stats.text,
        content,
      }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}

export function getBlogPost(slug: string): BlogPost | null {
  try {
    const { data, content } = readFile('blog', slug)
    const stats = readingTime(content)
    return {
      slug,
      title: data.title as string,
      excerpt: data.excerpt as string,
      date: data.date as string,
      category: (data.category as BlogPost['category']) ?? 'analysis',
      tags: (data.tags as string[]) ?? [],
      coverImage: data.coverImage as string | undefined,
      featured: Boolean(data.featured),
      readingTime: stats.text,
      content,
    }
  } catch {
    return null
  }
}

export function getAllNewsItems(): NewsItem[] {
  const slugs = getFileSlugs('news')
  return slugs
    .map((slug) => {
      const { data } = readFile('news', slug)
      return {
        slug,
        headline: data.headline as string,
        source: data.source as string,
        sourceUrl: data.sourceUrl as string,
        date: data.date as string,
        category: (data.category as NewsItem['category']) ?? 'cybersecurity',
        summary: data.summary as string,
      }
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
}
