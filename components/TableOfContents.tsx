'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

type Heading = {
  id: string
  text: string
  level: number
}

type Props = {
  headings: Heading[]
}

export default function TableOfContents({ headings }: Props) {
  const [activeId, setActiveId] = useState<string>('')

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-100px 0px -66%' }
    )

    headings.forEach((heading) => {
      const element = document.getElementById(heading.id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [headings])

  if (headings.length === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="sticky top-32"
    >
      <div className="bg-neutral-100 dark:bg-neutral-900 rounded-lg p-lg border border-neutral-200 dark:border-neutral-800">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-neutral-900 dark:text-neutral-50 mb-md">
          Table of Contents
        </h3>
        <nav>
          <ul className="space-y-sm">
            {headings.map((heading) => (
              <li
                key={heading.id}
                style={{ paddingLeft: `${(heading.level - 2) * 16}px` }}
              >
                <a
                  href={`#${heading.id}`}
                  className={`text-sm leading-relaxed block transition-all ${
                    activeId === heading.id
                      ? 'text-neutral-900 dark:text-neutral-50 font-medium border-l-3 border-primary-500 pl-md'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-primary-500 border-l-3 border-transparent pl-md'
                  }`}
                >
                  {heading.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </motion.div>
  )
}
