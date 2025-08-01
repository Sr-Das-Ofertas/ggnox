'use client'

import { useEffect, useState } from 'react'
import { X, CheckCircle, XCircle, AlertTriangle, Info } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useNotification, type Notification } from '@/contexts/NotificationContext'

const iconMap = {
  success: CheckCircle,
  error: XCircle,
  warning: AlertTriangle,
  info: Info,
}

const colorMap = {
  success: 'bg-green-500',
  error: 'bg-red-500',
  warning: 'bg-yellow-500',
  info: 'bg-blue-500',
}

interface NotificationItemProps {
  notification: Notification
  onRemove: (id: string) => void
}

function NotificationItem({ notification, onRemove }: NotificationItemProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [isLeaving, setIsLeaving] = useState(false)

  const Icon = iconMap[notification.type]
  const bgColor = colorMap[notification.type]

  useEffect(() => {
    // Animate in
    setTimeout(() => setIsVisible(true), 50)
  }, [])

  const handleRemove = () => {
    setIsLeaving(true)
    setTimeout(() => onRemove(notification.id), 300)
  }

  useEffect(() => {
    if (notification.duration && notification.duration > 0) {
      const timer = setTimeout(handleRemove, notification.duration)
      return () => clearTimeout(timer)
    }
  }, [notification.duration])

  return (
    <div
      className={`transform transition-all duration-300 ease-in-out ${
        isVisible && !isLeaving
          ? 'translate-x-0 opacity-100'
          : 'translate-x-full opacity-0'
      }`}
    >
      <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg shadow-lg p-4 mb-3 max-w-sm">
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div className={`${bgColor} rounded-full p-1 flex-shrink-0 mt-0.5`}>
            <Icon className="w-4 h-4 text-white" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h4 className="font-semibold text-white text-sm mb-1">
              {notification.title}
            </h4>

            {notification.message && (
              <p className="text-gray-300 text-sm leading-relaxed mb-2">
                {notification.message}
              </p>
            )}

            {/* Action Button */}
            {notification.action && (
              <Button
                size="sm"
                variant="outline"
                onClick={notification.action.onClick}
                className="text-xs mt-2 border-[#2a2a2a] text-gray-300 hover:bg-[#2a2a2a]"
              >
                {notification.action.label}
              </Button>
            )}
          </div>

          {/* Close Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleRemove}
            className="h-6 w-6 text-gray-400 hover:text-white flex-shrink-0"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Progress Bar */}
        {notification.duration && notification.duration > 0 && (
          <div className="mt-3 h-1 bg-[#2a2a2a] rounded-full overflow-hidden">
            <div
              className={`h-full ${bgColor} rounded-full transition-all ease-linear`}
              style={{
                animation: `progress ${notification.duration}ms linear forwards`,
              }}
            />
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes progress {
          from {
            width: 100%;
          }
          to {
            width: 0%;
          }
        }
      `}</style>
    </div>
  )
}

export default function Notifications() {
  const { state, removeNotification } = useNotification()

  return (
    <div className="fixed top-4 right-4 z-[100] pointer-events-none">
      <div className="flex flex-col items-end pointer-events-auto">
        {state.notifications.map((notification) => (
          <NotificationItem
            key={notification.id}
            notification={notification}
            onRemove={removeNotification}
          />
        ))}
      </div>
    </div>
  )
}
