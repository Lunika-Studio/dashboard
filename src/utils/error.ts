import axios from 'axios'

export const errorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (error.response?.status === 403) return 'Akun ini belum diberikan akses admin.'
    if (error.response?.status === 401) return 'Sesi berakhir. Keluar lalu masuk lagi.'
    if (error.code === 'ECONNABORTED') return 'Pemeriksaan akses terlalu lama. Coba lagi.'
    return 'API belum bisa dihubungi. Periksa koneksi dan konfigurasi backend.'
  }
  if (error instanceof Error) return error.message
  return 'Permintaan belum bisa diproses. Silakan coba lagi.'
}
