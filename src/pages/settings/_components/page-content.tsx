import {useState} from 'react'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {RadioGroup,RadioGroupItem} from '@/components/ui/radio-group'
import {Switch} from '@/components/ui/switch'
import type {CheckoutSettings} from '@/types/order'
import {usePageContext} from '../_context'
const MIN_MINUTES=15
const MAX_MINUTES=1440
const duration=(minutes:number)=>{const hours=Math.floor(minutes/60);const rest=minutes%60;if(hours===0)return `${rest} menit`;return rest===0?`${hours} jam`:`${hours} jam ${rest} menit`}
const Card=({children}:{children:React.ReactNode})=><section className="max-w-2xl rounded-md border bg-card p-4">{children}</section>
const SwitchRow=({id,title,description,checked,disabled,onChange}:{id:string;title:string;description:string;checked:boolean;disabled:boolean;onChange:(value:boolean)=>void})=>
  <div className="flex items-center justify-between gap-4"><div><Label htmlFor={id} className="font-bold">{title}</Label><p className="mt-1 text-sm text-muted-foreground">{description}</p></div><Switch id={id} checked={checked} disabled={disabled} onCheckedChange={onChange}/></div>
const PaymentCard=({settings}:{settings:CheckoutSettings}) => {
  const {busy,isOwner,change}=usePageContext()
  const [minutes,setMinutes]=useState(String(settings.paymentWindowMinutes))
  const [codeMax,setCodeMax]=useState<CheckoutSettings['uniqueCodeMax']>(settings.uniqueCodeMax)
  const parsed=Number(minutes)
  const valid=minutes.trim()!==''&&Number.isInteger(parsed)&&parsed>=MIN_MINUTES&&parsed<=MAX_MINUTES
  const dirty=valid&&(parsed!==settings.paymentWindowMinutes||codeMax!==settings.uniqueCodeMax)
  const disabled=!isOwner||busy
  return <Card>
    <h2 className="font-bold">Pembayaran</h2>
    <p className="mt-1 text-sm text-muted-foreground">Berlaku untuk pesanan baru. Pesanan yang sudah dibuat tetap memakai batas waktu dan kode uniknya sendiri.</p>
    <div className="mt-4 grid gap-1.5">
      <Label htmlFor="payment-window">Batas waktu pembayaran (menit)</Label>
      <div className="flex items-center gap-3"><Input id="payment-window" type="number" inputMode="numeric" min={MIN_MINUTES} max={MAX_MINUTES} step={1} className="w-32" value={minutes} disabled={disabled} aria-invalid={!valid} onChange={event=>setMinutes(event.target.value)}/><span className="text-sm text-muted-foreground">{valid?`= ${duration(parsed)}`:`Isi ${MIN_MINUTES}–${MAX_MINUTES} menit`}</span></div>
      <p className="text-xs text-muted-foreground">Setelah lewat, pesanan yang belum dibayar kedaluwarsa dan stoknya dilepas. Minimal {MIN_MINUTES} menit, maksimal 24 jam.</p>
    </div>
    <div className="mt-5 grid gap-1.5">
      <Label id="unique-code-label">Kode unik</Label>
      <RadioGroup aria-labelledby="unique-code-label" value={String(codeMax)} disabled={disabled} onValueChange={value=>setCodeMax(value==='999'?999:99)}>
        <div className="flex items-center gap-2"><RadioGroupItem id="code-99" value="99"/><Label htmlFor="code-99" className="font-normal">Rp 1–99</Label></div>
        <div className="flex items-center gap-2"><RadioGroupItem id="code-999" value="999"/><Label htmlFor="code-999" className="font-normal">Rp 1–999</Label></div>
      </RadioGroup>
      <p className="text-xs text-muted-foreground">Kode ditambahkan ke tagihan agar tiap pembayaran mudah dikenali. Rentang lebih besar mengurangi kemungkinan total yang sama saat banyak pesanan menunggu.</p>
    </div>
    <div className="mt-5 flex items-center gap-3"><Button disabled={disabled||!dirty} onClick={()=>void change({paymentWindowMinutes:parsed,uniqueCodeMax:codeMax},'Pengaturan pembayaran disimpan.')}>{busy?'Menyimpan…':'Simpan'}</Button>{!isOwner&&<p className="text-sm text-muted-foreground">Hanya owner yang dapat mengubah pengaturan.</p>}</div>
  </Card>
}
const PageContent=()=>{
  const {settings,loading,busy,error,isOwner,change,retry}=usePageContext()
  if(loading)return <p role="status">Memuat pengaturan…</p>
  if(error||!settings)return <div><p role="alert" className="text-destructive">{error||'Pengaturan belum bisa dimuat.'}</p><Button className="mt-3" onClick={retry}>Coba lagi</Button></div>
  return <div className="grid gap-4">
    <Card>
      <SwitchRow id="checkout-enabled" title="Buka checkout" description="Pembeli dapat membuat pesanan dan membayar melalui QRIS. Menutup checkout tidak mengubah pesanan yang sudah dibuat." checked={settings.enabled} disabled={!isOwner||busy} onChange={value=>void change({enabled:value},value?'Checkout dibuka.':'Checkout ditutup.')}/>
      <p className="mt-4 text-sm">Pembayaran diperiksa admin secara manual.</p>
      {!isOwner&&<p className="mt-2 text-sm text-muted-foreground">Hanya owner yang dapat mengubah pengaturan.</p>}
    </Card>
    <Card>
      <SwitchRow id="maintenance" title="Mode maintenance" description="Beranda toko menampilkan halaman Coming Soon. Halaman produk, checkout, dan pesanan yang sudah ada tetap bisa dibuka lewat alamat langsung. Tidak berlaku di lingkungan dev (preview)." checked={settings.maintenance} disabled={!isOwner||busy} onChange={value=>void change({maintenance:value},value?'Mode maintenance dinyalakan.':'Mode maintenance dimatikan.')}/>
    </Card>
    <PaymentCard key={`${settings.paymentWindowMinutes}-${settings.uniqueCodeMax}`} settings={settings}/>
  </div>
}
export default PageContent
