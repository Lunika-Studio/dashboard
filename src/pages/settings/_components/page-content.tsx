import {Button} from '@/components/ui/button'
import {Label} from '@/components/ui/label'
import {Switch} from '@/components/ui/switch'
import {usePageContext} from '../_context'
const PageContent=()=>{
  const {enabled,loading,busy,error,isOwner,change,retry}=usePageContext()
  if(loading)return <p role="status">Memuat pengaturan…</p>
  if(error)return <div><p role="alert" className="text-destructive">{error}</p><Button className="mt-3" onClick={retry}>Coba lagi</Button></div>
  return <section className="max-w-2xl rounded-md border bg-card p-4"><div className="flex items-center justify-between gap-4"><div><Label htmlFor="checkout-enabled" className="font-bold">Buka checkout</Label><p className="mt-1 text-sm text-muted-foreground">Pembeli dapat membuat pesanan dan membayar melalui QRIS. Menutup checkout tidak mengubah pesanan yang sudah dibuat.</p></div><Switch id="checkout-enabled" checked={enabled} disabled={!isOwner||busy} onCheckedChange={value=>void change(value)}/></div><p className="mt-4 text-sm">Batas pembayaran 1 jam. Kode unik Rp 1–99 ditambahkan ke tagihan. Pembayaran diperiksa admin secara manual.</p>{!isOwner&&<p className="mt-2 text-sm text-muted-foreground">Hanya owner yang dapat membuka atau menutup checkout.</p>}</section>
}
export default PageContent
