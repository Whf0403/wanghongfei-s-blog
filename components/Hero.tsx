'use client'

import { motion } from 'framer-motion'
import SearchBar from './SearchBar'
import { Post } from '@/lib/posts'

type HeroProps = {
  posts: Post[]
}

export default function Hero({ posts }: HeroProps) {
  return (
    <section className="bg-neutral-50 dark:bg-neutral-950 border-b border-neutral-200 dark:border-neutral-800">
      <div className="content-container py-hero">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl font-bold font-serif mb-md text-neutral-900 dark:text-neutral-50">
            欢迎来到我的博客
          </h1>
          <p className="text-lg md:text-xl text-neutral-600 dark:text-neutral-400 leading-relaxed mb-xl">
            在这里分享我的学习历程和心得体会，欢迎大家一起交流和讨论。
          </p>

          {/* Search Bar */}
          <SearchBar posts={posts} />
        </motion.div>
      </div>
    </section>
  )
}
