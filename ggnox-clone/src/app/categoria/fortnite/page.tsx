import Layout from '@/components/Layout'
import CategoryPage from '@/components/CategoryPage'

const fortniteProducts = [
  {
    id: '2800-vbucks-13',
    title: '2800 VBUCKS',
    price: 35.90,
    originalPrice: 35.99,
    discount: 1,
    rating: 4.5,
    reviewCount: 37,
    imageUrl: 'https://ext.same-assets.com/970856706/2485294963.png',
    category: 'Fortnite',
    hasReflection: true,
  },
  {
    id: '1000-vbucks-60',
    title: '1000 VBUCKS',
    price: 19.90,
    rating: 4.0,
    reviewCount: 45,
    imageUrl: 'https://ext.same-assets.com/970856706/2485294963.png',
    category: 'Fortnite',
    hasReflection: true,
  },
  {
    id: '5000-vbucks-61',
    title: '5000 VBUCKS',
    price: 89.90,
    originalPrice: 99.90,
    discount: 10,
    rating: 4.8,
    reviewCount: 89,
    imageUrl: 'https://ext.same-assets.com/970856706/2485294963.png',
    category: 'Fortnite',
    hasReflection: true,
  },
  {
    id: '13500-vbucks-62',
    title: '13500 VBUCKS',
    price: 199.90,
    originalPrice: 249.90,
    discount: 20,
    rating: 4.7,
    reviewCount: 23,
    imageUrl: 'https://ext.same-assets.com/970856706/2485294963.png',
    category: 'Fortnite',
    hasReflection: true,
  },
  {
    id: 'battle-pass-s5-63',
    title: 'PASSE DE BATALHA SEASON 5',
    price: 19.90,
    rating: 4.9,
    reviewCount: 156,
    imageUrl: 'https://ext.same-assets.com/970856706/1147046466.png',
    category: 'Fortnite',
  },
  {
    id: 'crew-pack-64',
    title: 'FORTNITE CREW PACK',
    price: 29.90,
    rating: 4.6,
    reviewCount: 78,
    imageUrl: 'https://ext.same-assets.com/970856706/1147046466.png',
    category: 'Fortnite',
  },
]

const breadcrumb = [
  { name: 'Página inicial', href: '/' },
  { name: 'Fortnite' },
]

export default function FortnitePage() {
  return (
    <Layout>
      <CategoryPage
        categoryName="fortnite"
        categoryTitle="Fortnite"
        breadcrumb={breadcrumb}
        products={fortniteProducts}
      />
    </Layout>
  )
}
