export const ROUTES = { HOME: '/', LOGIN: '/login', ADMIN_USERS: '/admin', CATEGORIES: '/kategori', FILAMENTS: '/filament', SET_PASSWORD: '/atur-password', FORGOT_PASSWORD: '/lupa-password' } as const

export const API_ENDPOINTS = {
  ADMIN_PROFILE: '/v1/admin/me',
  ADMIN_USERS: '/v1/admin/users',
  ADMIN_USER: (id: string) => `/v1/admin/users/${encodeURIComponent(id)}`,
  CATEGORIES: '/v1/admin/categories',
  CATEGORY: (id: string) => `/v1/admin/categories/${encodeURIComponent(id)}`,
  FILAMENTS: '/v1/admin/filaments',
  FILAMENT: (id: string) => `/v1/admin/filaments/${encodeURIComponent(id)}`,
} as const
