import Layout from '@/components/Layout'
import CategoryPage from '@/components/CategoryPage'

const freeFireProducts = [
  {
    id: '1060-diamantes-33',
    title: '1060 DIAMANTES',
    price: 25.90,
    originalPrice: 34.90,
    discount: 26,
    rating: 4.5,
    reviewCount: 110,
    imageUrl: 'https://ext.same-assets.com/970856706/921618398.png',
    category: 'Free Fire',
  },
  {
    id: 'cala-angelical-32',
    title: 'CALA ANGELICAL',
    price: 49.90,
    originalPrice: 69.90,
    discount: 29,
    rating: 4.5,
    reviewCount: 152,
    imageUrl: 'https://ext.same-assets.com/970856706/2692171678.png',
    category: 'Free Fire',
  },
]

const breadcrumb = [
  { name: 'Página inicial', href: '/' },
  { name: 'Free Fire' },
]

export default function FreeFirePage() {
  return (
    <Layout>
      <CategoryPage
        categoryName="free-fire"
        categoryTitle="Free Fire"
        breadcrumb={breadcrumb}
        products={freeFireProducts}
      />
    </Layout>
  )
}
