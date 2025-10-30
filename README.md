# Modern Personal Blog

A beautiful, feature-rich personal blog built with Next.js 15, TypeScript, and Tailwind CSS. Features a modern editorial design with smooth animations, dark mode, and excellent reading experience.

## 🆕 Recent Updates (v1.1.0)

- ✅ **Fixed**: Article detail pages now work correctly (Next.js 15 async params)
- ✅ **New**: Full-featured real-time search functionality
- ✅ **Enhanced**: Better article typography with @tailwindcss/typography
- 📖 See [CHANGELOG.md](./CHANGELOG.md) for detailed changes
- ⚡ See [QUICKFIX.md](./QUICKFIX.md) for quick update guide

## ✨ Features

### 🎨 Design & UI
- Modern editorial style with Playfair Display and Inter fonts
- Smooth animations and transitions using Framer Motion
- Responsive design for all devices (mobile, tablet, desktop)
- Dark/Light mode with smooth transitions
- Card hover effects (lift, scale, shadow changes)
- Beautiful code syntax highlighting

### 📝 Content Management
- Markdown/MDX support for writing articles
- Frontmatter metadata (title, date, author, categories, tags)
- Automatic reading time calculation
- SEO optimization with metadata
- RSS feed support (future)

### 🔍 Search Functionality
- **NEW!** Real-time search as you type
- Search across titles, content, tags, and categories
- Keyword highlighting in results
- Smooth dropdown animations
- Click outside or ESC to close
- "No results" feedback

### 🚀 Performance
- Next.js 15 App Router for optimal performance
- Server Components by default
- Automatic image optimization
- Fast page loads with static generation
- Efficient bundle splitting

### 🔍 Features
- Search functionality (UI ready)
- Category and tag filtering
- Table of Contents (TOC) with active section highlighting
- Responsive navigation with mobile menu
- Social media integration

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: Markdown/MDX
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Inter, JetBrains Mono)

## 📦 Installation

1. **Clone or navigate to the project directory**:

```bash
cd blog-project
```

2. **Install dependencies**:

```bash
npm install
# or
yarn install
# or
pnpm install
```

3. **Run the development server**:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

4. **Open your browser**:

Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
blog-project/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with providers
│   ├── page.tsx             # Homepage
│   ├── globals.css          # Global styles
│   ├── blog/[slug]/         # Dynamic blog post routes
│   │   └── page.tsx
│   └── about/               # About page
│       └── page.tsx
├── components/              # Reusable UI components
│   ├── Navbar.tsx          # Navigation bar
│   ├── Hero.tsx            # Homepage hero section
│   ├── BlogList.tsx        # Blog post list
│   ├── BlogCard.tsx        # Individual blog card
│   ├── ArticleHeader.tsx   # Article page header
│   ├── TableOfContents.tsx # TOC sidebar
│   ├── Footer.tsx          # Footer component
│   └── ThemeProvider.tsx   # Dark mode provider
├── content/posts/           # Markdown blog posts
│   ├── getting-started-nextjs-15.md
│   ├── mastering-typescript.md
│   └── building-ui-tailwind.md
├── lib/                     # Utility functions
│   └── posts.ts            # Post fetching and parsing
├── public/                  # Static assets
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
└── package.json            # Dependencies
```

## ✍️ Writing Blog Posts

Create a new Markdown file in `content/posts/`:

```markdown
---
title: "Your Blog Post Title"
date: "2025-10-22"
author: "Your Name"
excerpt: "A brief description of your post"
categories: ["Category1", "Category2"]
tags: ["tag1", "tag2", "tag3"]
---

## Your Content Here

Write your blog post content using Markdown syntax...

### Code Examples

\`\`\`javascript
const hello = "world";
console.log(hello);
\`\`\`
```

### Frontmatter Fields

- **title**: Post title (required)
- **date**: Publication date in YYYY-MM-DD format (required)
- **author**: Author name (optional, defaults to "Anonymous")
- **excerpt**: Short description for preview (recommended)
- **categories**: Array of categories (optional)
- **tags**: Array of tags (optional)

## 🎨 Customization

### Colors

Edit `tailwind.config.ts` to customize colors:

```typescript
theme: {
  extend: {
    colors: {
      primary: {
        500: '#2563eb', // Change primary color
        // ...
      },
    },
  },
},
```

### Fonts

Update fonts in `app/globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Your+Font&display=swap');
```

And in `tailwind.config.ts`:

```typescript
fontFamily: {
  serif: ['Your Font', 'serif'],
},
```

### Site Metadata

Update site information in `app/layout.tsx`:

```typescript
export const metadata: Metadata = {
  title: 'Your Blog Name',
  description: 'Your blog description',
  // ...
}
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will automatically detect Next.js and deploy

### Other Platforms

```bash
# Build for production
npm run build

# Start production server
npm run start
```

## 📝 TODO / Future Enhancements

- [ ] Implement search functionality
- [ ] Add RSS feed generation
- [ ] Add comments system (Giscus/Utterances)
- [ ] Add view counter
- [ ] Add related posts section
- [ ] Add newsletter subscription
- [ ] Add sitemap generation
- [ ] Add analytics integration

## 🤝 Contributing

Feel free to fork this project and customize it for your own use!

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👨‍💻 Author

Created by MiniMax Agent

---

**Happy Blogging! 🎉**
