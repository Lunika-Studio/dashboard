import type { Session } from '@supabase/supabase-js'

export interface AdminIdentity { id: string; email: string | null }
export interface LoginInput { email: string; password: string }
export type AdminSession = Session
