import Layout from '@/components/Layout'
import CategoryPage from '@/components/CategoryPage'

const robloxProducts = [
  {
    id: '1200-robux-3',
    title: '1200 ROBUX',
    price: 24.90,
    rating: 4,
    reviewCount: 108,
    imageUrl: 'https://ext.same-assets.com/970856706/4062219602.png',
    category: 'Roblox',
    hasReflection: true,
  },
  {
    id: '1700-robux-4',
    title: '1700 ROBUX',
    price: 29.90,
    rating: 4.5,
    reviewCount: 86,
    imageUrl: 'https://ext.same-assets.com/970856706/1529431776.png',
    category: 'Roblox',
    hasReflection: true,
  },
  {
    id: '2100-robux-5',
    title: '2100 ROBUX',
    price: 35.90,
    rating: 4.5,
    reviewCount: 71,
    imageUrl: 'https://ext.same-assets.com/970856706/3024264190.png',
    category: 'Roblox',
    hasReflection: true,
  },
  {
    id: '3600-robux-6',
    title: '3600 ROBUX',
    price: 59.90,
    rating: 4.5,
    reviewCount: 47,
    imageUrl: 'https://ext.same-assets.com/970856706/1174847676.png',
    category: 'Roblox',
    hasReflection: true,
  },
  {
    id: '4500-robux-7',
    title: '4500 ROBUX',
    price: 79.90,
    originalPrice: 99.90,
    discount: 20,
    rating: 4.5,
    reviewCount: 104,
    imageUrl: 'https://ext.same-assets.com/970856706/3901487792.png',
    category: 'Roblox',
    hasReflection: true,
  },
  {
    id: '7000-robux-8',
    title: '7000 ROBUX',
    price: 119.90,
    rating: 4.5,
    reviewCount: 70,
    imageUrl: 'https://ext.same-assets.com/970856706/1312605.png',
    category: 'Roblox',
    hasReflection: true,
  },
  {
    id: '10000-robux-9',
    title: '10000 ROBUX',
    price: 147.90,
    originalPrice: 297.99,
    discount: 50,
    rating: 4,
    reviewCount: 43,
    imageUrl: 'https://ext.same-assets.com/970856706/2873902474.png',
    category: 'Roblox',
    hasReflection: true,
  },
]

const breadcrumb = [
  { name: 'Página inicial', href: '/' },
  { name: 'Roblox' },
]

export default function RobloxPage() {
  return (
    <Layout>
      <CategoryPage
        categoryName="roblox"
        categoryTitle="Roblox"
        breadcrumb={breadcrumb}
        products={robloxProducts}
      />
    </Layout>
  )
}
