'use client'

import { createContext, useContext, useReducer, ReactNode } from 'react'

export interface Notification {
  id: string
  type: 'success' | 'error' | 'warning' | 'info'
  title: string
  message?: string
  duration?: number
  action?: {
    label: string
    onClick: () => void
  }
  createdAt: Date
}

interface NotificationState {
  notifications: Notification[]
}

type NotificationAction =
  | { type: 'ADD_NOTIFICATION'; payload: Omit<Notification, 'id' | 'createdAt'> }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'CLEAR_ALL' }

const NotificationContext = createContext<{
  state: NotificationState
  dispatch: React.Dispatch<NotificationAction>
  addNotification: (notification: Omit<Notification, 'id' | 'createdAt'>) => string
  removeNotification: (id: string) => void
  clearAll: () => void
  success: (title: string, message?: string) => string
  error: (title: string, message?: string) => string
  warning: (title: string, message?: string) => string
  info: (title: string, message?: string) => string
} | null>(null)

function notificationReducer(state: NotificationState, action: NotificationAction): NotificationState {
  switch (action.type) {
    case 'ADD_NOTIFICATION': {
      const notification: Notification = {
        ...action.payload,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date(),
        duration: action.payload.duration || 5000,
      }

      return {
        notifications: [notification, ...state.notifications.slice(0, 4)] // Keep max 5 notifications
      }
    }

    case 'REMOVE_NOTIFICATION': {
      return {
        notifications: state.notifications.filter(n => n.id !== action.payload)
      }
    }

    case 'CLEAR_ALL': {
      return {
        notifications: []
      }
    }

    default:
      return state
  }
}

const initialState: NotificationState = {
  notifications: [],
}

export function NotificationProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(notificationReducer, initialState)

  const addNotification = (notification: Omit<Notification, 'id' | 'createdAt'>): string => {
    const id = Math.random().toString(36).substr(2, 9)
    dispatch({
      type: 'ADD_NOTIFICATION',
      payload: notification
    })

    // Auto remove after duration
    if (notification.duration !== 0) {
      setTimeout(() => {
        removeNotification(id)
      }, notification.duration || 5000)
    }

    return id
  }

  const removeNotification = (id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id })
  }

  const clearAll = () => {
    dispatch({ type: 'CLEAR_ALL' })
  }

  const success = (title: string, message?: string): string => {
    return addNotification({
      type: 'success',
      title,
      message,
    })
  }

  const error = (title: string, message?: string): string => {
    return addNotification({
      type: 'error',
      title,
      message,
      duration: 7000, // Errors stay longer
    })
  }

  const warning = (title: string, message?: string): string => {
    return addNotification({
      type: 'warning',
      title,
      message,
    })
  }

  const info = (title: string, message?: string): string => {
    return addNotification({
      type: 'info',
      title,
      message,
    })
  }

  return (
    <NotificationContext.Provider value={{
      state,
      dispatch,
      addNotification,
      removeNotification,
      clearAll,
      success,
      error,
      warning,
      info,
    }}>
      {children}
    </NotificationContext.Provider>
  )
}

export function useNotification() {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotification must be used within a NotificationProvider')
  }
  return context
}
