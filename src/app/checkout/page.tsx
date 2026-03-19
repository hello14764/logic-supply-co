'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { loadStripe } from '@stripe/stripe-js'

const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

interface CartItem {
  id: string
  name: string
  quantity: number
  unitPrice: number
  description?: string
}

interface Service {
  id: string
  name: string
  slug: string
  description: string
  per_unit_fee: number
  fixed_setup_fee: number
  lead_time_days: number
}

// Helper to safely get cart from localStorage
function getInitialCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const saved = localStorage.getItem('logic-supply-cart')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

export default function CheckoutPage() {
  const [cart, setCart] = useState<CartItem[]>(() => getInitialCart())
  const [services, setServices] = useState<Service[]>([])
  const [selectedService, setSelectedService] = useState<Service | null>(null)
  const [customer, setCustomer] = useState({ name: '', email: '', phone: '' })
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  useEffect(() => {
    fetch('/api/services')
      .then((res) => res.json())
      .then((data) => setServices(data))
      .catch(console.error)
  }, [])

  const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)
  const serviceFee = selectedService
    ? selectedService.per_unit_fee * cart.reduce((sum, item) => sum + item.quantity, 0) +
      selectedService.fixed_setup_fee
    : 0
  const total = subtotal + serviceFee

  const handleCheckout = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart,
          service: selectedService,
          customer,
        }),
      })

      const { url, error } = await response.json()

      if (error) {
        alert(error)
        setLoading(false)
        return
      }

      window.location.href = url
    } catch (err) {
      console.error(err)
      alert('Something went wrong')
      setLoading(false)
    }
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen pt-32 pb-20 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <h1 className="text-3xl font-bold text-white mb-4">Your cart is empty</h1>
          <p className="text-gray-400 mb-8">Add some products to get started.</p>
          <Link href="/products" className="btn-primary">
            Browse Products
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-center mb-12">
          {['Review', 'Service', 'Details', 'Pay'].map((label, i) => (
            <div key={i} className="flex items-center">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step > i + 1
                    ? 'bg-[#00D4AA] text-white'
                    : step === i + 1
                    ? 'bg-[#FF6B35] text-white'
                    : 'bg-gray-800 text-gray-500'
                }`}
              >
                {step > i + 1 ? '✓' : i + 1}
              </div>
              <span
                className={`ml-2 hidden sm:inline ${
                  step >= i + 1 ? 'text-white' : 'text-gray-500'
                }`}
              >
                {label}
              </span>
              {i < 3 && <div className="w-8 sm:w-16 h-0.5 bg-gray-800 mx-2" />}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {step === 1 && (
              <div className="glass-card p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Review Your Order</h2>
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between py-3 border-b border-gray-800">
                    <div>
                      <h3 className="text-white font-medium">{item.name}</h3>
                      <p className="text-gray-500 text-sm">Qty: {item.quantity}</p>
                    </div>
                    <p className="text-[#FF6B35] font-semibold">
                      ${(item.unitPrice * item.quantity).toFixed(2)}
                    </p>
                  </div>
                ))}
                <button onClick={() => setStep(2)} className="w-full btn-primary mt-6">
                  Continue
                </button>
              </div>
            )}

            {step === 2 && (
              <div className="glass-card p-6">
                <h2 className="text-2xl font-bold text-white mb-2">Choose Your Experience</h2>
                <p className="text-gray-400 mb-6">How would you like your order delivered?</p>
                {services.map((service) => (
                  <label
                    key={service.id}
                    className={`block p-4 rounded-xl border-2 cursor-pointer transition-all mb-3 ${
                      selectedService?.id === service.id
                        ? 'border-[#FF6B35] bg-[#FF6B35]/10'
                        : 'border-gray-800 hover:border-gray-700'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="service"
                        checked={selectedService?.id === service.id}
                        onChange={() => setSelectedService(service)}
                        className="mt-1"
                      />
                      <div>
                        <h3 className="text-white font-semibold">{service.name}</h3>
                        <p className="text-gray-400 text-sm">{service.description}</p>
                      </div>
                    </div>
                  </label>
                ))}
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(1)} className="btn-secondary flex-1">Back</button>
                  <button onClick={() => setStep(3)} className="btn-primary flex-1" disabled={!selectedService}>
                    Continue
                  </button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="glass-card p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Your Details</h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Full Name</label>
                    <input
                      type="text"
                      value={customer.name}
                      onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-400 text-sm mb-1">Email</label>
                    <input
                      type="email"
                      value={customer.email}
                      onChange={(e) => setCustomer({ ...customer, email: e.target.value })}
                      className="w-full bg-gray-900 border border-gray-800 rounded-lg px-4 py-3 text-white focus:border-[#FF6B35] focus:outline-none"
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <button onClick={() => setStep(2)} className="btn-secondary flex-1">Back</button>
                  <button onClick={() => setStep(4)} className="btn-primary flex-1" disabled={!customer.name || !customer.email}>
                    Continue to Payment
                  </button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="glass-card p-6">
                <h2 className="text-2xl font-bold text-white mb-4">Payment</h2>
                <p className="text-gray-400 mb-6">You will be redirected to Stripe for secure payment.</p>
                <div className="bg-gray-900 rounded-lg p-4 mb-6">
                  <p className="text-white font-medium">Secure Payment</p>
                  <p className="text-gray-500 text-sm">Powered by Stripe.</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(3)} className="btn-secondary flex-1">Back</button>
                  <button onClick={handleCheckout} disabled={loading} className="btn-primary flex-1">
                    {loading ? 'Processing...' : `Pay $${total.toFixed(2)}`}
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="glass-card p-6 sticky top-24">
              <h3 className="text-lg font-semibold text-white mb-4">Order Summary</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {selectedService && selectedService.slug !== 'standard-bulk' && (
                  <div className="flex justify-between text-gray-400">
                    <span>{selectedService.name}</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>
                )}
                <div className="border-t border-gray-700 pt-2 mt-2">
                  <div className="flex justify-between text-white font-bold text-lg">
                    <span>Total</span>
                    <span className="text-[#FF6B35]">${total.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
