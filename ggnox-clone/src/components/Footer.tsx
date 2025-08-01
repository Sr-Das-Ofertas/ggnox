'use client'

import { useState } from 'react'
import { ChevronUp, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'

export default function Footer() {
  const [openSection, setOpenSection] = useState<string | null>(null)

  const toggleSection = (section: string) => {
    setOpenSection(openSection === section ? null : section)
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#121313] border-t border-[#2a2a2a]">
      {/* Back to top button */}
      <div className="border-b border-[#2a2a2a] py-4">
        <div className="container mx-auto px-4">
          <Button
            onClick={scrollToTop}
            className="w-full bg-[#ccc0ab] hover:bg-[#b8a890] text-black font-medium"
          >
            <ChevronUp className="w-4 h-4 mr-2" />
            Voltar ao topo
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Footer content */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Customer Service */}
          <FooterSection
            title="ATENDIMENTO AO CLIENTE"
            isOpen={openSection === 'customer'}
            onToggle={() => toggleSection('customer')}
          >
            <div className="space-y-3">
              <a
                href="mailto:contato@dextershop.com"
                className="block text-gray-300 hover:text-[#ccc0ab] transition-colors"
              >
                contato@dextershop.com
              </a>
              <a
                href="https://discord.gg/dextershop"
                target="_blank"
                rel="noopener noreferrer"
                className="block text-gray-300 hover:text-[#ccc0ab] transition-colors"
              >
                Discord
              </a>
            </div>
          </FooterSection>

          {/* Policies */}
          <FooterSection
            title="POLÍTICAS"
            isOpen={openSection === 'policies'}
            onToggle={() => toggleSection('policies')}
          >
            <div className="space-y-3">
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a
                href="/#about"
                className="block text-gray-300 hover:text-[#ccc0ab] transition-colors"
              >
                Sobre Nós
              </a>
              <Link
                href="/termos"
                className="block text-gray-300 hover:text-[#ccc0ab] transition-colors"
              >
                Termos e Condições
              </Link>
            </div>
          </FooterSection>

          {/* Categories */}
          <FooterSection
            title="CATEGORIAS"
            isOpen={openSection === 'categories'}
            onToggle={() => toggleSection('categories')}
          >
            <div className="space-y-3">
              <Link href="/categoria/roblox" className="block text-gray-300 hover:text-[#ccc0ab] transition-colors">
                Roblox
              </Link>
              <Link href="/categoria/fortnite" className="block text-gray-300 hover:text-[#ccc0ab] transition-colors">
                Fortnite
              </Link>
              <Link href="/categoria/brawl-stars" className="block text-gray-300 hover:text-[#ccc0ab] transition-colors">
                Brawl Stars
              </Link>
              <Link href="/categoria/league-of-legends" className="block text-gray-300 hover:text-[#ccc0ab] transition-colors">
                League of Legends
              </Link>
              <Link href="/categoria/valorant" className="block text-gray-300 hover:text-[#ccc0ab] transition-colors">
                Valorant
              </Link>
              <Link href="/categoria/free-fire" className="block text-gray-300 hover:text-[#ccc0ab] transition-colors">
                Free Fire
              </Link>
              <Link href="/categoria/bundles-fortnite" className="block text-gray-300 hover:text-[#ccc0ab] transition-colors">
                Bundles Fortnite
              </Link>
              <Link href="/categoria/contas-fortnite" className="block text-gray-300 hover:text-[#ccc0ab] transition-colors">
                Contas Fortnite
              </Link>
              <Link href="/categoria/contas-free-fire" className="block text-gray-300 hover:text-[#ccc0ab] transition-colors">
                Contas Free Fire
              </Link>
              <Link href="/wishlist" className="block text-gray-300 hover:text-[#ccc0ab] transition-colors">
                Meus Favoritos
              </Link>
            </div>
          </FooterSection>

          {/* Newsletter */}
          <FooterSection
            title="NEWSLETTER"
            isOpen={openSection === 'newsletter'}
            onToggle={() => toggleSection('newsletter')}
          >
            <div className="space-y-4">
              <p className="text-gray-300 text-sm">
                Assine nossa newsletter e receba as melhores ofertas DE GRAÇA!
              </p>
              <div className="flex gap-2">
                <Input
                  type="email"
                  placeholder="Seu e-mail"
                  className="bg-[#1a1a1a] border-[#2a2a2a] text-white placeholder-gray-400 focus:border-[#ccc0ab]"
                />
                <Button className="bg-[#47a6a1] hover:bg-[#306661] text-white">
                  Enviar
                </Button>
              </div>
            </div>
          </FooterSection>
        </div>

        {/* Bottom section */}
        <div className="border-t border-[#2a2a2a] mt-8 pt-8">
          {/* Security notice */}
          <div className="mb-6">
            <div className="flex justify-center mb-4">
              <div className="w-12 h-12 bg-[#ccc0ab] rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-xl">🛡️</span>
              </div>
            </div>
            <p className="text-gray-400 text-sm text-center max-w-4xl mx-auto leading-relaxed">
              Preços e condições de pagamento exclusivos para compras neste site oficial, podendo variar com o
              tempo da oferta. Evite comprar produtos mais baratos ou de outras lojas, pois você pode estar
              sendo enganado(a) por um golpista. Caso você compre os mesmos produtos em outras lojas, não
              nos responsabilizamos por quaisquer problemas.
            </p>
          </div>

          {/* Payment methods */}
          <div className="text-center mb-6">
            <h4 className="text-white font-medium mb-4">Forma de Pagamento:</h4>
            <div className="flex justify-center items-center gap-4 flex-wrap">
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded px-3 py-2">
                <span className="text-[#47a6a1] font-bold">PIX</span>
              </div>
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded px-3 py-2">
                <span className="text-blue-600 font-bold">VISA</span>
              </div>
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded px-3 py-2">
                <span className="text-red-600 font-bold">MASTER</span>
              </div>
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded px-3 py-2">
                <span className="text-gray-300 font-bold">CRYPTO</span>
              </div>
            </div>
          </div>

          {/* Trust badges */}
          <div className="flex justify-center items-center gap-8 mb-6 flex-wrap">
            <div className="text-center">
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-3">
                <span className="text-green-400 text-sm font-bold">✓ Norton Secured</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-3">
                <span className="text-orange-400 text-sm font-bold">Reclame AQUI</span>
              </div>
            </div>
            <div className="text-center">
              <div className="bg-[#1a1a1a] border border-[#2a2a2a] rounded-lg p-3">
                <span className="text-blue-400 text-sm font-bold">Google Site Seguro</span>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              © 2021-2025 Dexter Shop - Todos os direitos reservados
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterSection({
  title,
  children,
  isOpen,
  onToggle,
}: {
  title: string
  children: React.ReactNode
  isOpen: boolean
  onToggle: () => void
}) {
  return (
    <div className="md:block">
      {/* Mobile accordion header */}
      <button
        onClick={onToggle}
        className="md:hidden w-full flex items-center justify-between py-3 text-left border-b border-[#2a2a2a]"
      >
        <h3 className="font-semibold text-[#ccc0ab]">{title}</h3>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-[#ccc0ab]" />
        ) : (
          <ChevronDown className="w-4 h-4 text-[#ccc0ab]" />
        )}
      </button>

      {/* Desktop header */}
      <h3 className="hidden md:block font-semibold text-[#ccc0ab] mb-4">
        {title}
      </h3>

      {/* Content */}
      <div className={`${isOpen ? 'block' : 'hidden'} md:block pt-4 md:pt-0`}>
        {children}
      </div>
    </div>
  )
}
