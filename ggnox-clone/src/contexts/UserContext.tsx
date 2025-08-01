'use client'

import { createContext, useContext, useReducer, ReactNode, useEffect } from 'react'

export interface User {
  id: string
  name: string
  email: string
  avatar?: string
  createdAt: Date
}

export interface Order {
  id: string
  userId: string
  items: Array<{
    id: string
    title: string
    price: number
    quantity: number
    imageUrl: string
    category: string
  }>
  total: number
  status: 'pending' | 'processing' | 'completed' | 'cancelled'
  paymentMethod: string
  shippingAddress: {
    name: string
    email: string
    phone: string
    document: string
  }
  createdAt: Date
  updatedAt: Date
}

interface UserState {
  user: User | null
  isLoggedIn: boolean
  orders: Order[]
  isLoading: boolean
}

type UserAction =
  | { type: 'LOGIN'; payload: User }
  | { type: 'LOGOUT' }
  | { type: 'UPDATE_PROFILE'; payload: Partial<User> }
  | { type: 'ADD_ORDER'; payload: Order }
  | { type: 'UPDATE_ORDER'; payload: { id: string; updates: Partial<Order> } }
  | { type: 'SET_LOADING'; payload: boolean }

const UserContext = createContext<{
  state: UserState
  dispatch: React.Dispatch<UserAction>
  login: (email: string, password: string) => Promise<boolean>
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
  addOrder: (order: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>) => string
  getOrderById: (id: string) => Order | undefined
} | null>(null)

function userReducer(state: UserState, action: UserAction): UserState {
  switch (action.type) {
    case 'LOGIN':
      return {
        ...state,
        user: action.payload,
        isLoggedIn: true,
        isLoading: false,
      }

    case 'LOGOUT':
      return {
        ...state,
        user: null,
        isLoggedIn: false,
        orders: [],
        isLoading: false,
      }

    case 'UPDATE_PROFILE':
      if (!state.user) return state
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      }

    case 'ADD_ORDER':
      return {
        ...state,
        orders: [action.payload, ...state.orders]
      }

    case 'UPDATE_ORDER':
      return {
        ...state,
        orders: state.orders.map(order =>
          order.id === action.payload.id
            ? { ...order, ...action.payload.updates, updatedAt: new Date() }
            : order
        )
      }

    case 'SET_LOADING':
      return {
        ...state,
        isLoading: action.payload
      }

    default:
      return state
  }
}

const initialState: UserState = {
  user: null,
  isLoggedIn: false,
  orders: [],
  isLoading: false,
}

// Mock users for demo
const mockUsers: User[] = [
  {
    id: '1',
    name: 'João Silva',
    email: 'joao@email.com',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
    createdAt: new Date('2024-01-01')
  },
  {
    id: '2',
    name: 'Maria Santos',
    email: 'maria@email.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    createdAt: new Date('2024-01-15')
  }
]

export function UserProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(userReducer, initialState)

  // Load user from localStorage on mount
  useEffect(() => {
    const savedUser = localStorage.getItem('dexter_shop_user')
    const savedOrders = localStorage.getItem('dexter_shop_orders')

    if (savedUser) {
      const user = JSON.parse(savedUser)
      dispatch({ type: 'LOGIN', payload: user })
    }

    if (savedOrders) {
      const orders = JSON.parse(savedOrders)
      orders.forEach((order: Order) => {
        dispatch({ type: 'ADD_ORDER', payload: order })
      })
    }
  }, [])

  // Save to localStorage when state changes
  useEffect(() => {
    if (state.user) {
      localStorage.setItem('dexter_shop_user', JSON.stringify(state.user))
    } else {
      localStorage.removeItem('dexter_shop_user')
    }
  }, [state.user])

  useEffect(() => {
    localStorage.setItem('dexter_shop_orders', JSON.stringify(state.orders))
  }, [state.orders])

  const login = async (email: string, password: string): Promise<boolean> => {
    dispatch({ type: 'SET_LOADING', payload: true })

    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000))

    const user = mockUsers.find(u => u.email === email)

    if (user && password === '123456') {
      dispatch({ type: 'LOGIN', payload: user })
      return true
    }

    dispatch({ type: 'SET_LOADING', payload: false })
    return false
  }

  const logout = () => {
    dispatch({ type: 'LOGOUT' })
    localStorage.removeItem('dexter_shop_user')
    localStorage.removeItem('dexter_shop_orders')
  }

  const updateProfile = (updates: Partial<User>) => {
    dispatch({ type: 'UPDATE_PROFILE', payload: updates })
  }

  const addOrder = (orderData: Omit<Order, 'id' | 'createdAt' | 'updatedAt'>): string => {
    const order: Order = {
      ...orderData,
      id: Math.random().toString(36).substr(2, 9),
      createdAt: new Date(),
      updatedAt: new Date(),
    }

    dispatch({ type: 'ADD_ORDER', payload: order })
    return order.id
  }

  const getOrderById = (id: string): Order | undefined => {
    return state.orders.find(order => order.id === id)
  }

  return (
    <UserContext.Provider value={{
      state,
      dispatch,
      login,
      logout,
      updateProfile,
      addOrder,
      getOrderById,
    }}>
      {children}
    </UserContext.Provider>
  )
}

export function useUser() {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error('useUser must be used within a UserProvider')
  }
  return context
}
