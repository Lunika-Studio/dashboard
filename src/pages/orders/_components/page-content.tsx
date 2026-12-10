import {Link} from 'react-router'
import {Badge} from '@/components/ui/badge'
import {Button} from '@/components/ui/button'
import {Select,SelectContent,SelectItem,SelectTrigger,SelectValue} from '@/components/ui/select'
import {Table,TableBody,TableCell,TableHead,TableHeader,TableRow} from '@/components/ui/table'
import {ORDER_STATUSES,ORDER_STATUS_STYLES,orderCurrency,orderDate} from '@/utils/order'
import {usePageContext} from '../_context'
const PageContent=()=>{
  const {data,loading,error,retry,page,status,changePage,changeStatus}=usePageContext()
  return <div className="grid grid-cols-[minmax(0,1fr)] gap-4">
    <Select value={status||'all'} onValueChange={value=>changeStatus(value==='all'?'':value)}><SelectTrigger className="w-full max-w-72 bg-card" aria-label="Filter status pesanan"><SelectValue/></SelectTrigger><SelectContent><SelectItem value="all">Semua status</SelectItem>{Object.entries(ORDER_STATUSES).map(([value,label])=><SelectItem key={value} value={value}>{label}</SelectItem>)}</SelectContent></Select>
    {loading&&<p role="status">Memuat pesanan…</p>}
    {error&&<div><p role="alert" className="text-destructive">{error}</p><Button className="mt-3" onClick={retry}>Coba lagi</Button></div>}
    {!loading&&!error&&data&&<>
      {data.orders.length===0?<p className="rounded-md border bg-card p-5 text-muted-foreground">Belum ada pesanan untuk status ini.</p>:<div className="min-w-0 rounded-md border bg-card"><Table aria-label="Daftar pesanan"><TableHeader><TableRow><TableHead>Pesanan</TableHead><TableHead>Pembeli</TableHead><TableHead>Status</TableHead><TableHead>Total</TableHead><TableHead/></TableRow></TableHeader><TableBody>{data.orders.map(order=><TableRow key={order.number}><TableCell className="font-semibold">{order.number}<span className="block text-xs font-normal text-muted-foreground">{orderDate(order.createdAt)}</span></TableCell><TableCell>{order.customerName}</TableCell><TableCell><Badge className={ORDER_STATUS_STYLES[order.status]}>{ORDER_STATUSES[order.status]}</Badge></TableCell><TableCell>{orderCurrency(order.total)}</TableCell><TableCell><Button asChild><Link to={`/pesanan/${order.number}`}>Detail</Link></Button></TableCell></TableRow>)}</TableBody></Table></div>}
      <div className="flex gap-2"><Button onClick={()=>changePage(page-1)} disabled={page<=1}>Sebelumnya</Button><Button onClick={()=>changePage(page+1)} disabled={!data.hasMore}>Berikutnya</Button></div>
    </>}
  </div>
}
export default PageContent
