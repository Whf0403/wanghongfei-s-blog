import Hero from '@/components/Hero'
import BlogList from '@/components/BlogList'
import { getAllPosts } from '@/lib/posts'

export default async function HomePage() {
  const posts = await getAllPosts()

  return (
    <div>
      <Hero posts={posts} />
      <section className="content-container py-xxxl">
        <BlogList posts={posts} />
      </section>
    </div>
  )
}
