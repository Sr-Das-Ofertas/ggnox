'use client'

import { useState } from 'react'
import { X, Plus, Minus, ShoppingBag, Trash2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useCart } from '@/contexts/CartContext'
import Image from 'next/image'

interface CartProps {
  isOpen: boolean
  onClose: () => void
}

export default function Cart({ isOpen, onClose }: CartProps) {
  const { state, removeFromCart, updateQuantity, clearCart } = useCart()

  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  if (!isOpen) return null

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-50"
        onClick={onClose}
      />

      {/* Cart Sidebar */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-[#121313] border-l border-[#2a2a2a] z-50 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#2a2a2a]">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#ccc0ab]" />
            <h2 className="text-xl font-bold text-white">
              Carrinho ({state.itemCount})
            </h2>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto p-6">
          {state.items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg mb-2">Seu carrinho está vazio</p>
              <p className="text-gray-500 text-sm">
                Adicione produtos para começar suas compras
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {state.items.map((item) => (
                <CartItemCard
                  key={item.id}
                  item={item}
                  onRemove={() => removeFromCart(item.id)}
                  onUpdateQuantity={(quantity) => updateQuantity(item.id, quantity)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {state.items.length > 0 && (
          <div className="border-t border-[#2a2a2a] p-6 space-y-4">
            {/* Clear Cart Button */}
            <Button
              variant="outline"
              onClick={clearCart}
              className="w-full text-gray-400 border-[#2a2a2a] hover:bg-[#2a2a2a] hover:text-white"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Limpar Carrinho
            </Button>

            {/* Total */}
            <div className="flex items-center justify-between py-4 border-t border-[#2a2a2a]">
              <span className="text-lg font-semibold text-white">Total:</span>
              <span className="text-2xl font-bold text-[#47a6a1]">
                {formatPrice(state.total)}
              </span>
            </div>

            {/* Checkout Button */}
            <Button
              onClick={() => window.location.href = '/checkout'}
              className="w-full bg-[#47a6a1] hover:bg-[#306661] text-white font-semibold py-3"
            >
              Finalizar Compra
            </Button>

            <p className="text-xs text-gray-500 text-center">
              Entrega automática via e-mail após confirmação do pagamento
            </p>
          </div>
        )}
      </div>
    </>
  )
}

function CartItemCard({
  item,
  onRemove,
  onUpdateQuantity,
}: {
  item: import('@/contexts/CartContext').CartItem
  onRemove: () => void
  onUpdateQuantity: (quantity: number) => void
}) {
  const formatPrice = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value)
  }

  return (
    <div className="bg-[#1a1a1a] rounded-lg p-4 border border-[#2a2a2a]">
      <div className="flex gap-3">
        {/* Product Image */}
        <div className="w-16 h-16 bg-[#2a2a2a] rounded-lg overflow-hidden flex-shrink-0">
          <Image
            src={item.imageUrl}
            alt={item.title}
            width={64}
            height={64}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Product Info */}
        <div className="flex-1 min-w-0">
          <h3 className="font-medium text-white text-sm truncate mb-1">
            {item.title}
          </h3>
          <p className="text-xs text-gray-400 mb-2">{item.category}</p>

          <div className="flex items-center justify-between">
            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => onUpdateQuantity(item.quantity - 1)}
                className="h-7 w-7 border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
              >
                <Minus className="w-3 h-3" />
              </Button>
              <span className="text-white font-medium min-w-[2rem] text-center">
                {item.quantity}
              </span>
              <Button
                variant="outline"
                size="icon"
                onClick={() => onUpdateQuantity(item.quantity + 1)}
                className="h-7 w-7 border-[#2a2a2a] text-white hover:bg-[#2a2a2a]"
              >
                <Plus className="w-3 h-3" />
              </Button>
            </div>

            {/* Price */}
            <div className="text-right">
              <div className="text-[#47a6a1] font-bold text-sm">
                {formatPrice(item.price * item.quantity)}
              </div>
              {item.originalPrice && (
                <div className="text-xs text-gray-500 line-through">
                  {formatPrice(item.originalPrice * item.quantity)}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Remove Button */}
        <Button
          variant="ghost"
          size="icon"
          onClick={onRemove}
          className="text-gray-400 hover:text-red-400 h-7 w-7 flex-shrink-0"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
