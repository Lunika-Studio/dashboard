import type { ServiceResult } from '@/types/api'
import type { ShippingCourier, ShippingCourierList } from '@/types/shipping-courier'
import { API_ENDPOINTS } from '@/constants/url'
import { api } from '@/utils/api'

const authHeader = (token: string) => ({ Authorization: `Bearer ${token}` })

export const getShippingCouriers = (token: string, signal?: AbortSignal): Promise<ServiceResult<ShippingCourierList>> =>
  new Promise((resolve, reject) => {
    api.get<ShippingCourierList>(API_ENDPOINTS.SHIPPING_COURIERS, { headers: authHeader(token), signal })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const updateShippingCourier = (token: string, code: string, active: boolean): Promise<ServiceResult<ShippingCourier>> =>
  new Promise((resolve, reject) => {
    api.patch<ShippingCourier>(API_ENDPOINTS.SHIPPING_COURIER(code), { active }, { headers: authHeader(token) })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })
