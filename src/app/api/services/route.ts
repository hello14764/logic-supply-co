import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export const dynamic = 'force-dynamic'

interface Service {
  id: string
  name: string
  slug: string
  description: string | null
  image_url: string | null
  per_unit_fee: number
  fixed_setup_fee: number
  lead_time_days: number
  is_active: boolean
  sort_order: number
}

export async function GET() {
  try {
    const { data: services, error } = await supabase
      .from('services')
      .select('*')
      .eq('is_active', true)
      .order('sort_order')

    if (error) throw error

    return NextResponse.json(services as Service[])
  } catch (error) {
    console.error('Error fetching services:', error)
    return NextResponse.json({ error: 'Failed to fetch services' }, { status: 500 })
  }
}
