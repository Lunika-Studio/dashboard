import type { ServiceResult } from '@/types/api'
import type { Filament, FilamentInput, FilamentList } from '@/types/filament'
import { API_ENDPOINTS } from '@/constants/url'
import { api } from '@/utils/api'

const authHeader = (token: string) => ({ Authorization: `Bearer ${token}` })

export const getFilaments = (token: string, signal?: AbortSignal): Promise<ServiceResult<FilamentList>> =>
  new Promise((resolve, reject) => {
    api.get<FilamentList>(API_ENDPOINTS.FILAMENTS, { headers: authHeader(token), signal })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const createFilament = (token: string, input: FilamentInput): Promise<ServiceResult<Filament>> =>
  new Promise((resolve, reject) => {
    api.post<Filament>(API_ENDPOINTS.FILAMENTS, input, { headers: authHeader(token) })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const updateFilament = (token: string, id: string, input: FilamentInput): Promise<ServiceResult<Filament>> =>
  new Promise((resolve, reject) => {
    api.patch<Filament>(API_ENDPOINTS.FILAMENT(id), input, { headers: authHeader(token) })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const deleteFilament = (token: string, id: string): Promise<ServiceResult<null>> =>
  new Promise((resolve, reject) => {
    api.delete(API_ENDPOINTS.FILAMENT(id), { headers: authHeader(token) })
      .then(() => resolve({ data: null, status: true }))
      .catch(reject)
  })
