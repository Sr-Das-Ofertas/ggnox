'use client'

import { Suspense } from 'react'
import Layout from '@/components/Layout'
import CheckoutForm from '@/components/CheckoutForm'

export default function CheckoutPage() {
  return (
    <Layout>
      <Suspense fallback={
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-4">Carregando checkout...</h1>
          </div>
        </div>
      }>
        <CheckoutForm />
      </Suspense>
    </Layout>
  )
}
