import type { Session } from '@supabase/supabase-js'

export type AdminRole = 'owner' | 'admin'
export interface AdminIdentity { id: string; email: string | null; role: AdminRole }
export interface LoginInput { email: string; password: string }
export type AdminSession = Session
