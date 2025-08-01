'use client'

import { createContext, useContext, useState, ReactNode } from 'react'

export interface Product {
  id: string
  title: string
  price: number
  originalPrice?: number
  discount?: number
  rating: number
  reviewCount: number
  imageUrl: string
  category: string
  hasReflection?: boolean
}

interface SearchFilters {
  category: string
  minPrice: number
  maxPrice: number
  sortBy: 'name' | 'price-low' | 'price-high' | 'rating' | 'popularity'
}

interface SearchState {
  query: string
  filters: SearchFilters
  results: Product[]
  isSearching: boolean
  showFilters: boolean
}

const SearchContext = createContext<{
  state: SearchState
  setQuery: (query: string) => void
  setFilters: (filters: Partial<SearchFilters>) => void
  setResults: (results: Product[]) => void
  setIsSearching: (isSearching: boolean) => void
  setShowFilters: (show: boolean) => void
  clearSearch: () => void
} | null>(null)

const initialFilters: SearchFilters = {
  category: 'all',
  minPrice: 0,
  maxPrice: 1000,
  sortBy: 'popularity',
}

const initialState: SearchState = {
  query: '',
  filters: initialFilters,
  results: [],
  isSearching: false,
  showFilters: false,
}

export function SearchProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<SearchState>(initialState)

  const setQuery = (query: string) => {
    setState(prev => ({ ...prev, query }))
  }

  const setFilters = (newFilters: Partial<SearchFilters>) => {
    setState(prev => ({
      ...prev,
      filters: { ...prev.filters, ...newFilters }
    }))
  }

  const setResults = (results: Product[]) => {
    setState(prev => ({ ...prev, results }))
  }

  const setIsSearching = (isSearching: boolean) => {
    setState(prev => ({ ...prev, isSearching }))
  }

  const setShowFilters = (showFilters: boolean) => {
    setState(prev => ({ ...prev, showFilters }))
  }

  const clearSearch = () => {
    setState(initialState)
  }

  return (
    <SearchContext.Provider value={{
      state,
      setQuery,
      setFilters,
      setResults,
      setIsSearching,
      setShowFilters,
      clearSearch,
    }}>
      {children}
    </SearchContext.Provider>
  )
}

export function useSearch() {
  const context = useContext(SearchContext)
  if (!context) {
    throw new Error('useSearch must be used within a SearchProvider')
  }
  return context
}
