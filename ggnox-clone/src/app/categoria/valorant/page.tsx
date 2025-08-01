import Layout from '@/components/Layout'
import CategoryPage from '@/components/CategoryPage'

const valorantProducts = [
  {
    id: '1200-vp-27',
    title: '1200 VP',
    price: 29.90,
    rating: 4.5,
    reviewCount: 99,
    imageUrl: 'https://ext.same-assets.com/970856706/2469324743.png',
    category: 'Valorant',
    hasReflection: true,
  },
  {
    id: '2300-vp-28',
    title: '2300 VP',
    price: 49.90,
    rating: 4,
    reviewCount: 43,
    imageUrl: 'https://ext.same-assets.com/970856706/1050403067.png',
    category: 'Valorant',
    hasReflection: true,
  },
  {
    id: '4400-vp-29',
    title: '4400 VP',
    price: 79.90,
    rating: 4.5,
    reviewCount: 53,
    imageUrl: 'https://ext.same-assets.com/970856706/2546785410.png',
    category: 'Valorant',
    hasReflection: true,
  },
  {
    id: '5500-vp-30',
    title: '5500 VP',
    price: 89.90,
    originalPrice: 129.99,
    discount: 31,
    rating: 4.5,
    reviewCount: 47,
    imageUrl: 'https://ext.same-assets.com/970856706/349074574.png',
    category: 'Valorant',
    hasReflection: true,
  },
  {
    id: '11500-vp-31',
    title: '11500 VP',
    price: 119.90,
    originalPrice: 179.99,
    discount: 33,
    rating: 4.5,
    reviewCount: 30,
    imageUrl: 'https://ext.same-assets.com/970856706/3293354683.png',
    category: 'Valorant',
    hasReflection: true,
  },
]

const breadcrumb = [
  { name: 'Página inicial', href: '/' },
  { name: 'Valorant' },
]

export default function ValorantPage() {
  return (
    <Layout>
      <CategoryPage
        categoryName="valorant"
        categoryTitle="Valorant"
        breadcrumb={breadcrumb}
        products={valorantProducts}
      />
    </Layout>
  )
}
