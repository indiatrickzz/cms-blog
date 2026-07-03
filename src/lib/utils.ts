export function formatDate(date: string): string {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function generateSlug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength).trimEnd() + '...'
}

export function getImageUrl(media: any): string {
  if (!media?.url) return '/placeholder.jpg'
  if (media.url.startsWith('http')) return media.url
  const siteUrl = process.env.SITE_URL || ''
  return `${siteUrl}${media.url}`
}
