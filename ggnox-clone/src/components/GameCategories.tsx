import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

const gameCategories = [
  {
    id: 'roblox',
    title: 'Roblox',
    description: 'Explore, crie e brilhe no Roblox com estilo',
    imageUrl: 'https://ext.same-assets.com/970856706/1379449209.webp',
    href: '/categoria/roblox',
    color: 'from-orange-500 to-red-600',
  },
  {
    id: 'valorant',
    title: 'Valorant',
    description: 'A vitória começa com estilo! Prepare-se',
    imageUrl: 'https://ext.same-assets.com/970856706/2748844831.jpeg',
    href: '/categoria/valorant',
    color: 'from-red-500 to-pink-600',
  },
  {
    id: 'league-of-legends',
    title: 'League Of Legends',
    description: 'Para jogadores que querem causar impacto em cada lane!',
    imageUrl: 'https://ext.same-assets.com/970856706/2813725421.png',
    href: '/categoria/league-of-legends',
    color: 'from-blue-500 to-cyan-600',
  },
  {
    id: 'free-fire',
    title: 'Free Fire',
    description: 'Para jogadores que querem ir além!',
    imageUrl: 'https://ext.same-assets.com/970856706/2989823427.webp',
    href: '/categoria/free-fire',
    color: 'from-orange-400 to-yellow-500',
  },
  {
    id: 'fortnite',
    title: 'Fortnite',
    description: 'Eleve seu estilo no Fortnite',
    imageUrl: 'https://ext.same-assets.com/970856706/1147046466.png',
    href: '/categoria/fortnite',
    color: 'from-blue-400 to-purple-600',
  },
  {
    id: 'brawl-stars',
    title: 'Brawl Stars',
    description: 'Aumente sua diversão no Brawl Stars',
    imageUrl: 'https://ext.same-assets.com/970856706/2842342479.webp',
    href: '/categoria/brawl-stars',
    color: 'from-yellow-400 to-orange-500',
  },
]

export default function GameCategories() {
  return (
    <section className="py-8 px-4">
      <div className="container mx-auto">
        {/* Section Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
            Categorias
          </h2>
          <p className="text-gray-400">
            Escolha seu jogo favorito e encontre os melhores produtos
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gameCategories.map((category) => (
            <CategoryCard key={category.id} {...category} />
          ))}
        </div>
      </div>
    </section>
  )
}

function CategoryCard({
  title,
  description,
  imageUrl,
  href,
  color,
}: {
  title: string
  description: string
  imageUrl: string
  href: string
  color: string
}) {
  return (
    <Link href={href} className="block group">
      <div className="relative overflow-hidden rounded-xl bg-[#1a1a1a] border border-[#2a2a2a] hover:border-[#ccc0ab] transition-all duration-300 group-hover:scale-[1.02]">
        {/* Background Image */}
        <div className="relative h-48 overflow-hidden">
          <div className={`absolute inset-0 bg-gradient-to-br ${color} opacity-90`} />
          <Image
            src={imageUrl}
            alt={title}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />

          {/* Dark overlay for better text readability */}
          <div className="absolute inset-0 bg-black/40" />
        </div>

        {/* Content */}
        <div className="relative p-6">
          <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#ccc0ab] transition-colors">
            {title}
          </h3>
          <p className="text-gray-300 text-sm mb-4">
            {description}
          </p>

          <Button
            className="bg-[#47a6a1] hover:bg-[#306661] text-white font-medium w-full"
          >
            VER PRODUTOS
          </Button>
        </div>

        {/* Hover effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#ccc0ab]/10 to-[#47a6a1]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      </div>
    </Link>
  )
}
