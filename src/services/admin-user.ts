import type { ServiceResult } from '@/types/api'
import type { AdminUserList, InviteAdminResult } from '@/types/admin-user'
import { API_ENDPOINTS } from '@/constants/url'
import { api } from '@/utils/api'

const authHeader = (token: string) => ({ Authorization: `Bearer ${token}` })

export const getAdminUsers = (token: string, signal?: AbortSignal): Promise<ServiceResult<AdminUserList>> =>
  new Promise((resolve, reject) => {
    api.get<AdminUserList>(API_ENDPOINTS.ADMIN_USERS, { headers: authHeader(token), signal })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const inviteAdminUser = (token: string, email: string): Promise<ServiceResult<InviteAdminResult>> =>
  new Promise((resolve, reject) => {
    api.post<InviteAdminResult>(API_ENDPOINTS.ADMIN_USERS, { email }, { headers: authHeader(token) })
      .then(({ data }) => resolve({ data, status: true }))
      .catch(reject)
  })

export const revokeAdminUser = (token: string, id: string): Promise<ServiceResult<null>> =>
  new Promise((resolve, reject) => {
    api.delete(API_ENDPOINTS.ADMIN_USER(id), { headers: authHeader(token) })
      .then(() => resolve({ data: null, status: true }))
      .catch(reject)
  })

export const resendAdminInvite = (token: string, id: string): Promise<ServiceResult<null>> =>
  new Promise((resolve, reject) => {
    api.post(API_ENDPOINTS.ADMIN_USER_RESEND_INVITE(id), undefined, { headers: authHeader(token) })
      .then(() => resolve({ data: null, status: true }))
      .catch(reject)
  })
