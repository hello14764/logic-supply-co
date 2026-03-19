'use client'

import Link from 'next/link'

export default function AccountPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-white mb-8">My Account</h1>

        <div className="glass-card p-6 mb-6">
          <h2 className="text-xl font-semibold text-white mb-4">Coming Soon</h2>
          <p className="text-gray-400">
            User accounts are being set up. Check back soon!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <Link href="/account/orders" className="glass-card p-6 hover:border-[#FF6B35] transition-colors">
            <h3 className="text-white font-semibold">📦 Order History</h3>
            <p className="text-gray-400 text-sm mt-1">View past orders</p>
          </Link>
          <Link href="/products" className="glass-card p-6 hover:border-[#FF6B35] transition-colors">
            <h3 className="text-white font-semibold">🛍️ Browse Products</h3>
            <p className="text-gray-400 text-sm mt-1">Start shopping</p>
          </Link>
        </div>

        <Link href="/" className="btn-secondary">
          Back to Home
        </Link>
      </div>
    </main>
  )
}
