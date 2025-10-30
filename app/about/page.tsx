import { motion } from 'framer-motion'

export default function AboutPage() {
  return (
    <div className="content-container py-hero">
      <div className="max-w-article mx-auto">
        <h1 className="text-6xl font-bold font-serif mb-lg">关于我</h1>

        <div className="space-y-xxl text-lg leading-relaxed">
          <p className="text-neutral-600 dark:text-neutral-400">
            我是一名前端开发工程师，喜欢分享知识，经验，和见解关于web开发，编程，和科技。
          </p>
          <div>
            <h2 className="text-3xl font-serif font-semibold mb-md">我的技能</h2>
            <ul className="space-y-sm text-neutral-600 dark:text-neutral-400 list-disc list-inside">
              <li>熟练掌握HTML、CSS、JavaScript、TypeScript。</li>
              <li>熟悉React框架，了解Next.js，了解Vue.js等前端框架。</li>
              <li>熟练使用Webpack、Vite等构建工具，了解Git版本控制工具。</li>
              <li>熟悉Element UI、Ant Design，等UI框架，antv，echarts等可视化框架，能够进行页面快速搭建。</li>
              <li>了解Node.js、Express等后端技术，能够进行简单的后端开发。</li>
            </ul>
          </div>
          <div>
            <h2 className="text-3xl font-serif font-semibold mb-md">联系我</h2>
            <p className="text-neutral-600 dark:text-neutral-400">
              你可以通过以下方式联系我：        
            </p>
          </div>

          <div className="flex gap-lg pt-lg">
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-lg py-sm bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
            >
              GitHub
            </a>
            <a
              href="2442215099@qq.com"
              className="px-lg py-sm bg-neutral-200 dark:bg-neutral-800 rounded-lg hover:bg-neutral-300 dark:hover:bg-neutral-700 transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
