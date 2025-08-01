'use client'

import { ChevronRight } from 'lucide-react'
import Link from 'next/link'
import ProductCard from './ProductCard'

interface CategoryPageProps {
  categoryName: string
  categoryTitle: string
  breadcrumb: { name: string; href?: string }[]
  products: Array<{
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
  }>
}

const sidebarCategories = [
  {
    name: 'Roblox',
    href: '/categoria/roblox',
    subcategories: [],
  },
  {
    name: 'Fortnite',
    href: '/categoria/fortnite',
    subcategories: [
      { name: 'CONTAS FORTNITE', href: '/categoria/contas-fortnite' },
      { name: 'BUNDLES FORTNITE', href: '/categoria/bundles-fortnite' },
    ],
  },
  {
    name: 'Brawl Stars',
    href: '/categoria/brawl-stars',
    subcategories: [],
  },
  {
    name: 'League of Legends',
    href: '/categoria/league-of-legends',
    subcategories: [],
  },
  {
    name: 'Valorant',
    href: '/categoria/valorant',
    subcategories: [],
  },
  {
    name: 'Free Fire',
    href: '/categoria/free-fire',
    subcategories: [
      { name: 'CONTAS FREE FIRE', href: '/categoria/contas-free-fire' },
    ],
  },
]

export default function CategoryPage({
  categoryName,
  categoryTitle,
  breadcrumb,
  products,
}: CategoryPageProps) {
  return (
    <div className="container mx-auto px-4 py-6">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-6">
        {breadcrumb.map((item, index) => (
          <div key={index} className="flex items-center gap-2">
            {item.href ? (
              <Link
                href={item.href}
                className="text-gray-400 hover:text-[#ccc0ab] transition-colors"
              >
                {item.name}
              </Link>
            ) : (
              <span className="text-white font-medium">{item.name}</span>
            )}
            {index < breadcrumb.length - 1 && (
              <ChevronRight className="w-4 h-4 text-gray-500" />
            )}
          </div>
        ))}
      </nav>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Sidebar */}
        <aside className="lg:w-64 flex-shrink-0">
          <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-6">
            <h2 className="text-xl font-semibold text-[#ccc0ab] mb-4">
              Categorias
            </h2>
            <nav className="space-y-2">
              {sidebarCategories.map((category) => (
                <div key={category.name}>
                  <Link
                    href={category.href}
                    className={`block py-2 px-3 rounded transition-colors ${
                      categoryName === category.name.toLowerCase().replace(' ', '-')
                        ? 'bg-[#ccc0ab] text-black font-medium'
                        : 'text-gray-300 hover:text-[#ccc0ab] hover:bg-[#2a2a2a]'
                    }`}
                  >
                    {category.name}
                  </Link>
                  {category.subcategories.length > 0 && (
                    <div className="ml-4 mt-1 space-y-1">
                      {category.subcategories.map((sub) => (
                        <Link
                          key={sub.name}
                          href={sub.href}
                          className="block py-1 px-2 text-sm text-gray-400 hover:text-[#ccc0ab] transition-colors"
                        >
                          {sub.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>
          </div>
        </aside>

        {/* Main content */}
        <div className="flex-1">
          {/* Category title */}
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-8">
            {categoryTitle}
          </h1>

          {/* Products grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} {...product} />
            ))}
          </div>

          {/* Empty state */}
          {products.length === 0 && (
            <div className="text-center py-16">
              <div className="text-6xl mb-4">🎮</div>
              <h3 className="text-xl font-semibold text-white mb-2">
                Nenhum produto encontrado
              </h3>
              <p className="text-gray-400">
                Esta categoria ainda não possui produtos disponíveis.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
