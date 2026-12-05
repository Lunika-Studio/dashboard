import axios from 'axios'

const apiMessage = (data: unknown): string | null => {
  if (!data || typeof data !== 'object' || !('error' in data)) return null
  const { error } = data as { error?: { message?: unknown } }
  return typeof error?.message === 'string' ? error.message : null
}

export const errorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 401) return 'Sesi berakhir. Keluar lalu masuk lagi.'
    const message = apiMessage(error.response?.data)
    if (message && error.response && error.response.status < 500) return message
    if (error.response?.status === 403) return 'Akun ini belum diberikan akses admin.'
    if (error.code === 'ECONNABORTED') return 'Permintaan terlalu lama. Coba lagi.'
    if (message) return message
    return 'API belum bisa dihubungi. Periksa koneksi dan konfigurasi backend.'
  }
  if (error instanceof Error) return error.message
  return 'Permintaan belum bisa diproses. Silakan coba lagi.'
}
