import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

interface Product {
  id: string
  name: string
  slug: string
  description: string | null
  category: string | null
  base_price: number
  image_url: string | null
  logic_durability: number | null
  logic_softness: number | null
  logic_printability: number | null
}

interface PriceTier {
  id: string
  product_id: string
  min_qty: number
  max_qty: number | null
  unit_price: number
  decoration_fee: number
}

export async function GET() {
  try {
    const { data: products, error } = await supabase
      .from('products')
      .select('*')

    if (error) throw error

    const { data: priceTiers } = await supabase
      .from('price_matrix')
      .select('*')
      .order('min_qty')

    // Attach tiers to products
    const productsWithTiers = (products as Product[]).map((product) => ({
      ...product,
      priceTiers: (priceTiers as PriceTier[])?.filter((tier) => tier.product_id === product.id) || []
    }))

    return NextResponse.json(productsWithTiers)
  } catch (error) {
    console.error('Error fetching products:', error)
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 })
  }
}
