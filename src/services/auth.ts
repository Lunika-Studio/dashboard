import type { AdminIdentity, AdminSession, LoginInput } from '@/types/auth'
import type { ServiceResult } from '@/types/api'
import { API_ENDPOINTS, ROUTES } from '@/constants/url'
import { api } from '@/utils/api'
import { supabase } from '@/utils/session'

export const getCurrentSession = async (): Promise<AdminSession | null> => {
  if (!supabase) return null
  const { data, error } = await supabase.auth.getSession()
  if (error) throw new Error('Sesi belum bisa diperiksa. Silakan masuk lagi.')
  return data.session
}

export const subscribeToSession = (callback: (session: AdminSession | null) => void) => {
  if (!supabase) return () => {}
  const { data } = supabase.auth.onAuthStateChange((_event, session) => callback(session))
  return () => data.subscription.unsubscribe()
}

export const signIn = async (input: LoginInput): Promise<void> => {
  if (!supabase) throw new Error('Login belum dikonfigurasi.')
  const { error } = await supabase.auth.signInWithPassword(input)
  if (error) throw new Error('Email atau password tidak sesuai, atau login sedang tidak tersedia.')
}

export const signOut = async (): Promise<void> => {
  if (!supabase) return
  const { error } = await supabase.auth.signOut({ scope: 'local' })
  if (error) throw new Error('Belum bisa keluar. Silakan coba lagi.')
}

export const getAdminProfile = (token: string, signal: AbortSignal): Promise<ServiceResult<AdminIdentity>> =>
  new Promise((resolve, reject) => {
    api.get<AdminIdentity>(API_ENDPOINTS.ADMIN_PROFILE, { headers: { Authorization: `Bearer ${token}` }, signal })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const updatePassword = async (password: string): Promise<void> => {
  if (!supabase) throw new Error('Login belum dikonfigurasi.')
  const { error } = await supabase.auth.updateUser({ password })
  if (error?.code === 'weak_password') throw new Error('Password terlalu lemah. Gunakan kombinasi yang lebih panjang.')
  if (error?.code === 'same_password') throw new Error('Password baru harus berbeda dari password lama.')
  if (error) throw new Error('Password belum bisa disimpan. Buka lagi link undangan atau minta undangan baru.')
}

export const requestPasswordReset = async (email: string): Promise<void> => {
  if (!supabase) throw new Error('Login belum dikonfigurasi.')
  const { error } = await supabase.auth.resetPasswordForEmail(email, { redirectTo: `${window.location.origin}${ROUTES.SET_PASSWORD}` })
  if (error?.status === 429 || error?.code === 'over_email_send_rate_limit') throw new Error('Terlalu banyak permintaan. Coba lagi beberapa menit lagi.')
  if (error) throw new Error('Link belum bisa dikirim. Coba lagi sebentar.')
}
