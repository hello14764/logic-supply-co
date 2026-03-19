'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/context/CartContext'

interface AddToCartProps {
  productId: string
  productName: string
  basePrice: number
}

export default function AddToCart({ productId, productName, basePrice }: AddToCartProps) {
  const [quantity, setQuantity] = useState(12)
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem({
      id: productId,
      name: productName,
      quantity,
      unitPrice: basePrice,
    })
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  return (
    <div className="pt-4">
      <button
        onClick={handleAdd}
        className={`w-full py-4 text-lg font-semibold rounded-lg transition-all ${
          added
            ? 'bg-[#00D4AA] text-white'
            : 'bg-[#FF6B35] hover:bg-[#e55a2b] text-white'
        }`}
      >
        {added ? '✓ Added to Cart!' : 'Add to Cart'}
      </button>
      <p className="text-center text-gray-500 text-sm mt-2">
        <Link href="/checkout" className="hover:text-[#FF6B35] underline">
          View Cart
        </Link>
        {' | '}
        <Link href="/products" className="hover:text-[#FF6B35] underline">
          Continue Shopping
        </Link>
      </p>
    </div>
  )
}
