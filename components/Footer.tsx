'use client'

import Link from 'next/link'
import { Github, Twitter, Mail, Heart } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-neutral-100 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 mt-auto">
      <div className="content-container py-xl">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-xl">
          {/* About */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-md">My Blog</h3>
            <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
              A modern personal blog built with Next.js 15, sharing insights
              about web development and technology.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-md">Quick Links</h3>
            <ul className="space-y-sm text-sm">
              <li>
                <Link
                  href="/"
                  className="text-neutral-600 dark:text-neutral-400 hover:text-primary-500 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-neutral-600 dark:text-neutral-400 hover:text-primary-500 transition-colors"
                >
                  About
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h3 className="text-lg font-serif font-semibold mb-md">Connect</h3>
            <div className="flex gap-md">
              <a
                href="https://github.com/Whf0403"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-neutral-200 dark:bg-neutral-800 rounded-lg hover:bg-primary-500 hover:text-white transition-all"
                aria-label="GitHub"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="2442215099@qq.com"
                className="p-2 bg-neutral-200 dark:bg-neutral-800 rounded-lg hover:bg-primary-500 hover:text-white transition-all"
                aria-label="Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-xl pt-lg border-t border-neutral-200 dark:border-neutral-800">
          <div className="flex flex-col md:flex-row justify-between items-center gap-md text-sm text-neutral-600 dark:text-neutral-400">
            <p>
              © {currentYear} My Blog. All rights reserved.
            </p>
            <p className="flex items-center gap-xs">
              Made with <Heart className="w-4 h-4 text-red-500 fill-current" /> by wanghongfei
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
