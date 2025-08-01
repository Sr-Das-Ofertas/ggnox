import Layout from '@/components/Layout'
import CategoryPage from '@/components/CategoryPage'

const brawlStarsProducts = [
  {
    id: '170-gemas-16',
    title: '170 GEMAS',
    price: 19.90,
    originalPrice: 21.99,
    discount: 10,
    rating: 4.5,
    reviewCount: 76,
    imageUrl: 'https://ext.same-assets.com/970856706/1123835598.png',
    category: 'Brawl Stars',
  },
  {
    id: '360-gemas-17',
    title: '360 GEMAS',
    price: 25.90,
    originalPrice: 49.90,
    discount: 48,
    rating: 4.5,
    reviewCount: 33,
    imageUrl: 'https://ext.same-assets.com/970856706/1817441406.png',
    category: 'Brawl Stars',
  },
  {
    id: '950-gemas-18',
    title: '950 GEMAS',
    price: 69.99,
    originalPrice: 129.99,
    discount: 46,
    rating: 4.5,
    reviewCount: 20,
    imageUrl: 'https://ext.same-assets.com/970856706/769083009.png',
    category: 'Brawl Stars',
  },
  {
    id: '2000-gemas-20',
    title: '2000 GEMAS',
    price: 119.99,
    rating: 4.5,
    reviewCount: 12,
    imageUrl: 'https://ext.same-assets.com/970856706/3048043414.png',
    category: 'Brawl Stars',
  },
]

const breadcrumb = [
  { name: 'Página inicial', href: '/' },
  { name: 'Brawl Stars' },
]

export default function BrawlStarsPage() {
  return (
    <Layout>
      <CategoryPage
        categoryName="brawl-stars"
        categoryTitle="Brawl Stars"
        breadcrumb={breadcrumb}
        products={brawlStarsProducts}
      />
    </Layout>
  )
}
