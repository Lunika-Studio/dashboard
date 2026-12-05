import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY

const isPrivilegedKey = (value: string): boolean => {
  if (value.startsWith('sb_secret_')) return true
  try {
    const payload = value.split('.')[1]
    if (!payload) return false
    return JSON.parse(atob(payload.replace(/-/g, '+').replace(/_/g, '/'))).role === 'service_role'
  } catch { return false }
}

export const isAuthConfigured = Boolean(url && key && !isPrivilegedKey(key))
export const supabase = isAuthConfigured ? createClient(url, key) : null
