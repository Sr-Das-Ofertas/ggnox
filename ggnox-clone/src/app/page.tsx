import Layout from '@/components/Layout'
import PromoBanner from '@/components/PromoBanner'
import BestSellers from '@/components/BestSellers'
import GameCategories from '@/components/GameCategories'
import FAQ from '@/components/FAQ'
import TrustFeatures from '@/components/TrustFeatures'

export default function Home() {
  return (
    <Layout>
      {/* Promotional banner */}
      <PromoBanner />

      {/* Best sellers section */}
      <BestSellers />

      {/* Game categories */}
      <GameCategories />

      {/* Trust features */}
      <TrustFeatures />

      {/* FAQ section */}
      <FAQ />
    </Layout>
  )
}
