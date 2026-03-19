'use client'

import Link from 'next/link'

export default function AccountLogosPage() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-white">Logo Library</h1>
          <Link href="/account" className="text-[#FF6B35] hover:underline">
            ← Back to Account
          </Link>
        </div>

        <div className="glass-card p-8 text-center">
          <div className="text-4xl mb-4">🎨</div>
          <h2 className="text-xl font-semibold text-white mb-2">Logo Library Coming Soon</h2>
          <p className="text-gray-400 mb-4">
            Upload your brand logos to use in future orders.
          </p>
          <p className="text-gray-500 text-sm">
            Supported formats: AI, EPS, SVG, PNG, JPG
          </p>
        </div>
      </div>
    </main>
  )
}
