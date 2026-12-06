import type { OrderStatus } from './order'

export interface DashboardOverview {
  days: number
  timezone: 'Asia/Jakarta'
  generatedAt: string
  summary: { orders: number; revenue: number; paidOrders: number }
  queue: {
    awaiting_payment: number
    payment_verification: number
    in_production: number
    shipped: number
  }
  daily: { date: string; orders: number; revenue: number }[]
  recentOrders: {
    number: string
    customerName: string
    status: OrderStatus
    total: number
    createdAt: string
  }[]
}
