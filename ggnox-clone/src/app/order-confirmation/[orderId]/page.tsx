import { Suspense } from 'react'
import Layout from '@/components/Layout'
import OrderConfirmation from '@/components/OrderConfirmation'

interface OrderConfirmationPageProps {
  params: Promise<{ orderId: string }>
}

export default async function OrderConfirmationPage({ params }: OrderConfirmationPageProps) {
  const { orderId } = await params

  return (
    <Layout>
      <Suspense fallback={
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-4">Carregando pedido...</h1>
          </div>
        </div>
      }>
        <OrderConfirmation orderId={orderId} />
      </Suspense>
    </Layout>
  )
}
