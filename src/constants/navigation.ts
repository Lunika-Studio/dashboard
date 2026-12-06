import { LayoutDashboard, Package, Palette, ShieldCheck, Tags, Truck, ShoppingBag, Settings, type LucideIcon } from 'lucide-react'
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
  ] },
  { key: 'orders', label: 'Pesanan', items: [
    { key: 'orders', label: 'Daftar pesanan', to: '/pesanan', icon: ShoppingBag },
  ] },
  { key: 'products', label: 'Produk', items: [
    { key: 'products', label: 'Daftar produk', to: ROUTES.PRODUCTS, icon: Package },
    { key: 'categories', label: 'Kategori', to: ROUTES.CATEGORIES, icon: Tags },
    { key: 'filaments', label: 'Filament', to: ROUTES.FILAMENTS, icon: Palette },
  ] },
  { key: 'management', label: 'Pengelolaan', items: [
    { key: 'settings', label: 'Pengaturan', to: '/pengaturan', icon: Settings },
    { key: 'couriers', label: 'Ekspedisi', to: ROUTES.COURIERS, icon: Truck },
    { key: 'admin-users', label: 'Admin', to: ROUTES.ADMIN_USERS, icon: ShieldCheck },
  ] },
]
