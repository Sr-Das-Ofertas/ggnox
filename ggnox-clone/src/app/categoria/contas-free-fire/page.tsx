import Layout from '@/components/Layout'
import CategoryPage from '@/components/CategoryPage'

const contasFreeFireProducts = [
  {
    id: 'conta-rara-55',
    title: 'CONTA RARA COM PASSE MERCENÁRIO, ANGELICAL E MUITO MAIS!',
    price: 89.99,
    originalPrice: 159.90,
    discount: 44,
    rating: 4.5,
    reviewCount: 85,
    imageUrl: 'https://ext.same-assets.com/970856706/1729484525.png',
    category: 'Free Fire Account',
  },
  {
    id: 'conta-angelical-56',
    title: 'CONTA FREE FIRE COM ANGELICAL, STEAMPUNK, BARBINHA E MUITOO MAIS',
    price: 139.99,
    originalPrice: 270.00,
    discount: 48,
    rating: 4.5,
    reviewCount: 76,
    imageUrl: 'https://ext.same-assets.com/970856706/2217980053.png',
    category: 'Free Fire Account',
  },
  {
    id: 'conta-punhos-57',
    title: 'CONTA DE FREE FIRE COM ANGELICAL, PUNHOS E PASES RAROS',
    price: 169.99,
    originalPrice: 329.99,
    discount: 48,
    rating: 4.5,
    reviewCount: 62,
    imageUrl: 'https://ext.same-assets.com/970856706/2180289300.png',
    category: 'Free Fire Account',
  },
  {
    id: 'conta-lendarios-58',
    title: 'CONTA COM PASSES LENDÁRIOS, 4 ANGELICAIS, BARBINHA E ITENS EXCLUSIVOS!',
    price: 199.99,
    originalPrice: 549.99,
    discount: 64,
    rating: 4.5,
    reviewCount: 45,
    imageUrl: 'https://ext.same-assets.com/970856706/4155315870.png',
    category: 'Free Fire Account',
  },
]

const breadcrumb = [
  { name: 'Página inicial', href: '/' },
  { name: 'Free Fire', href: '/categoria/free-fire' },
  { name: 'CONTAS FREE FIRE' },
]

export default function ContasFreeFirePage() {
  return (
    <Layout>
      <CategoryPage
        categoryName="contas-free-fire"
        categoryTitle="CONTAS FREE FIRE"
        breadcrumb={breadcrumb}
        products={contasFreeFireProducts}
      />
    </Layout>
  )
}
