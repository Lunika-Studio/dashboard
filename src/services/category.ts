import type { ServiceResult } from '@/types/api'
import type { Category, CategoryInput, CategoryList } from '@/types/category'
import { API_ENDPOINTS } from '@/constants/url'
import { api } from '@/utils/api'

const authHeader = (token: string) => ({ Authorization: `Bearer ${token}` })

export const getCategories = (token: string, signal?: AbortSignal): Promise<ServiceResult<CategoryList>> =>
  new Promise((resolve, reject) => {
    api.get<CategoryList>(API_ENDPOINTS.CATEGORIES, { headers: authHeader(token), signal })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const createCategory = (token: string, input: CategoryInput): Promise<ServiceResult<Category>> =>
  new Promise((resolve, reject) => {
    api.post<Category>(API_ENDPOINTS.CATEGORIES, input, { headers: authHeader(token) })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const updateCategory = (token: string, id: string, input: CategoryInput): Promise<ServiceResult<Category>> =>
  new Promise((resolve, reject) => {
    api.patch<Category>(API_ENDPOINTS.CATEGORY(id), input, { headers: authHeader(token) })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const deleteCategory = (token: string, id: string): Promise<ServiceResult<null>> =>
  new Promise((resolve, reject) => {
    api.delete(API_ENDPOINTS.CATEGORY(id), { headers: authHeader(token) })
      .then(() => resolve({ data: null, status: true }))
      .catch(reject)
  })
