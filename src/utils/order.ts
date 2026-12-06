import type {OrderStatus} from '@/types/order'
export const ORDER_STATUSES:Record<OrderStatus,string>={awaiting_payment:'Menunggu Pembayaran',payment_verification:'Verifikasi Pembayaran',in_production:'Proses Pengerjaan',shipped:'Dikirim',completed:'Selesai',expired:'Kedaluwarsa',cancelled:'Dibatalkan'}
export const orderCurrency=(value:number)=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(value)
export const orderDate=(value:string)=>new Intl.DateTimeFormat('id-ID',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Jakarta'}).format(new Date(value))
