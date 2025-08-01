import Header from './Header'
import Footer from './Footer'
import FloatingButtons from './FloatingButtons'
import Notifications from './Notifications'
import { CartProvider } from '@/contexts/CartContext'
import { SearchProvider } from '@/contexts/SearchContext'
import { UserProvider } from '@/contexts/UserContext'
import { WishlistProvider } from '@/contexts/WishlistContext'
import { NotificationProvider } from '@/contexts/NotificationContext'

interface LayoutProps {
  children: React.ReactNode
}

export default function Layout({ children }: LayoutProps) {
  return (
    <NotificationProvider>
      <UserProvider>
        <WishlistProvider>
          <CartProvider>
            <SearchProvider>
              <div className="min-h-screen bg-[#121313]">
                {/* Header */}
                <Header />

                {/* Main content */}
                <main className="min-h-screen">
                  {children}
                </main>

                {/* Footer */}
                <Footer />

                {/* Floating social buttons */}
                <FloatingButtons />

                {/* Toast Notifications */}
                <Notifications />
              </div>
            </SearchProvider>
          </CartProvider>
        </WishlistProvider>
      </UserProvider>
    </NotificationProvider>
  )
}
