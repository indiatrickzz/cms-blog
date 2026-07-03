'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

interface SearchResult {
  id: string
  title: string
  slug: string
  excerpt?: string
}

interface SearchContextType {
  query: string
  setQuery: (q: string) => void
  results: SearchResult[]
  setResults: (r: SearchResult[]) => void
  isOpen: boolean
  setIsOpen: (open: boolean) => void
}

const SearchContext = createContext<SearchContextType | undefined>(undefined)

export function SearchProvider({ children }: { children: ReactNode }) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<SearchResult[]>([])
  const [isOpen, setIsOpen] = useState(false)

  return (
    <SearchContext.Provider value={{ query, setQuery, results, setResults, isOpen, setIsOpen }}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (!context) throw new Error('useSearch must be used within SearchProvider')
  return context
}
