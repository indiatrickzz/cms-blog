import Link from 'next/link'
import Image from 'next/image'

interface PostCardProps {
  title: string
  excerpt: string
  slug: string
  image?: string
  category?: string
  date?: string
}

export default function PostCard({ title, excerpt, slug, image, category, date }: PostCardProps) {
  return (
    <Link href={`/blog/${slug}`}>
      <div className="bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 hover:-translate-y-1">
        <div className="relative h-48 overflow-hidden">
          {image ? (
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-indigo-500 to-purple-600" />
          )}
          {category && (
            <span className="absolute top-4 left-4 px-3 py-1 bg-indigo-600 text-white text-xs font-semibold rounded-full">
              {category}
            </span>
          )}
        </div>
        <div className="p-6">
          {date && (
            <time className="text-sm text-gray-500 dark:text-gray-400">
              {new Date(date).toLocaleDateString('en-US', {
                month: 'long',
                day: 'numeric',
                year: 'numeric',
              })}
            </time>
          )}
          <h3 className="mt-2 text-xl font-bold text-gray-900 dark:text-white hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors line-clamp-2">
            {title}
          </h3>
          <p className="mt-3 text-gray-600 dark:text-gray-300 text-sm line-clamp-3">
            {excerpt}
          </p>
          <div className="mt-4 flex items-center text-indigo-600 dark:text-indigo-400 font-medium text-sm">
            Read More
            <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  )
}
