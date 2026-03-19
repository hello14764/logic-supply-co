import { createClient } from '@supabase/supabase-js'

// Server-side auth client
export function createServerClient() {
  return createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
  )
}

// Auth configuration
export const authConfig = {
  emailRedirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/auth/callback`,
}
