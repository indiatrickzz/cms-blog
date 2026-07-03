# 3D Blog CMS - Full-Stack High-End Blog with Admin Dashboard

A cutting-edge, high-performance blog CMS combining a modern Next.js frontend with immersive 3D visualizations and a comprehensive all-in-one admin panel.

## Tech Stack

- **Frontend**: Next.js 15 (App Router) + TypeScript
- **Styling**: Tailwind CSS (dark/light mode)
- **CMS**: Payload CMS v3 (self-hosted)
- **Database**: PostgreSQL
- **3D Graphics**: Three.js via React Three Fiber + Drei
- **Charts**: Recharts
- **Search**: Fuse.js
- **Email**: Nodemailer
- **Hosting**: Vercel

## Features

### Admin Panel (`/admin`)
- Analytics Dashboard with traffic charts
- Content Management (Rich text editor, CRUD for posts)
- Media Library with drag-drop uploads
- User Management with RBAC (Admin/Editor/Viewer)
- Category & Tag management
- Comment moderation
- Global Settings (site name, social links, GA tracking)
- SEO Management (meta tags, sitemap, robots.txt)

### 3D Frontend
- Immersive 3D Hero Section with floating TorusKnot
- 3D Post Cards with tilt/hover effects
- Animated particle background
- Mouse parallax effects
- All 3D assets lazy-loaded for performance

### Built-in Integrations
- Full-text search (Fuse.js)
- Auto-generated sitemap.xml and rss.xml
- Contact form with email (Nodemailer)
- Dark/Light mode toggle
- View counter for posts

## Quick Start

### 1. Clone & Install

```bash
cd "my blog/blog-cms"
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in:

```bash
cp .env.example .env
```

Required variables:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/blog_cms
PAYLOAD_SECRET=your-super-secret-key-here
SITE_URL=http://localhost:3000

# Email (optional - for contact form)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
```

### 3. Database Setup

Create a PostgreSQL database, then update `DATABASE_URL` in `.env`.

For local development, you can use:
- **Docker**: `docker run --name blog-db -e POSTGRES_PASSWORD=password -e POSTGRES_DB=blog_cms -p 5432:5432 -d postgres`
- **Neon.tech**: Free serverless PostgreSQL
- **Supabase**: Free PostgreSQL hosting

### 4. Seed Database

```bash
npm run seed
```

This creates:
- Admin user: `admin@blog.com` / `admin123`
- 5 categories (Technology, Design, Business, Lifestyle, Tutorial)
- 10 tags
- 6 sample blog posts with content
- Sample comments

### 5. Run Development Server

```bash
npm run dev
```

- **Frontend**: http://localhost:3000
- **Admin Panel**: http://localhost:3000/admin

## Project Structure

```
blog-cms/
├── src/
│   ├── app/
│   │   ├── (frontend)/          # Public blog pages
│   │   │   ├── page.tsx         # Homepage with 3D hero
│   │   │   ├── blog/            # Blog listing & posts
│   │   │   ├── about/           # About page
│   │   │   └── contact/         # Contact page
│   │   ├── (admin)/             # Admin dashboard
│   │   │   └── admin/
│   │   │       ├── dashboard/   # Analytics dashboard
│   │   │       ├── posts/       # Post management
│   │   │       ├── categories/  # Category CRUD
│   │   │       ├── tags/        # Tag CRUD
│   │   │       ├── media/       # Media library
│   │   │       ├── users/       # User management
│   │   │       ├── comments/    # Comment moderation
│   │   │       └── settings/    # Global settings
│   │   ├── (payload)/           # Payload CMS admin
│   │   └── api/                 # API routes
│   ├── collections/             # Payload collections
│   │   ├── Users.ts
│   │   ├── Posts.ts
│   │   ├── Categories.ts
│   │   ├── Tags.ts
│   │   ├── Media.ts
│   │   └── Comments.ts
│   ├── components/
│   │   ├── 3d/                  # Three.js components
│   │   ├── admin/               # Admin UI components
│   │   └── frontend/            # Blog UI components
│   ├── context/                 # React contexts
│   ├── lib/                     # Utility functions
│   └── payload.config.ts        # Payload configuration
├── public/                      # Static assets
├── vercel.json                  # Vercel deployment config
└── .env.example                 # Environment variables template
```

## Deployment to Vercel

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/yourusername/blog-cms.git
git push -u origin main
```

### 2. Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Import your GitHub repository
3. Add environment variables:
   - `DATABASE_URL` - Your PostgreSQL connection string
   - `PAYLOAD_SECRET` - A random secret key
   - `SITE_URL` - Your Vercel deployment URL
4. Deploy!

### 3. Seed Production Database

After deployment, run the seed script against your production database:

```bash
DATABASE_URL=your-production-url npm run seed
```

## API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/api/posts` | GET | Fetch all posts |
| `/api/posts/:slug` | GET | Fetch single post |
| `/api/categories` | GET | Fetch all categories |
| `/api/tags` | GET | Fetch all tags |
| `/api/search?q=term` | GET | Search posts |
| `/api/contact` | POST | Send contact email |
| `/api/views` | POST | Increment post views |
| `/sitemap.xml` | GET | Auto-generated sitemap |
| `/rss.xml` | GET | RSS feed |
| `/robots.txt` | GET | Robots.txt |

## Customization

### Changing the 3D Scene
Edit `src/components/3d/HeroScene.tsx` to modify the 3D object, materials, or animation.

### Adding New Collections
1. Create a new file in `src/collections/`
2. Add it to `payload.config.ts` in the `collections` array

### Modifying the Admin Dashboard
Edit files in `src/app/(admin)/admin/dashboard/` to customize metrics and charts.

## Performance

- All 3D components use `next/dynamic` with `ssr: false`
- Images are optimized via Next.js Image component
- API routes use caching headers
- Lazy loading for all heavy components

## License

MIT
