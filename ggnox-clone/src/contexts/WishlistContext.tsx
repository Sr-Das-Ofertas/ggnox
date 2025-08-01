'use client'

import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react'

export interface WishlistItem {
  id: string
  title: string
  price: number
  originalPrice?: number
  discount?: number
  imageUrl: string
  category: string
  rating: number
  reviewCount: number
  hasReflection?: boolean
  addedAt: Date
}

interface WishlistState {
  items: WishlistItem[]
  itemCount: number
}

type WishlistAction =
  | { type: 'ADD_ITEM'; payload: Omit<WishlistItem, 'addedAt'> }
  | { type: 'REMOVE_ITEM'; payload: string }
  | { type: 'CLEAR_WISHLIST' }
  | { type: 'LOAD_WISHLIST'; payload: WishlistItem[] }

const WishlistContext = createContext<{
  state: WishlistState
  dispatch: React.Dispatch<WishlistAction>
  addToWishlist: (product: Omit<WishlistItem, 'addedAt'>) => void
  removeFromWishlist: (id: string) => void
  clearWishlist: () => void
  isInWishlist: (id: string) => boolean
  toggleWishlist: (product: Omit<WishlistItem, 'addedAt'>) => void
} | null>(null)

function wishlistReducer(state: WishlistState, action: WishlistAction): WishlistState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const existingItem = state.items.find(item => item.id === action.payload.id)

      if (existingItem) {
        return state // Item already in wishlist
      }

      const newItem: WishlistItem = {
        ...action.payload,
        addedAt: new Date(),
      }

      const newItems = [newItem, ...state.items]

      return {
        items: newItems,
        itemCount: newItems.length,
      }
    }

    case 'REMOVE_ITEM': {
      const newItems = state.items.filter(item => item.id !== action.payload)

      return {
        items: newItems,
        itemCount: newItems.length,
      }
    }

    case 'CLEAR_WISHLIST': {
      return {
        items: [],
        itemCount: 0,
      }
    }

    case 'LOAD_WISHLIST': {
      return {
        items: action.payload,
        itemCount: action.payload.length,
      }
    }

    default:
      return state
  }
}

const initialState: WishlistState = {
  items: [],
  itemCount: 0,
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(wishlistReducer, initialState)

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('dexter_shop_wishlist')
    if (savedWishlist) {
      try {
        const items = JSON.parse(savedWishlist)
        dispatch({ type: 'LOAD_WISHLIST', payload: items })
      } catch (error) {
        console.error('Error loading wishlist from localStorage:', error)
      }
    }
  }, [])

  // Save to localStorage when wishlist changes
  useEffect(() => {
    localStorage.setItem('dexter_shop_wishlist', JSON.stringify(state.items))
  }, [state.items])

  const addToWishlist = (product: Omit<WishlistItem, 'addedAt'>) => {
    dispatch({ type: 'ADD_ITEM', payload: product })
  }

  const removeFromWishlist = (id: string) => {
    dispatch({ type: 'REMOVE_ITEM', payload: id })
  }

  const clearWishlist = () => {
    dispatch({ type: 'CLEAR_WISHLIST' })
  }

  const isInWishlist = (id: string): boolean => {
    return state.items.some(item => item.id === id)
  }

  const toggleWishlist = (product: Omit<WishlistItem, 'addedAt'>) => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id)
    } else {
      addToWishlist(product)
    }
  }

  return (
    <WishlistContext.Provider value={{
      state,
      dispatch,
      addToWishlist,
      removeFromWishlist,
      clearWishlist,
      isInWishlist,
      toggleWishlist,
    }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
