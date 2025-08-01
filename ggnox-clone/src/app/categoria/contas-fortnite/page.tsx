import Layout from '@/components/Layout'
import CategoryPage from '@/components/CategoryPage'

const contasFortniteProducts = [
  {
    id: 'conta-black-knight-70',
    title: 'CONTA FORTNITE BLACK KNIGHT + GHOUL TROOPER',
    price: 299.90,
    originalPrice: 399.90,
    discount: 25,
    rating: 4.9,
    reviewCount: 15,
    imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
    category: 'Fortnite Account',
  },
  {
    id: 'conta-renegade-raider-71',
    title: 'CONTA FORTNITE RENEGADE RAIDER + 50+ SKINS',
    price: 459.90,
    originalPrice: 599.90,
    discount: 23,
    rating: 4.8,
    reviewCount: 8,
    imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
    category: 'Fortnite Account',
  },
  {
    id: 'conta-skull-trooper-72',
    title: 'CONTA FORTNITE SKULL TROOPER + PURPLE VARIANT',
    price: 189.90,
    originalPrice: 249.90,
    discount: 24,
    rating: 4.7,
    reviewCount: 23,
    imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
    category: 'Fortnite Account',
  },
  {
    id: 'conta-wonder-woman-73',
    title: 'CONTA FORTNITE WONDER WOMAN + DC SKINS',
    price: 129.90,
    originalPrice: 169.90,
    discount: 24,
    rating: 4.5,
    reviewCount: 34,
    imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
    category: 'Fortnite Account',
  },
  {
    id: 'conta-travis-scott-74',
    title: 'CONTA FORTNITE TRAVIS SCOTT + ASTRONOMICAL SET',
    price: 149.90,
    originalPrice: 199.90,
    discount: 25,
    rating: 4.6,
    reviewCount: 28,
    imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
    category: 'Fortnite Account',
  },
  {
    id: 'conta-midas-75',
    title: 'CONTA FORTNITE MIDAS DOURADO + PASSES DE BATALHA',
    price: 199.90,
    originalPrice: 259.90,
    discount: 23,
    rating: 4.4,
    reviewCount: 19,
    imageUrl: 'https://ext.same-assets.com/970856706/3225951777.png',
    category: 'Fortnite Account',
  },
]

const breadcrumb = [
  { name: 'Página inicial', href: '/' },
  { name: 'Fortnite', href: '/categoria/fortnite' },
  { name: 'CONTAS FORTNITE' },
]

export default function ContasFortnitePage() {
  return (
    <Layout>
      <CategoryPage
        categoryName="contas-fortnite"
        categoryTitle="CONTAS FORTNITE"
        breadcrumb={breadcrumb}
        products={contasFortniteProducts}
      />
    </Layout>
  )
}
