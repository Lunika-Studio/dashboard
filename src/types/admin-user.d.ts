import type { AdminRole } from './auth'

export interface AdminUser {
  id: string
  email: string | null
  role: AdminRole
  status: 'active' | 'invited'
  createdAt: string
  lastSignInAt: string | null
}
export interface AdminUserList { users: AdminUser[] }
export interface InviteAdminResult { user: AdminUser; emailSent: boolean }
