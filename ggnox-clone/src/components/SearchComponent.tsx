'use client'

import { useState, useEffect, useRef } from 'react'
import { Search, X, Filter, SlidersHorizontal } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useSearch, type Product } from '@/contexts/SearchContext'
import ProductCard from './ProductCard'
import Link from 'next/link'

// Mock database - em um app real, isso viria de uma API
const allProducts: Product[] = [
  // Roblox
  {
    id: '1200-robux-3',
    title: '1200 ROBUX',
    price: 24.90,
    rating: 4,
    reviewCount: 108,
    imageUrl: 'https://ext.same-assets.com/970856706/4062219602.png',
    category: 'Roblox',
    hasReflection: true,
  },
  {
    id: '2100-robux-5',
    title: '2100 ROBUX',
    price: 35.90,
    rating: 4.5,
    reviewCount: 71,
    imageUrl: 'https://ext.same-assets.com/970856706/3043805994.png',
    category: 'Roblox',
    hasReflection: true,
  },
  // Valorant
  {
    id: '1200-vp-27',
    title: '1200 VP',
    price: 29.90,
    rating: 4.5,
    reviewCount: 99,
    imageUrl: 'https://ext.same-assets.com/970856706/2469324743.png',
    category: 'Valorant',
    hasReflection: true,
  },
  {
    id: '5500-vp-30',
    title: '5500 VP',
    price: 89.90,
    originalPrice: 129.99,
    discount: 31,
    rating: 4.5,
    reviewCount: 47,
    imageUrl: 'https://ext.same-assets.com/970856706/349074574.png',
    category: 'Valorant',
    hasReflection: true,
  },
  // Free Fire
  {
    id: '1060-diamantes-33',
    title: '1060 DIAMANTES',
    price: 25.90,
    originalPrice: 34.90,
    discount: 26,
    rating: 4.5,
    reviewCount: 110,
    imageUrl: 'https://ext.same-assets.com/970856706/921618398.png',
    category: 'Free Fire',
  },
  {
    id: 'cala-angelical-32',
    title: 'CALA ANGELICAL',
    price: 49.90,
    originalPrice: 69.90,
    discount: 29,
    rating: 4.5,
    reviewCount: 152,
    imageUrl: 'https://ext.same-assets.com/970856706/2692171678.png',
    category: 'Free Fire',
  },
  // Fortnite
  {
    id: '2800-vbucks-13',
    title: '2800 VBUCKS',
    price: 35.90,
    originalPrice: 35.99,
    discount: 1,
    rating: 4.5,
    reviewCount: 37,
    imageUrl: 'https://ext.same-assets.com/970856706/2485294963.png',
    category: 'Fortnite',
    hasReflection: true,
  },
  {
    id: 'wild-cat-bundle-37',
    title: 'Wild Cat [BUNDLE]',
    price: 179.90,
    originalPrice: 229.99,
    discount: 22,
    rating: 4.5,
    reviewCount: 27,
    imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
    category: 'Fortnite',
  },
  // League of Legends
  {
    id: '1380-rp-21',
    title: '1380 RP',
    price: 29.90,
    originalPrice: 39.90,
    discount: 25,
    rating: 4.5,
    reviewCount: 61,
    imageUrl: 'https://ext.same-assets.com/970856706/199269125.png',
    category: 'League of Legends',
  },
  // Brawl Stars
  {
    id: '170-gemas-16',
    title: '170 GEMAS',
    price: 19.90,
    originalPrice: 21.99,
    discount: 10,
    rating: 4.5,
    reviewCount: 76,
    imageUrl: 'https://ext.same-assets.com/970856706/1123835598.png',
    category: 'Brawl Stars',
  },
]

export default function SearchComponent() {
  const [localQuery, setLocalQuery] = useState('')
  const [showResults, setShowResults] = useState(false)
  const [filteredResults, setFilteredResults] = useState<Product[]>([])
  const searchRef = useRef<HTMLDivElement>(null)
  const { state, setQuery, setFilters, setShowFilters } = useSearch()

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setShowResults(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (localQuery.length > 0) {
      const filtered = allProducts.filter(product => {
        const matchesQuery = product.title.toLowerCase().includes(localQuery.toLowerCase()) ||
                           product.category.toLowerCase().includes(localQuery.toLowerCase())

        const matchesCategory = state.filters.category === 'all' ||
                               product.category.toLowerCase() === state.filters.category.toLowerCase()

        const matchesPrice = product.price >= state.filters.minPrice &&
                            product.price <= state.filters.maxPrice

        return matchesQuery && matchesCategory && matchesPrice
      })

      // Sort results
      const sorted = [...filtered].sort((a, b) => {
        switch (state.filters.sortBy) {
          case 'name':
            return a.title.localeCompare(b.title)
          case 'price-low':
            return a.price - b.price
          case 'price-high':
            return b.price - a.price
          case 'rating':
            return b.rating - a.rating
          case 'popularity':
          default:
            return b.reviewCount - a.reviewCount
        }
      })

      setFilteredResults(sorted.slice(0, 8)) // Limit to 8 results
      setShowResults(true)
    } else {
      setShowResults(false)
      setFilteredResults([])
    }
  }, [localQuery, state.filters])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    setLocalQuery(value)
    setQuery(value)
  }

  const handleSearch = () => {
    if (localQuery.trim()) {
      // Redirect to search results page
      const url = `/search?q=${encodeURIComponent(localQuery)}`
      window.location.href = url
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  const clearSearch = () => {
    setLocalQuery('')
    setQuery('')
    setShowResults(false)
  }

  return (
    <div ref={searchRef} className="relative w-full max-w-md mx-auto md:max-w-lg">
      <div className="search-container relative">
        <Input
          type="text"
          placeholder="O que está buscando?"
          value={localQuery}
          onChange={handleInputChange}
          onFocus={() => localQuery && setShowResults(true)}
          onKeyPress={handleKeyPress}
          className="w-full bg-transparent border-[#ccc0ab] text-white placeholder-gray-400 rounded-full pl-4 pr-20 py-3 focus:ring-2 focus:ring-[#47a6a1] focus:border-transparent"
        />

        <div className="absolute right-2 top-1/2 transform -translate-y-1/2 flex gap-1">
          {localQuery && (
            <Button
              size="icon"
              variant="ghost"
              onClick={clearSearch}
              className="h-8 w-8 text-gray-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </Button>
          )}

          <Button
            size="icon"
            variant="ghost"
            onClick={() => setShowFilters(!state.showFilters)}
            className="h-8 w-8 text-gray-400 hover:text-white"
          >
            <SlidersHorizontal className="h-4 w-4" />
          </Button>

          <Button
            size="icon"
            onClick={handleSearch}
            className="bg-[#ccc0ab] hover:bg-[#47a6a1] text-black rounded-full h-8 w-8"
          >
            <Search className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Search Results Dropdown */}
      {showResults && filteredResults.length > 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg shadow-2xl z-50 max-h-96 overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-white font-semibold">
                Resultados para "{localQuery}"
              </h3>
              <Link
                href={`/search?q=${encodeURIComponent(localQuery)}`}
                className="text-[#47a6a1] text-sm hover:underline"
                onClick={() => setShowResults(false)}
              >
                Ver todos
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {filteredResults.map((product) => (
                <SearchResultItem
                  key={product.id}
                  product={product}
                  onSelect={() => setShowResults(false)}
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* No Results */}
      {showResults && localQuery && filteredResults.length === 0 && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg shadow-2xl z-50">
          <div className="p-6 text-center">
            <Search className="w-12 h-12 text-gray-600 mx-auto mb-3" />
            <p className="text-gray-400 mb-2">Nenhum resultado encontrado</p>
            <p className="text-gray-500 text-sm">
              Tente pesquisar por outro termo ou categoria
            </p>
          </div>
        </div>
      )}
    </div>
  )
}

function SearchResultItem({
  product,
  onSelect
}: {
  product: Product
  onSelect: () => void
}) {
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  return (
    <Link
      href={`/product/${product.id}`}
      onClick={onSelect}
      className="flex items-center gap-3 p-3 hover:bg-[#2a2a2a] rounded-lg transition-colors"
    >
      <div className="w-12 h-12 bg-[#2a2a2a] rounded-lg overflow-hidden flex-shrink-0">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex-1 min-w-0">
        <h4 className="text-white text-sm font-medium truncate">
          {product.title}
        </h4>
        <p className="text-gray-400 text-xs">{product.category}</p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[#47a6a1] font-bold text-sm">
            {formatPrice(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-gray-500 text-xs line-through">
              {formatPrice(product.originalPrice)}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
