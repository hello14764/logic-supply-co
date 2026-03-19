import Link from 'next/link'

export default function CheckoutSuccess() {
  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-2xl mx-auto text-center">
        <div className="w-20 h-20 bg-[#00D4AA]/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-[#00D4AA]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-white mb-4">Order Confirmed!</h1>
        <p className="text-xl text-gray-400 mb-8">
          Thank you for your order. We will send you a confirmation email shortly.
        </p>
        <div className="space-y-4">
          <Link href="/products" className="btn-primary block">
            Continue Shopping
          </Link>
          <Link href="/" className="btn-secondary block">
            Return Home
          </Link>
        </div>
      </div>
    </main>
  )
}
