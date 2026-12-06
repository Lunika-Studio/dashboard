import type {OrderStatus} from '@/types/order'
export const ORDER_STATUSES:Record<OrderStatus,string>={awaiting_payment:'Menunggu Pembayaran',payment_verification:'Verifikasi Pembayaran',in_production:'Proses Pengerjaan',shipped:'Dikirim',completed:'Selesai',expired:'Kedaluwarsa',cancelled:'Dibatalkan'}
export const orderCurrency=(value:number)=>new Intl.NumberFormat('id-ID',{style:'currency',currency:'IDR',maximumFractionDigits:0}).format(value)
export const orderDate=(value:string)=>new Intl.DateTimeFormat('id-ID',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Jakarta'}).format(new Date(value))
const COURIER_NAMES:Record<string,string>={jne:'JNE',jnt:'J&T',sicepat:'SiCepat',anteraja:'AnterAja',lion:'Lion Parcel',ninja:'Ninja Xpress',pos:'POS Indonesia',tiki:'TIKI'}
const SERVICE_NAMES:Record<string,string>={REG:'Reguler',ECO:'Ekonomi',ND:'Next Day',SPS:'Super Speed',HALU:'Halu',BEST:'Best',REGPACK:'Reg Pack',BOSSPACK:'Boss Pack',JAGOPACK:'Jago Pack',ONEPACK:'One Pack'}
export const courierName=(code:string)=>COURIER_NAMES[code]??code.toUpperCase()
export const serviceName=(code:string)=>{
  const label=SERVICE_NAMES[code.toUpperCase()]
  return label?`${label} (${code})`:code
}
