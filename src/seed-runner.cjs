require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') })

async function run() {
  const { getPayload } = await import('payload')
  const { default: config } = await import('../payload.config')

  const payload = await getPayload({ config })

  console.log('Starting seed...')

  // Create admin user
  let admin
  try {
    admin = await payload.create({
      collection: 'users',
      data: {
        email: 'admin@blog.com',
        password: 'admin123',
        name: 'Admin User',
        role: 'admin',
        bio: 'Blog administrator',
      },
    })
    console.log('Created admin user:', admin.email)
  } catch (e: any) {
    if (e.message?.includes('unique')) {
      const found = await payload.find({ collection: 'users', where: { email: { equals: 'admin@blog.com' } } })
      admin = found.docs[0]
      console.log('Admin user already exists')
    } else {
      throw e
    }
  }

  // Create editor user
  let editor
  try {
    editor = await payload.create({
      collection: 'users',
      data: {
        email: 'editor@blog.com',
        password: 'editor123',
        name: 'Editor User',
        role: 'editor',
        bio: 'Blog editor',
      },
    })
    console.log('Created editor user:', editor.email)
  } catch (e: any) {
    if (e.message?.includes('unique')) {
      const found = await payload.find({ collection: 'users', where: { email: { equals: 'editor@blog.com' } } })
      editor = found.docs[0]
      console.log('Editor user already exists')
    } else {
      throw e
    }
  }

  // Create categories
  const categoryData = [
    { name: 'Technology', slug: 'technology', description: 'Tech news and tutorials' },
    { name: 'Design', slug: 'design', description: 'UI/UX and graphic design' },
    { name: 'Business', slug: 'business', description: 'Business and entrepreneurship' },
    { name: 'Lifestyle', slug: 'lifestyle', description: 'Life and wellness tips' },
    { name: 'Tutorial', slug: 'tutorial', description: 'Step-by-step guides' },
  ]

  const categories = []
  for (const cat of categoryData) {
    try {
      const category = await payload.create({ collection: 'categories', data: cat })
      categories.push(category)
      console.log('Created category:', cat.name)
    } catch (e: any) {
      if (e.message?.includes('unique')) {
        const found = await payload.find({ collection: 'categories', where: { slug: { equals: cat.slug } } })
        categories.push(found.docs[0])
        console.log('Category already exists:', cat.name)
      } else {
        throw e
      }
    }
  }

  // Create tags
  const tagData = [
    { name: 'JavaScript', slug: 'javascript' },
    { name: 'TypeScript', slug: 'typescript' },
    { name: 'React', slug: 'react' },
    { name: 'Next.js', slug: 'nextjs' },
    { name: 'CSS', slug: 'css' },
    { name: 'Node.js', slug: 'nodejs' },
    { name: 'Python', slug: 'python' },
    { name: 'DevOps', slug: 'devops' },
    { name: 'AI', slug: 'ai' },
    { name: 'Web Development', slug: 'web-development' },
  ]

  const tags = []
  for (const t of tagData) {
    try {
      const tag = await payload.create({ collection: 'tags', data: t })
      tags.push(tag)
      console.log('Created tag:', t.name)
    } catch (e: any) {
      if (e.message?.includes('unique')) {
        const found = await payload.find({ collection: 'tags', where: { slug: { equals: t.slug } } })
        tags.push(found.docs[0])
        console.log('Tag already exists:', t.name)
      } else {
        throw e
      }
    }
  }

  // Create posts
  const postData = [
    {
      title: 'Getting Started with Next.js 15',
      slug: 'getting-started-with-nextjs-15',
      content: {
        root: {
          type: 'root',
          children: [
            { type: 'heading', children: [{ type: 'text', text: 'Introduction to Next.js 15', version: 1 }], tag: 'h2', version: 1 },
            { type: 'paragraph', children: [{ type: 'text', text: 'Next.js 15 brings exciting new features including improved performance, better developer experience, and enhanced caching capabilities. The App Router continues to mature with better streaming support and server components.', version: 1 }], version: 1 },
            { type: 'heading', children: [{ type: 'text', text: 'Key Features', version: 1 }], tag: 'h2', version: 1 },
            { type: 'paragraph', children: [{ type: 'text', text: 'Some of the key features include Turbopack for faster development builds, improved caching strategies, and better support for React Server Components.', version: 1 }], version: 1 },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
      excerpt: 'Learn how to build modern web applications with Next.js 15.',
      status: 'published',
      publishedDate: '2025-01-15',
      author: admin.id,
      categories: [categories[0].id, categories[4].id],
      tags: [tags[0].id, tags[2].id, tags[3].id],
      seoTitle: 'Getting Started with Next.js 15 - Complete Guide',
      seoDescription: 'A comprehensive guide to building applications with Next.js 15.',
      views: 245,
    },
    {
      title: 'Mastering TypeScript in 2025',
      slug: 'mastering-typescript-2025',
      content: {
        root: {
          type: 'root',
          children: [
            { type: 'heading', children: [{ type: 'text', text: 'Why TypeScript?', version: 1 }], tag: 'h2', version: 1 },
            { type: 'paragraph', children: [{ type: 'text', text: 'TypeScript has become the industry standard for building scalable JavaScript applications. With better type inference and new features in TypeScript 5.x, its more powerful than ever.', version: 1 }], version: 1 },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
      excerpt: 'Deep dive into TypeScript features and best practices.',
      status: 'published',
      publishedDate: '2025-01-20',
      author: editor.id,
      categories: [categories[0].id],
      tags: [tags[0].id, tags[1].id],
      seoTitle: 'Mastering TypeScript - Advanced Guide 2025',
      seoDescription: 'Learn advanced TypeScript patterns and techniques.',
      views: 189,
    },
    {
      title: 'The Art of UI Design',
      slug: 'art-of-ui-design',
      content: {
        root: {
          type: 'root',
          children: [
            { type: 'paragraph', children: [{ type: 'text', text: 'Good design is about solving problems and creating delightful user experiences. In this article, we explore the fundamental principles that make interfaces beautiful and functional.', version: 1 }], version: 1 },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
      excerpt: 'Exploring the principles of effective UI design.',
      status: 'published',
      publishedDate: '2025-02-01',
      author: admin.id,
      categories: [categories[1].id],
      tags: [tags[4].id],
      seoTitle: 'The Art of UI Design - Principles and Practices',
      seoDescription: 'Learn the fundamentals of creating beautiful user interfaces.',
      views: 156,
    },
    {
      title: 'Building a Startup from Scratch',
      slug: 'building-startup-from-scratch',
      content: {
        root: {
          type: 'root',
          children: [
            { type: 'paragraph', children: [{ type: 'text', text: 'Starting a business requires careful planning, execution, and perseverance. This guide walks you through the essential steps from ideation to launch.', version: 1 }], version: 1 },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
      excerpt: 'Essential steps to launch your own startup.',
      status: 'published',
      publishedDate: '2025-02-10',
      author: editor.id,
      categories: [categories[2].id],
      tags: [],
      seoTitle: 'Building a Startup - Complete Guide',
      seoDescription: 'Everything you need to know about starting your own business.',
      views: 98,
    },
    {
      title: 'Healthy Habits for Developers',
      slug: 'healthy-habits-developers',
      content: {
        root: {
          type: 'root',
          children: [
            { type: 'paragraph', children: [{ type: 'text', text: 'Maintaining good health is crucial for long-term productivity and well-being. Here are practical tips for developers to stay healthy while coding all day.', version: 1 }], version: 1 },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
      excerpt: 'Tips for staying healthy while coding all day.',
      status: 'published',
      publishedDate: '2025-02-15',
      author: admin.id,
      categories: [categories[3].id],
      tags: [],
      seoTitle: 'Healthy Habits for Developers - Wellness Guide',
      seoDescription: 'Discover how to maintain a healthy lifestyle as a developer.',
      views: 67,
    },
    {
      title: 'Advanced React Patterns',
      slug: 'advanced-react-patterns',
      content: {
        root: {
          type: 'root',
          children: [
            { type: 'heading', children: [{ type: 'text', text: 'Compound Components', version: 1 }], tag: 'h2', version: 1 },
            { type: 'paragraph', children: [{ type: 'text', text: 'Learn advanced React patterns to write more maintainable and reusable code. This covers compound components, render props, and custom hooks.', version: 1 }], version: 1 },
          ],
          direction: 'ltr',
          format: '',
          indent: 0,
          version: 1,
        },
      },
      excerpt: 'Explore advanced patterns for building robust React applications.',
      status: 'draft',
      author: editor.id,
      categories: [categories[0].id, categories[4].id],
      tags: [tags[2].id, tags[1].id],
      seoTitle: 'Advanced React Patterns - Expert Tutorial',
      seoDescription: 'Master advanced React patterns for production applications.',
      views: 0,
    },
  ]

  const posts = []
  for (const post of postData) {
    try {
      const createdPost = await payload.create({ collection: 'posts', data: post })
      posts.push(createdPost)
      console.log('Created post:', post.title)
    } catch (e: any) {
      if (e.message?.includes('unique')) {
        const found = await payload.find({ collection: 'posts', where: { slug: { equals: post.slug } } })
        posts.push(found.docs[0])
        console.log('Post already exists:', post.title)
      } else {
        throw e
      }
    }
  }

  // Create comments
  if (posts.length >= 2) {
    const commentData = [
      { content: 'Great article! Very helpful for beginners.', author: editor.id, post: posts[0].id, status: 'approved' },
      { content: 'Thanks for sharing this guide!', author: admin.id, post: posts[0].id, status: 'approved' },
      { content: 'TypeScript is indeed essential for modern development.', author: admin.id, post: posts[1].id, status: 'approved' },
      { content: 'Looking forward to more design content!', author: editor.id, post: posts.length > 2 ? posts[2].id : posts[0].id, status: 'pending' },
    ]

    for (const comment of commentData) {
      try {
        await payload.create({ collection: 'comments', data: comment })
        console.log('Created comment on post:', comment.post)
      } catch (e) {
        console.log('Comment creation skipped (may already exist)')
      }
    }
  }

  console.log('\nSeed completed successfully!')
  console.log('Login: admin@blog.com / admin123')
  process.exit(0)
}

run().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
