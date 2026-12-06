import { api } from '@/utils/api'
import { API_ENDPOINTS } from '@/constants/url'
import type { ServiceResult } from '@/types/api'
import type { DashboardOverview } from '@/types/dashboard'

export const getDashboard = async (
  token: string,
  days: number,
  signal?: AbortSignal,
): Promise<ServiceResult<DashboardOverview>> => {
  const { data } = await api.get<DashboardOverview>(API_ENDPOINTS.DASHBOARD, {
    headers: { Authorization: `Bearer ${token}` },
    params: { days },
    signal,
  })
  return { data, status: true }
}
