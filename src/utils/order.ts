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
export const ORDER_STATUS_STYLES:Record<OrderStatus,string>={awaiting_payment:'border-amber-300 bg-amber-100 text-amber-900',payment_verification:'border-sky-300 bg-sky-100 text-sky-900',in_production:'border-violet-300 bg-violet-100 text-violet-900',shipped:'border-indigo-300 bg-indigo-100 text-indigo-900',completed:'border-emerald-300 bg-emerald-100 text-emerald-900',expired:'border-stone-300 bg-stone-200 text-stone-700',cancelled:'border-red-300 bg-red-100 text-red-900'}
