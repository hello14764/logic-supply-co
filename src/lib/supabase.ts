import { createClient as createSupabaseClient, SupabaseClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || ''
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || ''

// Server/client side client - non-null for build compatibility
// In production, these env vars will always be present
export const supabase = createSupabaseClient(
  supabaseUrl || 'https://placeholder.supabase.co', 
  supabaseAnonKey || 'placeholder'
) as SupabaseClient

// Export createClient for client components
export const createClient = (): SupabaseClient => supabase
