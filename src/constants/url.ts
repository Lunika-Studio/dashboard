export const ROUTES = { HOME: '/', LOGIN: '/login', ADMIN_USERS: '/admin', CATEGORIES: '/kategori', FILAMENTS: '/filament', COURIERS: '/ekspedisi', PRODUCTS: '/produk', PRODUCT_NEW: '/produk/baru', PRODUCT: (id: string) => `/produk/${id}`, SET_PASSWORD: '/atur-password', FORGOT_PASSWORD: '/lupa-password' } as const

export const API_ENDPOINTS = {
  ORDERS: '/v1/admin/orders',
  ORDER: (number: string) => `/v1/admin/orders/${encodeURIComponent(number)}`,
  ORDER_PAYMENT_PROOF: (number: string) => `/v1/admin/orders/${encodeURIComponent(number)}/payment-proof`,
  ORDER_STATUS: (number: string) => `/v1/admin/orders/${encodeURIComponent(number)}/status`,
  CHECKOUT_SETTINGS: '/v1/admin/checkout-settings',
  ADMIN_PROFILE: '/v1/admin/me',
  ADMIN_USERS: '/v1/admin/users',
  ADMIN_USER: (id: string) => `/v1/admin/users/${encodeURIComponent(id)}`,
  CATEGORIES: '/v1/admin/categories',
  CATEGORY: (id: string) => `/v1/admin/categories/${encodeURIComponent(id)}`,
  PRODUCTS: '/v1/admin/products',
  PRODUCT: (id: string) => `/v1/admin/products/${encodeURIComponent(id)}`,
  PRODUCT_PHOTOS: (id: string) => `/v1/admin/products/${encodeURIComponent(id)}/photos`,
  PRODUCT_PHOTO_UPLOAD: (id: string) => `/v1/admin/products/${encodeURIComponent(id)}/photos/upload-url`,
  PRODUCT_PHOTO_ORDER: (id: string) => `/v1/admin/products/${encodeURIComponent(id)}/photos/order`,
  PRODUCT_PHOTO: (id: string, photoId: string) => `/v1/admin/products/${encodeURIComponent(id)}/photos/${encodeURIComponent(photoId)}`,
  SHIPPING_COURIERS: '/v1/admin/shipping/couriers',
  SHIPPING_COURIER: (code: string) => `/v1/admin/shipping/couriers/${encodeURIComponent(code)}`,
  FILAMENTS: '/v1/admin/filaments',
  FILAMENT: (id: string) => `/v1/admin/filaments/${encodeURIComponent(id)}`,
} as const
