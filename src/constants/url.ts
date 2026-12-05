export const ROUTES = { HOME: '/', LOGIN: '/login', ADMIN_USERS: '/admin', CATEGORIES: '/kategori', SET_PASSWORD: '/atur-password', FORGOT_PASSWORD: '/lupa-password' } as const

export const API_ENDPOINTS = {
  ADMIN_PROFILE: '/v1/admin/me',
  ADMIN_USERS: '/v1/admin/users',
  ADMIN_USER: (id: string) => `/v1/admin/users/${encodeURIComponent(id)}`,
  CATEGORIES: '/v1/admin/categories',
  CATEGORY: (id: string) => `/v1/admin/categories/${encodeURIComponent(id)}`,
} as const
