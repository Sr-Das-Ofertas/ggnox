'use client'

import { Suspense } from 'react'
import Layout from '@/components/Layout'
import SearchResults from '@/components/SearchResults'

function SearchPageContent() {
  return <SearchResults initialQuery="" />
}

export default function SearchPage() {
  return (
    <Layout>
      <Suspense fallback={
        <div className="container mx-auto px-4 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-4">Carregando...</h1>
          </div>
        </div>
      }>
        <SearchPageContent />
      </Suspense>
    </Layout>
  )
}
