'use client'

import { useState, useEffect, useMemo } from 'react'
import { ChevronRight, Search } from 'lucide-react'
import { useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useSearch, type Product } from '@/contexts/SearchContext'
import ProductCard from './ProductCard'

// Mock database simplificado
const allProducts: Product[] = [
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

interface SearchResultsProps {
  initialQuery: string
}

export default function SearchResults({ initialQuery }: SearchResultsProps) {
  const searchParams = useSearchParams()
  const urlQuery = searchParams.get('q') || initialQuery
  const [localQuery, setLocalQuery] = useState(urlQuery)

  useEffect(() => {
    setLocalQuery(urlQuery)
  }, [urlQuery])

  // Filter products based on search query
  const filteredProducts = useMemo(() => {
    if (!localQuery) return allProducts

    return allProducts.filter(product =>
      product.title.toLowerCase().includes(localQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(localQuery.toLowerCase())
    )
  }, [localQuery])

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-6">
        <Link href="/" className="text-gray-400 hover:text-[#ccc0ab] transition-colors">
          Página inicial
        </Link>
        <ChevronRight className="w-4 h-4 text-gray-500" />
        <span className="text-white font-medium">
          Busca {localQuery && `por "${localQuery}"`}
        </span>
      </nav>

      {/* Search Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
          {localQuery ? `Resultados para "${localQuery}"` : 'Buscar Produtos'}
        </h1>
        <p className="text-gray-400">
          {filteredProducts.length} produto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
        </p>
      </div>

      {/* Search Input */}
      <div className="mb-8">
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            type="text"
            placeholder="Digite aqui..."
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            className="pl-10 bg-[#2a2a2a] border-[#3a3a3a] text-white placeholder-gray-400"
          />
        </div>
      </div>

      {/* Results */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>
      ) : (
        /* Empty State */
        <div className="text-center py-16">
          <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-white mb-2">
            Nenhum produto encontrado
          </h3>
          <p className="text-gray-400 mb-4">
            Tente buscar por outro termo
          </p>
        </div>
      )}
    </div>
  )
}
