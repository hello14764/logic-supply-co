import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'
import { fetchSSStyles, transformStyles } from '@/lib/ssActivewear'

export const dynamic = 'force-dynamic'

export async function POST() {
  try {
    console.log('🔄 Syncing from SS Activewear /styles endpoint...')
    
    if (!process.env.SS_ACTIVEWEAR_API_KEY || !process.env.SS_ACTIVEWEAR_ACCOUNT) {
      return NextResponse.json({ error: 'Credentials not configured' }, { status: 500 })
    }
    
    const ssStyles = await fetchSSStyles()
    
    if (ssStyles.length === 0) {
      return NextResponse.json({ message: 'No styles from API', synced: 0 })
    }
    
    const products = transformStyles(ssStyles)
    
    // Get vendor ID
    const { data: vendor } = await supabase
      .from('vendors')
      .select('id')
      .eq('slug', 'ss-activewear')
      .single()
    
    // Get categories
    const { data: categories } = await supabase.from('categories').select('id, name')
    const catMap = new Map(categories?.map(c => [c.name.toLowerCase(), c.id]) || [])
    
    // Map to DB format
    const productsWithRefs = products.map(p => ({
      ...p,
      vendor_id: vendor?.id,
      category_id: catMap.get(p.category.toLowerCase()) || catMap.get('accessories'),
    }))
    
    // Clear and insert
    await supabase.from('products').delete().neq('id', '')
    const { error } = await supabase.from('products').insert(productsWithRefs)
    
    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 })
    }
    
    return NextResponse.json({ 
      message: 'Sync complete', 
      synced: products.length 
    })
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
