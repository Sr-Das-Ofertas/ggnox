import Layout from '@/components/Layout'
import CategoryPage from '@/components/CategoryPage'

const bundlesFortniteProducts = [
  {
    id: 'wild-cat-bundle-37',
    title: 'Wild Cat [BUNDLE]',
    price: 179.90,
    originalPrice: 229.99,
    discount: 22,
    rating: 4.5,
    reviewCount: 27,
    imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
    category: 'Fortnite Bundle',
  },
  {
    id: 'dark-legends-pack-65',
    title: 'DARK LEGENDS PACK',
    price: 49.90,
    originalPrice: 69.90,
    discount: 29,
    rating: 4.7,
    reviewCount: 89,
    imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
    category: 'Fortnite Bundle',
  },
  {
    id: 'shadow-legends-pack-66',
    title: 'SHADOW LEGENDS PACK',
    price: 79.90,
    originalPrice: 99.90,
    discount: 20,
    rating: 4.6,
    reviewCount: 54,
    imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
    category: 'Fortnite Bundle',
  },
  {
    id: 'frozen-legends-pack-67',
    title: 'FROZEN LEGENDS PACK',
    price: 89.90,
    originalPrice: 119.90,
    discount: 25,
    rating: 4.8,
    reviewCount: 76,
    imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
    category: 'Fortnite Bundle',
  },
  {
    id: 'lava-legends-pack-68',
    title: 'LAVA LEGENDS PACK',
    price: 59.90,
    originalPrice: 79.90,
    discount: 25,
    rating: 4.4,
    reviewCount: 42,
    imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
    category: 'Fortnite Bundle',
  },
  {
    id: 'metal-team-leader-69',
    title: 'METAL TEAM LEADER PACK',
    price: 39.90,
    originalPrice: 49.90,
    discount: 20,
    rating: 4.3,
    reviewCount: 38,
    imageUrl: 'https://ext.same-assets.com/970856706/3435921888.png',
    category: 'Fortnite Bundle',
  },
]

const breadcrumb = [
  { name: 'Página inicial', href: '/' },
  { name: 'Fortnite', href: '/categoria/fortnite' },
  { name: 'BUNDLES FORTNITE' },
]

export default function BundlesFortnitePage() {
  return (
    <Layout>
      <CategoryPage
        categoryName="bundles-fortnite"
        categoryTitle="BUNDLES FORTNITE"
        breadcrumb={breadcrumb}
        products={bundlesFortniteProducts}
      />
    </Layout>
  )
}
