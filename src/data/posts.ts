export interface Post {
  id: number
  title: string
  slug: string
  excerpt: string
  content: string
  category: string
  tags: string[]
  author: string
  date: string
  image: string
  views: number
  status: 'published' | 'draft'
}

export const categories = [
  { name: 'Technology', slug: 'technology', color: 'bg-blue-500' },
  { name: 'Design', slug: 'design', color: 'bg-purple-500' },
  { name: 'Business', slug: 'business', color: 'bg-green-500' },
  { name: 'Lifestyle', slug: 'lifestyle', color: 'bg-orange-500' },
  { name: 'Tutorial', slug: 'tutorial', color: 'bg-red-500' },
  { name: 'AI', slug: 'ai', color: 'bg-cyan-500' },
]

export const tags = ['JavaScript', 'TypeScript', 'React', 'Next.js', 'CSS', 'Node.js', 'Python', 'AI', 'Machine Learning', 'Web Dev', 'Mobile', 'DevOps', 'Database', 'API', 'Security']

// Using smaller compressed images (400x250 instead of 800x400)
export const posts: Post[] = [
  {
    id: 1, title: 'Getting Started with Next.js 15', slug: 'getting-started-with-nextjs-15',
    excerpt: 'Learn how to build modern web applications with Next.js 15 and the App Router.',
    content: '<h2>Introduction to Next.js 15</h2><p>Next.js 15 brings exciting new features including improved performance, better developer experience, and enhanced caching capabilities.</p><h2>Key Features</h2><ul><li>Turbopack for faster builds</li><li>Improved Server Components</li><li>Better caching strategies</li><li>Enhanced streaming support</li></ul><p>The App Router continues to mature with better streaming support and server components.</p>',
    category: 'Technology', tags: ['Next.js', 'React', 'JavaScript'], author: 'Admin',
    date: '2025-01-15', image: 'https://picsum.photos/seed/nextjs/400/250', views: 245, status: 'published'
  },
  {
    id: 2, title: 'Mastering TypeScript in 2025', slug: 'mastering-typescript-2025',
    excerpt: 'Deep dive into TypeScript features and best practices for modern development.',
    content: '<h2>Why TypeScript?</h2><p>TypeScript has become the industry standard for building scalable JavaScript applications.</p><h2>Advanced Patterns</h2><p>Learn about generics, utility types, and conditional types.</p>',
    category: 'Technology', tags: ['TypeScript', 'JavaScript'], author: 'Editor',
    date: '2025-01-20', image: 'https://picsum.photos/seed/typescript/400/250', views: 189, status: 'published'
  },
  {
    id: 3, title: 'The Art of UI Design', slug: 'art-of-ui-design',
    excerpt: 'Exploring the principles of effective UI design and user experience.',
    content: '<h2>Design Principles</h2><p>Good design is about solving problems and creating delightful user experiences.</p><h2>Color Theory</h2><p>Understanding color psychology and creating harmonious palettes.</p>',
    category: 'Design', tags: ['CSS', 'Web Dev'], author: 'Admin',
    date: '2025-02-01', image: 'https://picsum.photos/seed/design/400/250', views: 156, status: 'published'
  },
  {
    id: 4, title: 'Building a Startup from Scratch', slug: 'building-startup-from-scratch',
    excerpt: 'Essential steps to launch your own startup successfully.',
    content: '<h2>Planning Your Startup</h2><p>Starting a business requires careful planning, execution, and perseverance.</p><h2>Funding</h2><p>Explore different funding options from bootstrapping to venture capital.</p>',
    category: 'Business', tags: ['Business'], author: 'Editor',
    date: '2025-02-10', image: 'https://picsum.photos/seed/startup/400/250', views: 98, status: 'published'
  },
  {
    id: 5, title: 'Healthy Habits for Developers', slug: 'healthy-habits-developers',
    excerpt: 'Tips for staying healthy while coding all day.',
    content: '<h2>Ergonomics</h2><p>Set up your workspace for maximum comfort and productivity.</p><h2>Exercise</h2><p>Regular breaks and stretching can prevent repetitive strain injuries.</p>',
    category: 'Lifestyle', tags: ['Lifestyle'], author: 'Admin',
    date: '2025-02-15', image: 'https://picsum.photos/seed/health/400/250', views: 67, status: 'published'
  },
  {
    id: 6, title: 'Advanced React Patterns', slug: 'advanced-react-patterns',
    excerpt: 'Learn advanced React patterns for production applications.',
    content: '<h2>Compound Components</h2><p>Build flexible and reusable component APIs.</p><h2>Custom Hooks</h2><p>Extract complex logic into reusable hooks.</p>',
    category: 'Tutorial', tags: ['React', 'JavaScript'], author: 'Editor',
    date: '2025-02-20', image: 'https://picsum.photos/seed/react/400/250', views: 312, status: 'published'
  },
  {
    id: 7, title: 'Introduction to Machine Learning', slug: 'introduction-machine-learning',
    excerpt: 'A beginner-friendly guide to understanding ML concepts.',
    content: '<h2>What is ML?</h2><p>Machine learning is a subset of AI that enables systems to learn from data.</p><h2>Types of ML</h2><p>Supervised, unsupervised, and reinforcement learning.</p>',
    category: 'AI', tags: ['AI', 'Machine Learning', 'Python'], author: 'Admin',
    date: '2025-03-01', image: 'https://picsum.photos/seed/ml/400/250', views: 421, status: 'published'
  },
  {
    id: 8, title: 'CSS Grid vs Flexbox', slug: 'css-grid-vs-flexbox',
    excerpt: 'When to use CSS Grid and when to use Flexbox.',
    content: '<h2>Understanding Layout Systems</h2><p>Both CSS Grid and Flexbox are powerful layout systems, but they serve different purposes.</p><h2>When to Use Grid</h2><p>Grid is best for two-dimensional layouts.</p>',
    category: 'Tutorial', tags: ['CSS', 'Web Dev'], author: 'Editor',
    date: '2025-03-05', image: 'https://picsum.photos/seed/css/400/250', views: 178, status: 'published'
  },
  {
    id: 9, title: 'Building REST APIs with Node.js', slug: 'building-rest-apis-nodejs',
    excerpt: 'Complete guide to building RESTful APIs with Express and Node.js.',
    content: '<h2>Setting Up Express</h2><p>Learn how to create a robust API server with Express.js.</p><h2>CRUD Operations</h2><p>Implement Create, Read, Update, and Delete operations.</p>',
    category: 'Tutorial', tags: ['Node.js', 'API', 'JavaScript'], author: 'Admin',
    date: '2025-03-10', image: 'https://picsum.photos/seed/api/400/250', views: 234, status: 'published'
  },
  {
    id: 10, title: 'The Future of Web Development', slug: 'future-web-development',
    excerpt: 'Exploring emerging trends and technologies in web development.',
    content: '<h2>WebAssembly</h2><p>Running high-performance code in the browser.</p><h2>Edge Computing</h2><p>Moving computation closer to the user.</p>',
    category: 'Technology', tags: ['Web Dev', 'JavaScript'], author: 'Editor',
    date: '2025-03-15', image: 'https://picsum.photos/seed/future/400/250', views: 567, status: 'published'
  },
  {
    id: 11, title: 'Mobile-First Design Strategy', slug: 'mobile-first-design',
    excerpt: 'Why mobile-first approach is crucial for modern web design.',
    content: '<h2>Mobile Usage Stats</h2><p>Over 60% of web traffic comes from mobile devices.</p><h2>Responsive Design</h2><p>Build layouts that work on all screen sizes.</p>',
    category: 'Design', tags: ['CSS', 'Mobile', 'Web Dev'], author: 'Admin',
    date: '2025-03-20', image: 'https://picsum.photos/seed/mobile/400/250', views: 145, status: 'published'
  },
  {
    id: 12, title: 'DevOps Best Practices', slug: 'devops-best-practices',
    excerpt: 'Essential DevOps practices for modern development teams.',
    content: '<h2>CI/CD Pipelines</h2><p>Automate your build, test, and deployment process.</p><h2>Containerization</h2><p>Use Docker for consistent development environments.</p>',
    category: 'Technology', tags: ['DevOps', 'Docker'], author: 'Editor',
    date: '2025-03-25', image: 'https://picsum.photos/seed/devops/400/250', views: 198, status: 'published'
  },
  {
    id: 13, title: 'Database Design Fundamentals', slug: 'database-design-fundamentals',
    excerpt: 'Learn the basics of database design and normalization.',
    content: '<h2>Normalization</h2><p>Organize data to reduce redundancy and improve integrity.</p><h2>Indexing</h2><p>Optimize query performance with proper indexing strategies.</p>',
    category: 'Tutorial', tags: ['Database', 'SQL'], author: 'Admin',
    date: '2025-04-01', image: 'https://picsum.photos/seed/database/400/250', views: 167, status: 'published'
  },
  {
    id: 14, title: 'Cybersecurity for Developers', slug: 'cybersecurity-developers',
    excerpt: 'Essential security practices every developer should know.',
    content: '<h2>OWASP Top 10</h2><p>Understanding the most common security vulnerabilities.</p><h2>Authentication</h2><p>Implement secure authentication and authorization.</p>',
    category: 'Technology', tags: ['Security', 'Web Dev'], author: 'Editor',
    date: '2025-04-05', image: 'https://picsum.photos/seed/security/400/250', views: 289, status: 'published'
  },
  {
    id: 15, title: 'Python for Data Science', slug: 'python-data-science',
    excerpt: 'Getting started with Python for data analysis and visualization.',
    content: '<h2>Pandas & NumPy</h2><p>Essential libraries for data manipulation.</p><h2>Matplotlib</h2><p>Create beautiful data visualizations.</p>',
    category: 'AI', tags: ['Python', 'AI', 'Machine Learning'], author: 'Admin',
    date: '2025-04-10', image: 'https://picsum.photos/seed/python/400/250', views: 356, status: 'published'
  },
  {
    id: 16, title: 'Remote Work Productivity Tips', slug: 'remote-work-productivity',
    excerpt: 'Maximize your productivity while working from home.',
    content: '<h2>Time Management</h2><p>Use techniques like Pomodoro to stay focused.</p><h2>Workspace Setup</h2><p>Create a dedicated workspace for better work-life balance.</p>',
    category: 'Lifestyle', tags: ['Lifestyle', 'Productivity'], author: 'Editor',
    date: '2025-04-15', image: 'https://picsum.photos/seed/remote/400/250', views: 234, status: 'published'
  },
  {
    id: 17, title: 'GraphQL vs REST API', slug: 'graphql-vs-rest',
    excerpt: 'Comparing GraphQL and REST for API development.',
    content: '<h2>REST Limitations</h2><p>Over-fetching and under-fetching data.</p><h2>GraphQL Benefits</h2><p>Request exactly the data you need in a single query.</p>',
    category: 'Tutorial', tags: ['API', 'GraphQL', 'Node.js'], author: 'Admin',
    date: '2025-04-20', image: 'https://picsum.photos/seed/graphql/400/250', views: 178, status: 'published'
  },
  {
    id: 18, title: 'UI Animation Best Practices', slug: 'ui-animation-best-practices',
    excerpt: 'Create engaging user experiences with smooth animations.',
    content: '<h2>Performance</h2><p>Use CSS transforms and opacity for smooth animations.</p><h2>Timing Functions</h2><p>Choose the right easing for natural motion.</p>',
    category: 'Design', tags: ['CSS', 'JavaScript', 'Web Dev'], author: 'Editor',
    date: '2025-04-25', image: 'https://picsum.photos/seed/animation/400/250', views: 145, status: 'published'
  },
  {
    id: 19, title: 'Building a SaaS Product', slug: 'building-saas-product',
    excerpt: 'Guide to building and launching a successful SaaS product.',
    content: '<h2>MVP Strategy</h2><p>Build a minimum viable product to validate your idea.</p><h2>Pricing Models</h2><p>Choose the right pricing strategy for your market.</p>',
    category: 'Business', tags: ['Business', 'SaaS'], author: 'Admin',
    date: '2025-05-01', image: 'https://picsum.photos/seed/saas/400/250', views: 267, status: 'published'
  },
  {
    id: 20, title: 'Next.js Server Components Deep Dive', slug: 'nextjs-server-components',
    excerpt: 'Understanding and using React Server Components in Next.js.',
    content: '<h2>Server vs Client Components</h2><p>Learn when to use server components and when to use client components.</p><h2>Data Fetching</h2><p>Fetch data directly in server components without client-side JavaScript.</p>',
    category: 'Tutorial', tags: ['Next.js', 'React', 'JavaScript'], author: 'Editor',
    date: '2025-05-05', image: 'https://picsum.photos/seed/server/400/250', views: 389, status: 'published'
  },
  {
    id: 21, title: 'Docker for Beginners', slug: 'docker-beginners',
    excerpt: 'Getting started with Docker containerization.',
    content: '<h2>What is Docker?</h2><p>Containerization platform for building and running applications.</p><h2>Dockerfile</h2><p>Learn to create Docker images for your applications.</p>',
    category: 'Tutorial', tags: ['DevOps', 'Docker'], author: 'Admin',
    date: '2025-05-10', image: 'https://picsum.photos/seed/docker/400/250', views: 234, status: 'published'
  },
  {
    id: 22, title: 'AI-Powered Web Applications', slug: 'ai-powered-web-apps',
    excerpt: 'Integrate AI capabilities into your web applications.',
    content: '<h2>OpenAI API</h2><p>Use GPT models to add intelligent features to your apps.</p><h2>Image Generation</h2><p>Integrate DALL-E and Stable Diffusion for image creation.</p>',
    category: 'AI', tags: ['AI', 'Web Dev', 'API'], author: 'Editor',
    date: '2025-05-15', image: 'https://picsum.photos/seed/ai/400/250', views: 456, status: 'published'
  },
  {
    id: 23, title: 'Portfolio Website Design Tips', slug: 'portfolio-design-tips',
    excerpt: 'Create an impressive portfolio website that stands out.',
    content: '<h2>Showcase Your Best Work</h2><p>Quality over quantity - highlight your strongest projects.</p><h2>Personal Branding</h2><p>Develop a consistent visual identity across your portfolio.</p>',
    category: 'Design', tags: ['Design', 'Web Dev'], author: 'Admin',
    date: '2025-05-20', image: 'https://picsum.photos/seed/portfolio/400/250', views: 178, status: 'published'
  },
  {
    id: 24, title: 'State Management in React', slug: 'state-management-react',
    excerpt: 'Compare different state management solutions for React.',
    content: '<h2>Context API</h2><p>Built-in state management for simple applications.</p><h2>Zustand & Redux</h2><p>External libraries for complex state management needs.</p>',
    category: 'Tutorial', tags: ['React', 'JavaScript'], author: 'Editor',
    date: '2025-05-25', image: 'https://picsum.photos/seed/state/400/250', views: 289, status: 'draft'
  },
]
