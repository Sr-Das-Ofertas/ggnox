'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Star, ShoppingCart, ChevronLeft, ChevronRight, Check, Shield, Zap, ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/contexts/CartContext'

interface Product {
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
  description: string
  features: string[]
  howToUse: string[]
  gallery: string[]
}

interface ProductDetailProps {
  product: Product
}

export default function ProductDetail({ product }: ProductDetailProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const { addToCart } = useCart()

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
        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
      )
    }

    if (hasHalfStar) {
      stars.push(
        <div key="half" className="relative w-4 h-4">
          <Star className="w-4 h-4 text-gray-600 absolute" />
          <div className="overflow-hidden w-1/2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          </div>
        </div>
      )
    }

    const remainingStars = 5 - Math.ceil(rating)
    for (let i = 0; i < remainingStars; i++) {
      stars.push(
        <Star key={`empty-${i}`} className="w-4 h-4 text-gray-600" />
      )
    }

    return stars
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart({
        id: product.id,
        title: product.title,
        price: product.price,
        originalPrice: product.originalPrice,
        discount: product.discount,
        imageUrl: product.imageUrl,
        category: product.category,
      })
    }
  }

  const nextImage = () => {
    setCurrentImageIndex((prev) =>
      prev === product.gallery.length - 1 ? 0 : prev + 1
    )
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) =>
      prev === 0 ? product.gallery.length - 1 : prev - 1
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm mb-8">
        <Link href="/" className="text-gray-400 hover:text-[#ccc0ab] transition-colors">
          Página inicial
        </Link>
        <ChevronRight className="w-4 h-4 text-gray-500" />
        <Link
          href={`/categoria/${product.category.toLowerCase().replace(' ', '-')}`}
          className="text-gray-400 hover:text-[#ccc0ab] transition-colors"
        >
          {product.category}
        </Link>
        <ChevronRight className="w-4 h-4 text-gray-500" />
        <span className="text-white font-medium">{product.title}</span>
      </nav>

      {/* Back Button */}
      <Link
        href={`/categoria/${product.category.toLowerCase().replace(' ', '-')}`}
        className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8"
      >
        <ArrowLeft className="w-4 h-4" />
        Voltar para {product.category}
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Gallery */}
        <div className="space-y-4">
          {/* Main Image */}
          <div className="relative aspect-square bg-gradient-to-br from-[#2a2a2a] to-[#1a1a1a] rounded-xl overflow-hidden">
            {product.discount && (
              <div className="absolute top-4 left-4 z-20">
                <div className="discount-badge bg-[#47a6a1] text-white px-3 py-2 rounded-full text-sm font-bold">
                  -{product.discount}% OFF
                </div>
              </div>
            )}

            <div className="relative w-full h-full flex items-center justify-center p-8">
              <Image
                src={product.gallery[currentImageIndex]}
                alt={product.title}
                width={400}
                height={400}
                className="max-w-full max-h-full object-contain"
                priority
              />
              {product.hasReflection && <div className="reflection" />}
            </div>

            {/* Navigation Arrows */}
            {product.gallery.length > 1 && (
              <>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={prevImage}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 border-white/20 text-white hover:bg-black/70"
                >
                  <ChevronLeft className="w-4 h-4" />
                </Button>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={nextImage}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 border-white/20 text-white hover:bg-black/70"
                >
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </>
            )}
          </div>

          {/* Thumbnail Gallery */}
          {product.gallery.length > 1 && (
            <div className="flex gap-2 overflow-x-auto">
              {product.gallery.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                    index === currentImageIndex
                      ? 'border-[#ccc0ab]'
                      : 'border-[#2a2a2a] hover:border-[#ccc0ab]/50'
                  }`}
                >
                  <Image
                    src={image}
                    alt={`${product.title} ${index + 1}`}
                    width={80}
                    height={80}
                    className="w-full h-full object-contain bg-[#1a1a1a]"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info */}
        <div className="space-y-6">
          {/* Title and Category */}
          <div>
            <div className="text-[#ccc0ab] text-sm font-medium mb-2">{product.category}</div>
            <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">{product.title}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                {renderStars(product.rating)}
              </div>
              <span className="text-gray-400 text-sm">
                {product.rating} ({product.reviewCount} avaliações)
              </span>
            </div>
          </div>

          {/* Price */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-[#47a6a1]">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-xl text-gray-500 line-through">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
            {product.discount && (
              <p className="text-[#47a6a1] font-medium">
                Você economiza {formatPrice((product.originalPrice || 0) - product.price)}!
              </p>
            )}
          </div>

          {/* Description */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-3">Descrição</h3>
            <p className="text-gray-300 leading-relaxed">{product.description}</p>
          </div>

          {/* Features */}
          <div>
            <h3 className="text-xl font-semibold text-white mb-3">Características</h3>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3 text-gray-300">
                  <Check className="w-5 h-5 text-[#47a6a1] flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="space-y-4">
            <div>
              <label className="block text-white font-medium mb-2">Quantidade:</label>
              <div className="flex items-center gap-3">
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
                >
                  -
                </Button>
                <span className="text-white font-medium text-lg min-w-[3rem] text-center">
                  {quantity}
                </span>
                <Button
                  variant="outline"
                  size="icon"
                  onClick={() => setQuantity(quantity + 1)}
                  className="border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
                >
                  +
                </Button>
              </div>
            </div>

            <Button
              onClick={handleAddToCart}
              className="w-full bg-[#47a6a1] hover:bg-[#306661] text-white font-semibold py-4 text-lg"
              size="lg"
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              Adicionar ao Carrinho - {formatPrice(product.price * quantity)}
            </Button>
          </div>

          {/* Trust Badges */}
          <div className="grid grid-cols-3 gap-4 pt-6 border-t border-[#2a2a2a]">
            <div className="text-center">
              <Shield className="w-8 h-8 text-[#47a6a1] mx-auto mb-2" />
              <p className="text-xs text-gray-400">Compra Segura</p>
            </div>
            <div className="text-center">
              <Zap className="w-8 h-8 text-[#47a6a1] mx-auto mb-2" />
              <p className="text-xs text-gray-400">Entrega Imediata</p>
            </div>
            <div className="text-center">
              <Check className="w-8 h-8 text-[#47a6a1] mx-auto mb-2" />
              <p className="text-xs text-gray-400">100% Garantido</p>
            </div>
          </div>
        </div>
      </div>

      {/* How to Use */}
      <div className="mt-16">
        <h3 className="text-2xl font-bold text-white mb-6">Como Usar</h3>
        <div className="bg-[#1a1a1a] rounded-lg p-6 border border-[#2a2a2a]">
          <ol className="space-y-3">
            {product.howToUse.map((step, index) => (
              <li key={index} className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 bg-[#47a6a1] text-white rounded-full flex items-center justify-center font-bold text-sm">
                  {index + 1}
                </span>
                <span className="text-gray-300 pt-1">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
