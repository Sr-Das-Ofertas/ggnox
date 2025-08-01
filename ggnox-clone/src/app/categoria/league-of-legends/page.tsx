import Layout from '@/components/Layout'
import CategoryPage from '@/components/CategoryPage'

const leagueProducts = [
  {
    id: '1380-rp-21',
    title: '1380 RP',
    price: 29.90,
    originalPrice: 39.90,
    discount: 25,
    rating: 4.5,
    reviewCount: 61,
    imageUrl: 'https://ext.same-assets.com/970856706/199269125.png',
    category: 'League of Legends',
  },
  {
    id: '2800-rp-22',
    title: '2800 RP',
    price: 49.90,
    originalPrice: 67.99,
    discount: 27,
    rating: 4,
    reviewCount: 48,
    imageUrl: 'https://ext.same-assets.com/970856706/1001913973.png',
    category: 'League of Legends',
  },
  {
    id: '4500-rp-23',
    title: '4500 RP',
    price: 83.90,
    originalPrice: 120.99,
    discount: 31,
    rating: 4.5,
    reviewCount: 33,
    imageUrl: 'https://ext.same-assets.com/970856706/595517691.png',
    category: 'League of Legends',
  },
  {
    id: '6500-rp-24',
    title: '6500 RP',
    price: 109.90,
    originalPrice: 147.99,
    discount: 26,
    rating: 4.5,
    reviewCount: 23,
    imageUrl: 'https://ext.same-assets.com/970856706/72920777.png',
    category: 'League of Legends',
  },
  {
    id: '13500-rp-26',
    title: '13500 RP',
    price: 219.90,
    originalPrice: 299.99,
    discount: 27,
    rating: 4,
    reviewCount: 15,
    imageUrl: 'https://ext.same-assets.com/970856706/1052542191.png',
    category: 'League of Legends',
  },
]

const breadcrumb = [
  { name: 'Página inicial', href: '/' },
  { name: 'League of Legends' },
]

export default function LeagueOfLegendsPage() {
  return (
    <Layout>
      <CategoryPage
        categoryName="league-of-legends"
        categoryTitle="League of Legends"
        breadcrumb={breadcrumb}
        products={leagueProducts}
      />
    </Layout>
  )
}
