'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ChevronRight, Heart, ShoppingCart, Trash2, Star } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useWishlist } from '@/contexts/WishlistContext'
import { useCart } from '@/contexts/CartContext'
import { useNotification } from '@/contexts/NotificationContext'

export default function WishlistPage() {
  const { state: wishlistState, removeFromWishlist, clearWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { success } = useNotification()

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  const renderStars = (rating: number) => {
    const stars = []
    const fullStars = Math.floor(rating)
    const hasHalfStar = rating % 1 !== 0

    for (let i = 0; i < fullStars; i++) {
      stars.push(
        <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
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
        <Star key={`empty-${i}`} className="w-3 h-3 text-gray-600" />
      )
    }

    return stars
  }

  const handleAddToCart = (item: any) => {
    addToCart({
      id: item.id,
      title: item.title,
      price: item.price,
      originalPrice: item.originalPrice,
      discount: item.discount,
      imageUrl: item.imageUrl,
      category: item.category,
    })

    success('Adicionado ao carrinho!', `${item.title} foi adicionado ao seu carrinho`)
  }

  const handleRemoveFromWishlist = (item: any) => {
    removeFromWishlist(item.id)
    success('Removido dos favoritos!', `${item.title} foi removido dos seus favoritos`)
  }

  const handleClearWishlist = () => {
    clearWishlist()
    success('Lista limpa!', 'Todos os produtos foram removidos dos favoritos')
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-8">
        <Link href="/" className="text-gray-400 hover:text-[#ccc0ab] transition-colors">
          Página inicial
        </Link>
        <ChevronRight className="w-4 h-4 text-gray-500" />
        <span className="text-white font-medium">Meus Favoritos</span>
      </nav>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            Meus Favoritos
          </h1>
          <p className="text-gray-400">
            {wishlistState.itemCount} produto{wishlistState.itemCount !== 1 ? 's' : ''} salvo{wishlistState.itemCount !== 1 ? 's' : ''}
          </p>
        </div>

        {wishlistState.items.length > 0 && (
          <Button
            onClick={handleClearWishlist}
            variant="outline"
            className="border-[#2a2a2a] text-gray-400 hover:bg-[#2a2a2a] hover:text-white"
          >
            <Trash2 className="w-4 h-4 mr-2" />
            Limpar Lista
          </Button>
        )}
      </div>

      {/* Content */}
      {wishlistState.items.length === 0 ? (
        /* Empty State */
        <div className="text-center py-16">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-[#2a2a2a] rounded-full mb-4">
            <Heart className="w-10 h-10 text-gray-600" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">
            Sua lista de favoritos está vazia
          </h3>
          <p className="text-gray-400 mb-8">
            Explore nossos produtos e adicione seus favoritos para encontrá-los facilmente depois
          </p>
          <Link href="/" className="bg-[#47a6a1] text-white px-6 py-3 rounded-lg hover:bg-[#306661] transition-colors">
            Explorar Produtos
          </Link>
        </div>
      ) : (
        /* Wishlist Items */
        <div className="space-y-6">
          {wishlistState.items.map((item) => (
            <div key={item.id} className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a] hover:border-[#ccc0ab] transition-colors">
              <div className="flex flex-col md:flex-row gap-6">
                {/* Product Image */}
                <Link href={`/product/${item.id}`} className="md:w-32 md:h-32 w-full h-48 bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] rounded-lg overflow-hidden flex-shrink-0">
                  <div className="relative w-full h-full flex items-center justify-center p-4">
                    <Image
                      src={item.imageUrl}
                      alt={item.title}
                      width={128}
                      height={128}
                      className="max-w-full max-h-full object-contain"
                    />
                    {item.hasReflection && <div className="reflection" />}
                  </div>
                </Link>

                {/* Product Info */}
                <div className="flex-1">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      {/* Category */}
                      <div className="text-[#ccc0ab] text-sm font-medium mb-1">{item.category}</div>

                      {/* Title */}
                      <Link href={`/product/${item.id}`}>
                        <h3 className="text-xl font-bold text-white mb-2 hover:text-[#ccc0ab] transition-colors">
                          {item.title}
                        </h3>
                      </Link>

                      {/* Rating */}
                      <div className="flex items-center gap-3 mb-3">
                        <div className="flex items-center gap-0.5">
                          {renderStars(item.rating)}
                        </div>
                        <span className="text-gray-400 text-sm">
                          ({item.reviewCount} avaliações)
                        </span>
                      </div>

                      {/* Price */}
                      <div className="flex items-center gap-3 mb-4">
                        <span className="text-2xl font-bold text-[#47a6a1]">
                          {formatPrice(item.price)}
                        </span>
                        {item.originalPrice && (
                          <span className="text-lg text-gray-500 line-through">
                            {formatPrice(item.originalPrice)}
                          </span>
                        )}
                        {item.discount && (
                          <div className="bg-[#47a6a1] text-white text-xs px-2 py-1 rounded font-bold">
                            -{item.discount}% OFF
                          </div>
                        )}
                      </div>

                      {/* Added Date */}
                      <div className="text-gray-500 text-sm mb-4">
                        Adicionado em {new Date(item.addedAt).toLocaleDateString('pt-BR')}
                      </div>
                    </div>

                    {/* Remove Button */}
                    <Button
                      onClick={() => handleRemoveFromWishlist(item)}
                      variant="ghost"
                      size="icon"
                      className="text-gray-400 hover:text-red-400 flex-shrink-0"
                    >
                      <Trash2 className="w-5 h-5" />
                    </Button>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      onClick={() => handleAddToCart(item)}
                      className="bg-[#47a6a1] hover:bg-[#306661] text-white flex-1"
                    >
                      <ShoppingCart className="w-4 h-4 mr-2" />
                      Adicionar ao Carrinho
                    </Button>

                    <Link href={`/product/${item.id}`} className="flex-1">
                      <Button
                        variant="outline"
                        className="w-full border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
                      >
                        Ver Detalhes
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Related Suggestions */}
      {wishlistState.items.length > 0 && (
        <div className="mt-12 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Continue Explorando</h2>
          <p className="text-gray-400 mb-6">
            Descubra mais produtos que você pode gostar
          </p>
          <Link href="/" className="bg-[#47a6a1] text-white px-6 py-3 rounded-lg hover:bg-[#306661] transition-colors">
            Ver Mais Produtos
          </Link>
        </div>
      )}
    </div>
  )
}
