'use client'

import Link from 'next/link'

export default function AccountMessagesPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-white">Messages</h1>
          <Link href="/account" className="text-[#FF6B35] hover:underline">
            ← Back to Account
          </Link>
        </div>

        <div className="glass-card p-8 text-center">
          <div className="text-4xl mb-4">💬</div>
          <h2 className="text-xl font-semibold text-white mb-2">Communication Portal</h2>
          <p className="text-gray-400 mb-4">
            Message directly with our team about your orders.
          </p>
          <p className="text-gray-500 text-sm">
            Coming in Phase 3
          </p>
        </div>
      </div>
    </main>
  )
}
