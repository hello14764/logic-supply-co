'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { supabase } from '@/lib/supabase'

interface Order {
  id: string
  total: number
  status: string
  created_at: string
}

export default function AccountOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!supabase) {
      setLoading(false)
      return
    }
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) {
        (supabase as any)
          .from('orders')
          .select('*')
          .eq('customer_email', data.user.email)
          .order('created_at', { ascending: false })
          .then(({ data }: any) => {
            setOrders(data || [])
            setLoading(false)
          })
      } else {
        setLoading(false)
      }
    })
  }, [])

  if (loading) {
    return (
      <main className="min-h-screen pt-32 pb-20 px-4">
        <p className="text-gray-400">Loading...</p>
      </main>
    )
  }

  return (
    <main className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold text-white">Order History</h1>
          <Link href="/account" className="text-[#FF6B35] hover:underline">
            ← Back to Account
          </Link>
        </div>

        {orders.length === 0 ? (
          <div className="glass-card p-8 text-center">
            <p className="text-gray-400 mb-4">No orders yet</p>
            <Link href="/products" className="btn-primary">
              Start Shopping
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div key={order.id} className="glass-card p-6">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-white font-semibold">
                      ${order.total?.toFixed(2)}
                    </p>
                    <p className="text-gray-400 text-sm">
                      {new Date(order.created_at).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm ${
                    order.status === 'paid' 
                      ? 'bg-green-900/50 text-green-400' 
                      : 'bg-yellow-900/50 text-yellow-400'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  )
}
