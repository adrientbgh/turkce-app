import { createClient, SupabaseClient } from '@supabase/supabase-js'
import type { Database } from '../types/database'

export type TypedSupabaseClient = SupabaseClient<Database>

// Environment variables are resolved in each app's context (web-app or mobile-app).
// Web: NEXT_PUBLIC_SUPABASE_URL / NEXT_PUBLIC_SUPABASE_ANON_KEY
// Mobile: EXPO_PUBLIC_SUPABASE_URL / EXPO_PUBLIC_SUPABASE_ANON_KEY

function getEnvVar(keys: string[]): string {
  for (const key of keys) {
    // Try process.env (Node / Next.js)
    if (typeof process !== 'undefined' && process.env[key]) {
      return process.env[key] as string
    }
  }
  return ''
}

const supabaseUrl = getEnvVar([
  'NEXT_PUBLIC_SUPABASE_URL',
  'EXPO_PUBLIC_SUPABASE_URL',
])

const supabaseAnonKey = getEnvVar([
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'EXPO_PUBLIC_SUPABASE_ANON_KEY',
])

// Lazily created singleton — avoids crashes when env vars aren't set yet (e.g. during type-check)
let _client: TypedSupabaseClient | null = null

export function getSupabaseClient(): TypedSupabaseClient {
  if (!_client) {
    const url = supabaseUrl || 'http://localhost:54321'
    const key = supabaseAnonKey || 'placeholder-anon-key'
    _client = createClient<Database>(url, key)
  }
  return _client
}

// Default export for convenience
export const supabase = getSupabaseClient()
