'use client'

import Link from 'next/link'
import { Calendar, Clock, ArrowRight } from 'lucide-react'
import { Post } from '@/lib/posts'
import { motion } from 'framer-motion'

type Props = {
  post: Post
}

export default function BlogCard({ post }: Props) {
  return (
    <motion.article
      whileHover={{ y: -4, scale: 1.01 }}
      transition={{ duration: 0.1, ease: 'easeOut' }}
      className="bg-neutral-100 dark:bg-neutral-900 rounded-lg overflow-hidden card-shadow hover:card-shadow-hover transition-all"
    >
      <Link href={`/blog/${post.slug}`} className="block">
        <div className="p-xl">
          {/* Categories */}
          <div className="flex flex-wrap gap-xs mb-md">
            {post.categories.map((category) => (
              <span
                key={category}
                className="px-sm py-1 text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 rounded"
              >
                {category}
              </span>
            ))}
          </div>

          {/* Title */}
          <h3 className="text-3xl font-serif font-semibold mb-md text-neutral-900 dark:text-neutral-50 group-hover:text-primary-500 transition-colors leading-tight">
            {post.title}
          </h3>

          {/* Excerpt */}
          <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed mb-lg line-clamp-2">
            {post.excerpt}
          </p>

          {/* Meta Information */}
          <div className="flex flex-wrap items-center gap-lg text-sm text-neutral-600 dark:text-neutral-400">
            <div className="flex items-center gap-xs">
              <Calendar className="w-4 h-4" />
              <span>{new Date(post.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
            </div>
            <div className="flex items-center gap-xs">
              <Clock className="w-4 h-4" />
              <span>{post.readingTime}</span>
            </div>
          </div>

          {/* Read More */}
          <div className="mt-lg flex items-center gap-xs text-primary-500 font-medium group">
            <span>Read more</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
