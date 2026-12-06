import { LayoutDashboard, Package, Palette, ShieldCheck, Tags, Truck, type LucideIcon } from 'lucide-react'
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
  { key: 'main', items: [
    { key: 'home', label: 'Beranda', to: ROUTES.HOME, icon: LayoutDashboard, end: true },
    { key: 'categories', label: 'Kategori', to: ROUTES.CATEGORIES, icon: Tags },
    { key: 'products', label: 'Produk', to: ROUTES.PRODUCTS, icon: Package },
  ] },
  { key: 'management', label: 'Pengelolaan', items: [
    { key: 'couriers', label: 'Ekspedisi', to: ROUTES.COURIERS, icon: Truck },
    { key: 'filaments', label: 'Filament', to: ROUTES.FILAMENTS, icon: Palette },
    { key: 'admin-users', label: 'Admin', to: ROUTES.ADMIN_USERS, icon: ShieldCheck },
  ] },
]
