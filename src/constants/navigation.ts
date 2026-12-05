import { LayoutDashboard, ShieldCheck, type LucideIcon } from 'lucide-react'
import { ROUTES } from '@/constants/url'

export interface NavigationItem {
  key: string
  label: string
  to: string
  icon: LucideIcon
  end?: boolean
}

export interface NavigationGroup {
  key: string
  label?: string
  items: NavigationItem[]
}

export const NAVIGATION: NavigationGroup[] = [
  { key: 'main', items: [{ key: 'home', label: 'Beranda', to: ROUTES.HOME, icon: LayoutDashboard, end: true }] },
  { key: 'management', label: 'Pengelolaan', items: [{ key: 'admin-users', label: 'Tim admin', to: ROUTES.ADMIN_USERS, icon: ShieldCheck }] },
]
