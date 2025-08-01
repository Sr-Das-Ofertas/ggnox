'use client'

import { MessageCircle, Users } from 'lucide-react'
import { useState } from 'react'

export default function FloatingButtons() {
  const [showTooltip, setShowTooltip] = useState<string | null>(null)

  return (
    <div className="fixed right-4 bottom-20 z-40 flex flex-col gap-3">
      {/* Discord Button */}
      <div className="relative">
        <a
          href="https://discord.gg/N8Wv6qRJwy"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-[#5865F2] hover:bg-[#4752C4] rounded-full shadow-lg transition-all duration-300 hover:scale-110 group"
          onMouseEnter={() => setShowTooltip('discord')}
          onMouseLeave={() => setShowTooltip(null)}
        >
          <Users className="w-6 h-6 text-white" />

          {/* Tooltip */}
          {showTooltip === 'discord' && (
            <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              Discord
              <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-black"></div>
            </div>
          )}
        </a>
      </div>

      {/* WhatsApp Button */}
      <div className="relative">
        <a
          href="https://api.whatsapp.com/send/?phone=5511911695260&text&type=phone_number&app_absent=0"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-14 h-14 bg-[#25D366] hover:bg-[#20B658] rounded-full shadow-lg transition-all duration-300 hover:scale-110 group"
          onMouseEnter={() => setShowTooltip('whatsapp')}
          onMouseLeave={() => setShowTooltip(null)}
        >
          <MessageCircle className="w-6 h-6 text-white" />

          {/* Tooltip */}
          {showTooltip === 'whatsapp' && (
            <div className="absolute right-16 top-1/2 transform -translate-y-1/2 bg-black text-white text-xs px-2 py-1 rounded whitespace-nowrap">
              WhatsApp
              <div className="absolute left-full top-1/2 transform -translate-y-1/2 border-4 border-transparent border-l-black"></div>
            </div>
          )}
        </a>
      </div>

      {/* Pulse animation */}
      <style jsx>{`
        @keyframes pulse-ring {
          0% {
            transform: scale(0.8);
            opacity: 1;
          }
          80%, 100% {
            transform: scale(1.8);
            opacity: 0;
          }
        }

        .group::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: 50%;
          background: inherit;
          animation: pulse-ring 2s infinite;
          z-index: -1;
        }
      `}</style>
    </div>
  )
}
