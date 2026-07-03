import Fuse from 'fuse.js'

interface SearchablePost {
  id: string
  title: string
  excerpt?: string
  slug: string
  content?: any
}

export function createSearchIndex(posts: SearchablePost[]) {
  return new Fuse(posts, {
    keys: ['title', 'excerpt', 'slug'],
    threshold: 0.3,
    includeScore: true,
  })
}

export function searchPosts(index: Fuse<SearchablePost>, query: string) {
  const results = index.search(query)
  return results.map((result) => ({
    ...result.item,
    score: result.score,
  }))
}
