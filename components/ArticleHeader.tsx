'use client'

import { Calendar, Clock, User, Tag } from 'lucide-react'
import { motion } from 'framer-motion'

type Props = {
  title: string
  date: string
  author: string
  readingTime: string
  categories: string[]
  tags: string[]
}

export default function ArticleHeader({
  title,
  date,
  author,
  readingTime,
  categories,
  tags,
}: Props) {
  return (
    <motion.header
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="border-b border-neutral-200 dark:border-neutral-800 pb-xl mb-xxl"
    >
      {/* Categories */}
      <div className="flex flex-wrap gap-xs mb-md">
        {categories.map((category) => (
          <span
            key={category}
            className="px-sm py-1 text-xs font-medium bg-primary-100 dark:bg-primary-900 text-primary-600 dark:text-primary-400 rounded"
          >
            {category}
          </span>
        ))}
      </div>

      {/* Title */}
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-lg text-neutral-900 dark:text-neutral-50 leading-tight">
        {title}
      </h1>

      {/* Meta Information */}
      <div className="flex flex-wrap items-center gap-lg text-neutral-600 dark:text-neutral-400">
        <div className="flex items-center gap-xs">
          <User className="w-4 h-4" />
          <span>{author}</span>
        </div>
        <div className="flex items-center gap-xs">
          <Calendar className="w-4 h-4" />
          <span>
            {new Date(date).toLocaleDateString('en-US', {
              month: 'long',
              day: 'numeric',
              year: 'numeric',
            })}
          </span>
        </div>
        <div className="flex items-center gap-xs">
          <Clock className="w-4 h-4" />
          <span>{readingTime}</span>
        </div>
      </div>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap items-center gap-xs mt-lg">
          <Tag className="w-4 h-4 text-neutral-600 dark:text-neutral-400" />
          {tags.map((tag) => (
            <span
              key={tag}
              className="text-sm text-neutral-600 dark:text-neutral-400 hover:text-primary-500 transition-colors"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}
    </motion.header>
  )
}
