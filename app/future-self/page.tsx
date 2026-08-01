'use client'

import { FutureSelfView } from '@/components/future-self/future-self-view'

export default function FutureSelfPage() {
  return (
    <main style={{ minHeight: '100vh', background: 'var(--ground)' }}>
      <FutureSelfView goalKey="Machine Learning Engineer" />
    </main>
  )
}
