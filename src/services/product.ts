import type { ServiceResult } from '@/types/api'
import type { PhotoUploadTarget, Product, ProductInput, ProductList, ProductPhoto } from '@/types/product'
import { API_ENDPOINTS } from '@/constants/url'
import { api } from '@/utils/api'
import { supabase } from '@/utils/session'

const authHeader = (token: string) => ({ Authorization: `Bearer ${token}` })
const wrap = <T>(request: Promise<{ data: T }>): Promise<ServiceResult<T>> =>
  new Promise((resolve, reject) => { request.then(({ data }) => resolve({ data, status: true })).catch(reject) })

export const PHOTO_TYPES = ['image/webp', 'image/png', 'image/jpeg'] as const
export const MAX_PHOTO_BYTES = 20 * 1024 * 1024

export const getProducts = (token: string, signal?: AbortSignal) => wrap<ProductList>(api.get(API_ENDPOINTS.PRODUCTS, { headers: authHeader(token), signal }))
export const getProduct = (token: string, id: string, signal?: AbortSignal) => wrap<Product>(api.get(API_ENDPOINTS.PRODUCT(id), { headers: authHeader(token), signal }))
export const createProduct = (token: string, input: Partial<ProductInput>) => wrap<Product>(api.post(API_ENDPOINTS.PRODUCTS, input, { headers: authHeader(token) }))
export const updateProduct = (token: string, id: string, input: Partial<ProductInput>) => wrap<Product>(api.patch(API_ENDPOINTS.PRODUCT(id), input, { headers: authHeader(token) }))
export const deleteProduct = (token: string, id: string): Promise<ServiceResult<null>> =>
  new Promise((resolve, reject) => { api.delete(API_ENDPOINTS.PRODUCT(id), { headers: authHeader(token) }).then(() => resolve({ data: null, status: true })).catch(reject) })

export const updatePhotoAlt = (token: string, id: string, photoId: string, alt: string) =>
  wrap<Product>(api.patch(API_ENDPOINTS.PRODUCT_PHOTO(id, photoId), { alt }, { headers: authHeader(token) }))
export const reorderPhotos = (token: string, id: string, photoIds: string[]) =>
  wrap<Product>(api.put(API_ENDPOINTS.PRODUCT_PHOTO_ORDER(id), { photoIds }, { headers: authHeader(token) }))
export const deletePhoto = (token: string, id: string, photoId: string): Promise<ServiceResult<null>> =>
  new Promise((resolve, reject) => { api.delete(API_ENDPOINTS.PRODUCT_PHOTO(id, photoId), { headers: authHeader(token) }).then(() => resolve({ data: null, status: true })).catch(reject) })

/** Unggah satu foto: minta tempat ke API, kirim file langsung ke Storage, lalu daftarkan di API. */
export const uploadPhoto = async (token: string, id: string, file: File): Promise<ProductPhoto> => {
  if (!supabase) throw new Error('Unggah foto butuh konfigurasi Supabase di dashboard.')
  const { data: target } = await wrap<PhotoUploadTarget>(api.post(API_ENDPOINTS.PRODUCT_PHOTO_UPLOAD(id), { contentType: file.type }, { headers: authHeader(token) }))
  const { error } = await supabase.storage.from('products').uploadToSignedUrl(target.path, target.token, file, { contentType: file.type })
  if (error) throw new Error(`Foto “${file.name}” belum bisa diunggah. Coba lagi.`)
  const { data } = await wrap<ProductPhoto>(api.post(API_ENDPOINTS.PRODUCT_PHOTOS(id), { path: target.path, alt: '' }, { headers: authHeader(token) }))
  return data
}
