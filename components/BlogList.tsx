'use client'

import { motion } from 'framer-motion'
import BlogCard from './BlogCard'
import { Post } from '@/lib/posts'

type Props = {
  posts: Post[]
}

export default function BlogList({ posts }: Props) {
  return (
    <div className="space-y-lg">
      <h2 className="text-4xl font-serif font-bold mb-xl">文章列表</h2>
      
      <div className="grid gap-lg">
        {posts.map((post, index) => (
          <motion.div
            key={post.slug}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
          >
            <BlogCard post={post} />
          </motion.div>
        ))}
      </div>
    </div>
  )
}
