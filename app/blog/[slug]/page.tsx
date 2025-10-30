import { notFound } from 'next/navigation'
import { getPostBySlug, getAllPosts, markdownToHtml } from '@/lib/posts'
import ArticleHeader from '@/components/ArticleHeader'
import TableOfContents from '@/components/TableOfContents'
import type { Metadata } from 'next'
import 'highlight.js/styles/github-dark.css'

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateStaticParams() {
  const posts = await getAllPosts()
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  
  if (!post) {
    return {}
  }

  return {
    title: `${post.title} | My Personal Blog`,
    description: post.excerpt,
    keywords: post.tags,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: 'article',
      publishedTime: post.date,
      authors: [post.author],
      tags: post.tags,
    },
  }
}

export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const post = await getPostBySlug(slug)

  if (!post) {
    notFound()
  }

  // Convert markdown to HTML
  const contentHtml = await markdownToHtml(post.content)

  return (
    <article className="content-container py-xxl">
      <div className="max-w-article-with-toc mx-auto">
        {/* Article Header */}
        <ArticleHeader
          title={post.title}
          date={post.date}
          author={post.author}
          readingTime={post.readingTime}
          categories={post.categories}
          tags={post.tags}
        />

        {/* Main Content Area */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-xl mt-xxl">
          {/* Article Content */}
          <div 
            className="prose prose-lg prose-neutral dark:prose-invert max-w-none
              prose-headings:font-serif prose-headings:font-bold
              prose-h2:text-3xl prose-h2:mt-xl prose-h2:mb-md
              prose-h3:text-2xl prose-h3:mt-lg prose-h3:mb-sm
              prose-p:text-neutral-700 dark:prose-p:text-neutral-300
              prose-p:leading-relaxed prose-p:mb-lg
              prose-a:text-primary-500 prose-a:no-underline hover:prose-a:underline
              prose-code:text-primary-600 dark:prose-code:text-primary-400
              prose-code:bg-neutral-100 dark:prose-code:bg-neutral-800
              prose-code:px-1 prose-code:py-0.5 prose-code:rounded prose-code:before:content-[''] prose-code:after:content-['']
              prose-pre:bg-neutral-100 dark:prose-pre:bg-neutral-900
              prose-pre:border prose-pre:border-neutral-200 dark:prose-pre:border-neutral-800
              prose-blockquote:border-l-4 prose-blockquote:border-primary-500
              prose-blockquote:pl-lg prose-blockquote:italic
              prose-img:rounded-lg prose-img:shadow-md
              prose-ul:my-lg prose-ol:my-lg
              prose-li:my-sm
            "
            dangerouslySetInnerHTML={{ __html: contentHtml }}
          />

          {/* Table of Contents */}
          <aside className="hidden lg:block">
            <TableOfContents headings={post.headings} />
          </aside>
        </div>
      </div>
    </article>
  )
}
