'use client'

import { useState } from 'react'
import { Menu, ShoppingCart, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import Cart from './Cart'
import SearchComponent from './SearchComponent'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isCartOpen, setIsCartOpen] = useState(false)
  const { state } = useCart()
  const { state: wishlistState } = useWishlist()

  return (
    <>
      <header className="bg-[#121313] border-b border-[#2a2a2a] sticky top-0 z-50">
        <div className="container mx-auto px-4">
          {/* Top section mobile */}
          <div className="flex items-center justify-between py-3 md:py-4">
            {/* Menu button mobile */}
            <Button
              variant="ghost"
              size="icon"
              className="text-white hover:bg-[#2a2a2a] md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <Menu className="h-6 w-6" />
            </Button>

            {/* Logo */}
            <div className="flex-1 flex justify-center md:justify-start md:flex-none">
              <Link href="/" className="text-2xl md:text-3xl font-bold text-[#ccc0ab] tracking-wider">
                Dexter Shop
              </Link>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              {/* Wishlist button */}
              <Link href="/wishlist">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:bg-[#2a2a2a] relative"
                >
                  <Heart className="h-6 w-6" />
                  {wishlistState.itemCount > 0 && (
                    <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                      {wishlistState.itemCount > 99 ? '99+' : wishlistState.itemCount}
                    </span>
                  )}
                </Button>
              </Link>

              {/* Cart button */}
              <Button
                variant="ghost"
                size="icon"
                className="text-white hover:bg-[#2a2a2a] relative"
                onClick={() => setIsCartOpen(true)}
              >
                <ShoppingCart className="h-6 w-6" />
                {state.itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-[#47a6a1] text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                    {state.itemCount > 99 ? '99+' : state.itemCount}
                  </span>
                )}
              </Button>
            </div>
          </div>

          {/* Search bar */}
          <div className="pb-4 md:pb-6">
            <SearchComponent />
          </div>

          {/* Desktop navigation */}
          <nav className="hidden md:block pb-4">
            <div className="flex justify-center space-x-8">
              <CategoryLinkWithDropdown
                href="/categoria/fortnite"
                label="FORTNITE"
                dropdownItems={[
                  { href: '/categoria/contas-fortnite', label: 'CONTAS FORTNITE' },
                  { href: '/categoria/bundles-fortnite', label: 'BUNDLES FORTNITE' }
                ]}
              />
              <CategoryLinkWithDropdown
                href="/categoria/free-fire"
                label="FREE FIRE"
                dropdownItems={[
                  { href: '/categoria/contas-free-fire', label: 'CONTAS FREE FIRE' }
                ]}
              />
              <CategoryLinkSimple href="/categoria/valorant" label="VALORANT" />
              <CategoryLinkSimple href="/categoria/league-of-legends" label="LEAGUE OF LEGENDS" />
              <CategoryLinkSimple href="/categoria/roblox" label="ROBLOX" />
              <CategoryLinkSimple href="/categoria/brawl-stars" label="BRAWL STARS" />
            </div>
          </nav>

          {/* Mobile menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-[#1a1a1a] rounded-lg mb-4 p-4">
              <nav className="flex flex-col space-y-4">
                <MobileCategoryLink href="/categoria/fortnite">
                  FORTNITE
                </MobileCategoryLink>
                <MobileCategoryLink href="/categoria/free-fire">
                  FREE FIRE
                </MobileCategoryLink>
                <MobileCategoryLink href="/categoria/valorant">
                  VALORANT
                </MobileCategoryLink>
                <MobileCategoryLink href="/categoria/league-of-legends">
                  LEAGUE OF LEGENDS
                </MobileCategoryLink>
                <MobileCategoryLink href="/categoria/roblox">
                  ROBLOX
                </MobileCategoryLink>
                <MobileCategoryLink href="/categoria/brawl-stars">
                  BRAWL STARS
                </MobileCategoryLink>
              </nav>
            </div>
          )}
        </div>
      </header>

      {/* Cart Modal */}
      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  )
}

function CategoryLinkWithDropdown({
  href,
  label,
  dropdownItems,
}: {
  href: string
  label: string
  dropdownItems: { href: string; label: string }[]
}) {
  return (
    <div className="relative group">
      <Link
        href={href}
        className="text-white hover:text-[#ccc0ab] font-medium text-sm transition-colors duration-200"
      >
        {label}
      </Link>
      <div className="absolute top-full left-0 mt-2 bg-[#1a1a1a] rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 min-w-[200px] z-50">
        <div className="p-2">
          {dropdownItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="block px-3 py-2 text-gray-300 hover:text-[#ccc0ab] text-sm"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}

function CategoryLinkSimple({
  href,
  label,
}: {
  href: string
  label: string
}) {
  return (
    <Link
      href={href}
      className="text-white hover:text-[#ccc0ab] font-medium text-sm transition-colors duration-200"
    >
      {label}
    </Link>
  )
}

function MobileCategoryLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className="text-white hover:text-[#ccc0ab] font-medium text-base py-2 border-b border-[#2a2a2a] last:border-b-0 transition-colors duration-200"
    >
      {children}
    </Link>
  )
}
