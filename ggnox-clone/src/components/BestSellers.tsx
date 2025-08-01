'use client'

import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const bestSellingProducts = [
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
    imageUrl: 'https://ext.same-assets.com/970856706/2654323001.png',
    category: 'Valorant',
    hasReflection: true,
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
]

export default function BestSellers() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [itemsPerSlide, setItemsPerSlide] = useState(2)

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setItemsPerSlide(4)
      } else if (window.innerWidth >= 768) {
        setItemsPerSlide(3)
      } else {
        setItemsPerSlide(2)
      }
    }

    handleResize()
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const maxSlides = Math.ceil(bestSellingProducts.length / itemsPerSlide)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides)
  }

  const visibleProducts = bestSellingProducts.slice(
    currentSlide * itemsPerSlide,
    (currentSlide + 1) * itemsPerSlide
  )

  return (
    <section className="py-8 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-white">
            MAIS VENDIDOS
          </h2>

          {/* Navigation arrows */}
          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={prevSlide}
              className="bg-[#1a1a1a] border-[#2a2a2a] text-white hover:bg-[#2a2a2a] hover:border-[#ccc0ab]"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={nextSlide}
              className="bg-[#1a1a1a] border-[#2a2a2a] text-white hover:bg-[#2a2a2a] hover:border-[#ccc0ab]"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} {...product} />
          ))}
        </div>

        {/* Dots indicator */}
        <div className="flex justify-center mt-6 gap-2">
          {Array.from({ length: maxSlides }).map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                index === currentSlide ? 'bg-[#ccc0ab]' : 'bg-[#2a2a2a]'
              }`}
            />
          ))}
        </div>

        {/* Touch swipe hint for mobile */}
        <div className="md:hidden text-center mt-4">
          <p className="text-gray-400 text-sm">
            Deslize para ver mais produtos
          </p>
        </div>
      </div>
    </section>
  )
}
