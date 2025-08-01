import Image from 'next/image'
import Link from 'next/link'
import { Star, ShoppingCart, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import { useNotification } from '@/contexts/NotificationContext'

interface ProductCardProps {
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

export default function ProductCard({
  id,
  title,
  price,
  originalPrice,
  discount,
  rating,
  reviewCount,
  imageUrl,
  category,
  hasReflection = false,
}: ProductCardProps) {
  const { addToCart } = useCart()
  const { toggleWishlist, isInWishlist } = useWishlist()
  const { success } = useNotification()

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    addToCart({
      id,
      title,
      price,
      originalPrice,
      discount,
      imageUrl,
      category,
    })

    success('Adicionado ao carrinho!', `${title} foi adicionado ao seu carrinho`)
  }

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()

    const wasInWishlist = isInWishlist(id)

    toggleWishlist({
      id,
      title,
      price,
      originalPrice,
      discount,
      rating,
      reviewCount,
      imageUrl,
      category,
      hasReflection,
    })

    if (wasInWishlist) {
      success('Removido dos favoritos!', `${title} foi removido dos seus favoritos`)
    } else {
      success('Adicionado aos favoritos!', `${title} foi adicionado aos seus favoritos`)
    }
  }

  const renderStars = (rating: number) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star
          key={i}
          className="w-3 h-3 fill-yellow-400 text-yellow-400"
        />
      )
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative w-3 h-3">
          <Star className="w-3 h-3 text-gray-600 absolute" />
          <div className="overflow-hidden w-1/2">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
          </div>
        </div>
      )
    }

    const remainingStars = 5 - Math.ceil(rating)
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star
          key={`empty-${i}`}
          className="w-3 h-3 text-gray-600"
        />
      )
    }

    return stars
  }

  return (
    <div className="product-card bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#2a2a2a] hover:border-[#ccc0ab] transition-all duration-300 group">
      {/* Product Link */}
      <Link href={`/product/${id}`} className="block">
        {/* Product Image */}
        <div className="relative aspect-square bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] overflow-hidden">
          {discount && (
            <div className="absolute top-3 left-3 z-20">
              <div className="discount-badge bg-[#47a6a1] text-white px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                -{discount}%
                <svg className="w-3 h-3" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M7 14l5-5 5 5z"/>
                </svg>
              </div>
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleToggleWishlist}
            className="absolute top-3 right-3 z-20 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
          >
            <Heart
              className={`w-4 h-4 transition-colors ${
                isInWishlist(id)
                  ? 'text-red-500 fill-red-500'
                  : 'text-white hover:text-red-500'
              }`}
            />
          </button>

          <div className="relative w-full h-full flex items-center justify-center p-4">
            <Image
              src={imageUrl}
              alt={title}
              width={200}
              height={200}
              className="max-w-full max-h-full object-contain"
              priority={false}
            />
            {hasReflection && <div className="reflection" />}
          </div>

          {/* Category indicator */}
          <div className="absolute bottom-2 right-2 bg-black/50 backdrop-blur-sm text-white text-xs px-2 py-1 rounded">
            {category}
          </div>
        </div>

        {/* Product Info */}
        <div className="p-4">
          {/* Title */}
          <h3 className="font-semibold text-white text-sm mb-3 line-clamp-2 min-h-[2.5rem] flex items-center">
            {title}
            {/* Currency icon */}
            <div className="ml-2 w-4 h-4 bg-[#ccc0ab] rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-black text-xs font-bold">$</span>
            </div>
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-2 mb-3">
            <div className="flex items-center gap-0.5">
              {renderStars(rating)}
            </div>
            <span className="text-gray-400 text-xs">
              ({reviewCount} avaliações)
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2 mb-3">
            <span className={`font-bold text-[#47a6a1] ${originalPrice ? 'text-lg' : 'text-xl'}`}>
              {formatPrice(price)}
            </span>
            {originalPrice && (
              <span className="text-gray-500 text-sm line-through">
                {formatPrice(originalPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>

      {/* Add to Cart Button */}
      <div className="px-4 pb-4">
        <Button
          size="sm"
          onClick={handleAddToCart}
          className="w-full bg-[#47a6a1] hover:bg-[#306661] text-white transition-all duration-200 group-hover:bg-[#306661] font-normal text-[10px]"
        >
          <ShoppingCart className="w-4 h-4" />
          Adicionar ao Carrinho
        </Button>
      </div>
    </div>
  )
}

// Helper component for loading state
export function ProductCardSkeleton() {
  return (
    <div className="bg-[#1a1a1a] rounded-lg overflow-hidden border border-[#2a2a2a] animate-pulse">
      <div className="aspect-square bg-[#2a2a2a]"></div>
      <div className="p-4">
        <div className="h-4 bg-[#2a2a2a] rounded mb-3"></div>
        <div className="flex items-center gap-2 mb-3">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-3 h-3 bg-[#2a2a2a] rounded"></div>
            ))}
          </div>
          <div className="h-3 w-20 bg-[#2a2a2a] rounded"></div>
        </div>
        <div className="h-6 w-24 bg-[#2a2a2a] rounded mb-3"></div>
        <div className="h-10 bg-[#2a2a2a] rounded"></div>
      </div>
    </div>
  )
}
