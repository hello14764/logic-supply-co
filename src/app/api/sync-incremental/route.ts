// Incremental Product Sync - Uses /styles endpoint
// Fetches ~3000 products (6.5MB) instead of 451MB

import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { fetchSSStyles, transformStyles } from '@/lib/ssActivewear'

const BATCH_SIZE = 50 // Safe batch size

export const dynamic = 'force-dynamic'

export async function POST() {
  try {
    const startTime = Date.now()
    console.log('🔄 Starting styles sync...')
    
    // Check credentials
    if (!process.env.SS_ACTIVEWEAR_API_KEY || !process.env.SS_ACTIVEWEAR_ACCOUNT) {
      return NextResponse.json({ error: 'No credentials' }, { status: 500 })
    }
    
    // Fetch from /styles endpoint (6.5MB, not 451MB)
    const ssStyles = await fetchSSStyles()
    
    if (ssStyles.length === 0) {
      return NextResponse.json({ message: 'No styles returned', synced: 0 })
    }
    
    // Transform
    const products = transformStyles(ssStyles)
    
    // Get existing count
    const { count } = await supabase
      .from('products')
      .select('*', { count: 'exact', head: true })
    
    // Get vendor ID
    const { data: vendor } = await supabase
      .from('vendors')
      .select('id')
      .eq('slug', 'ss-activewear')
      .single()
    
    // Get categories
    const { data: categories } = await supabase.from('categories').select('id, name')
    const catMap = new Map(categories?.map(c => [c.name.toLowerCase(), c.id]) || [])
    
    // Map products to DB format
    const productsWithRefs = products.map(p => ({
      ...p,
      vendor_id: vendor?.id,
      category_id: catMap.get(p.category.toLowerCase()) || catMap.get('accessories'),
    }))
    
    // Clear and insert fresh (styles is the master list)
    await supabase.from('products').delete().neq('id', '')
    
    // Insert all at once (3000 products is manageable)
    const { error } = await supabase.from('products').insert(productsWithRefs)
    
    if (error) {
      console.error('Insert error:', error.message)
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    const duration = Date.now() - startTime
    
    return NextResponse.json({
      message: 'Sync complete',
      synced: products.length,
      duration_ms: duration
    })
    
  } catch (error: any) {
    console.error('Sync failed:', error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}

export async function GET() {
  return POST()
}
