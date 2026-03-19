'use client'

import { createContext, useContext, useState, useEffect, useSyncExternalStore, ReactNode } from 'react'

interface CartItem {
  id: string
  name: string
  quantity: number
  unitPrice: number
  description?: string
}

interface CartContextType {
  items: CartItem[]
  addItem: (item: CartItem) => void
  removeItem: (id: string) => void
  updateQuantity: (id: string, quantity: number) => void
  clearCart: () => void
  total: number
}

const CartContext = createContext<CartContextType | undefined>(undefined)

// Helper to safely access localStorage
function getLocalStorageCart(): CartItem[] {
  if (typeof window === 'undefined') return []
  try {
    const saved = localStorage.getItem('logic-supply-cart')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

function subscribe(callback: () => void) {
  if (typeof window === 'undefined') return () => {}
  window.addEventListener('storage', callback)
  return () => window.removeEventListener('storage', callback)
}

export function CartProvider({ children }: { children: ReactNode }) {
  // Use lazy initialization to avoid setState in useEffect
  const [items, setItems] = useState<CartItem[]>(() => getLocalStorageCart())

  // Use useSyncExternalStore for external subscriptions (localStorage)
  const _store = useSyncExternalStore(
    subscribe,
    () => items,
    () => []
  )

  // Save to localStorage when items change
  useEffect(() => {
    localStorage.setItem('logic-supply-cart', JSON.stringify(items))
  }, [items])

  const addItem = (item: CartItem) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.id === item.id)
      if (existing) {
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + item.quantity } : i
        )
      }
      return [...prev, item]
    })
  }

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id)
      return
    }
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, quantity } : i)))
  }

  const clearCart = () => setItems([])

  const total = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{ items, addItem, removeItem, updateQuantity, clearCart, total }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart must be used within CartProvider')
  return context
}
