import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const serviceRole = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseUrl || !serviceRole) {
  throw new Error('Missing Supabase service variables on server.')
}

export const serverSupabase = createClient(supabaseUrl, serviceRole)

export async function verifyAuth(token?: string) {
  if (!token) return null
  const client = createClient(supabaseUrl, serviceRole)
  const response = await client.auth.getUser(token)
  return response.error ? null : response.data.user
}

export function createAuthClient(token?: string) {
  const client = createClient(supabaseUrl, serviceRole)
  return client
}
