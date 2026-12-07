import { lazy, Suspense } from 'react'
import {Button} from '@/components/ui/button'
import {Input} from '@/components/ui/input'
import {Label} from '@/components/ui/label'
import {Textarea} from '@/components/ui/textarea'
import {AlertDialog,AlertDialogCancel,AlertDialogContent,AlertDialogDescription,AlertDialogFooter,AlertDialogTitle} from '@/components/ui/alert-dialog'
import {ORDER_STATUSES,courierName,orderCurrency,orderDate,serviceName} from '@/utils/order'
import type {OrderStatus,OrderTransition} from '@/types/order'
import {usePageContext} from '../_context'

const ItemPreview = lazy(() => import('@/components/molecules/order-preview/item-preview'))

interface ActionCopy {
  label: string
  consequence: string
}

const ACTIONS: Record<OrderTransition['status'], (total: string, from: OrderStatus) => ActionCopy> = {
  in_production: (total, from) => ({ label: from === 'payment_verification' ? 'Setujui pembayaran' : 'Konfirmasi pembayaran', consequence: `Pastikan pembayaran QRIS sebesar ${total} sudah benar-benar diterima. Pesanan akan masuk Proses Pengerjaan.` }),
  shipped: () => ({ label: 'Tandai dikirim', consequence: 'Pesanan akan ditandai Dikirim dengan nomor resi yang kamu isi.' }),
  completed: () => ({ label: 'Selesaikan pesanan', consequence: 'Pastikan barang sudah diterima pembeli. Pesanan akan ditandai Selesai.' }),
  cancelled: () => ({ label: 'Batalkan pesanan', consequence: 'Pesanan dibatalkan dan stok yang dipesan dikembalikan. Jika sudah dibayar, pengembalian dana perlu ditangani terpisah.' }),
}

const NEXT: Partial<Record<OrderStatus, OrderTransition['status'][]>> = {
  awaiting_payment: ['in_production', 'cancelled'],
  payment_verification: ['in_production', 'cancelled'],
  in_production: ['shipped', 'cancelled'],
  shipped: ['completed'],
}

const PageContent = () => {
  const { order, openCustomerPage, linkBusy, proof, proofError, loading, error, retry, action, setAction, chooseAction, note, setNote, trackingNumber, setTrackingNumber, busy, save } = usePageContext()
  if (loading) return <p role="status">Memuat pesanan…</p>
  if (error || !order) {
    return (
      <div>
        <p role="alert" className="text-destructive">{error || 'Pesanan tidak ditemukan.'}</p>
        <Button className="mt-3" onClick={retry}>Coba lagi</Button>
      </div>
    )
  }
  const copy = action ? ACTIONS[action](orderCurrency(order.total), order.status) : null
  const choices = NEXT[order.status] ?? []
  const focusField = (event: Event) => {
    event.preventDefault()
    document.getElementById(action === 'shipped' ? 'order-tracking' : 'order-note')?.focus()
  }

  return (
    <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1fr)_20rem]">
      <div className="grid gap-5">
        <section className="rounded-md border bg-card p-4">
          <h2 className="text-xl font-bold">{order.number}</h2>
          <p className="text-sm text-muted-foreground">{orderDate(order.createdAt)} WIB</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button size="sm" variant="outline" disabled={linkBusy} onClick={() => void openCustomerPage('open')}>Halaman order</Button>
            <Button size="sm" variant="outline" disabled={linkBusy} onClick={() => void openCustomerPage('copy')}>Salin tautan pembeli</Button>
          </div>
          <dl className="mt-3 grid gap-1 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Subtotal</dt><dd>{orderCurrency(order.subtotal)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Ongkir</dt><dd>{orderCurrency(order.shippingCost)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Kode unik</dt><dd>{orderCurrency(order.uniqueCode)}</dd></div>
            <div className="mt-1 flex justify-between gap-4 border-t pt-2 text-lg font-bold"><dt>Total</dt><dd>{orderCurrency(order.total)}</dd></div>
          </dl>
        </section>
        <section className="rounded-md border bg-card p-4">
          <h2 className="mb-2 font-bold">Pengiriman</h2>
          <p className="font-semibold">{order.customerName}</p>
          <p>{order.whatsapp}</p>
          <p className="wrap-anywhere">{order.email ?? 'Email tidak diisi'}</p>
          <p className="mt-2 wrap-anywhere">{order.shippingAddress}</p>
          <dl className="mt-3 grid gap-1 text-sm">
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Ekspedisi</dt><dd className="font-semibold">{courierName(order.courier)}</dd></div>
            <div className="flex justify-between gap-4"><dt className="text-muted-foreground">Layanan</dt><dd className="font-semibold">{serviceName(order.service)}</dd></div>
          </dl>
          {order.trackingNumber && <p>Resi: {order.trackingNumber}</p>}
          {order.location && <p className="mt-2 text-sm text-muted-foreground">Titik rumah: {order.location.lat.toFixed(6)}, {order.location.lng.toFixed(6)}</p>}
        </section>
        <section>
          <h2 className="mb-3 font-bold">Desain dan barang</h2>
          <ul className="grid gap-3">
            {order.items.map(item => (
              <li key={item.id} className="rounded-md border bg-card p-4">
                {item.image && <img src={item.image} alt={`Snapshot desain ${item.name}`} className="mb-3 h-40 w-30 rounded-md border bg-background object-cover" />}
                <p className="font-bold">{item.name} · {item.quantity} × {orderCurrency(item.unitPrice)}</p>
                <p>{item.summary}</p>
                {item.customization && (
                  <Suspense fallback={<p role="status" className="mt-3 text-sm text-muted-foreground">Memuat pratinjau 3D…</p>}>
                    <ItemPreview item={item} />
                  </Suspense>
                )}
                <ul className="mt-2 text-sm text-muted-foreground">
                  {item.options.map(option => (
                    <li key={option.label} className="flex items-center gap-2">
                      {option.color && <span aria-hidden className="size-4 shrink-0 rounded-full border" style={{ backgroundColor: option.color }} />}
                      {option.label}: {option.value}
                    </li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </section>
        <section>
          <h2 className="mb-3 font-bold">Riwayat pesanan</h2>
          <ol className="grid gap-2">
            {order.history.map((item, index) => (
              <li key={index} className="rounded-md border bg-card p-3 text-sm">
                <p className="font-bold">{ORDER_STATUSES[item.status]}</p>
                <p className="text-muted-foreground">{orderDate(item.createdAt)} WIB</p>
                {item.note && <p className="mt-1">{item.note}</p>}
              </li>
            ))}
          </ol>
        </section>
      </div>

      <aside className="grid gap-4 rounded-md border bg-card p-4 lg:sticky lg:top-4">
        <div>
          <p className="text-sm text-muted-foreground">Status pesanan</p>
          <p className="text-lg font-bold">{ORDER_STATUSES[order.status]}</p>
          {order.paymentSubmittedAt && <p className="mt-1 text-sm">Bukti bayar masuk: {orderDate(order.paymentSubmittedAt)} WIB</p>}
          {order.paidAt && <p className="text-sm">Pembayaran dikonfirmasi: {orderDate(order.paidAt)} WIB</p>}
        </div>
        {order.hasPaymentProof && (
          <div>
            <p className="mb-2 text-sm font-semibold">Bukti transfer</p>
            {proof && (
              <a href={proof.url} target="_blank" rel="noreferrer">
                <img src={proof.url} alt={`Bukti transfer ${order.number}`} className="max-h-72 w-full rounded-md border object-contain" />
              </a>
            )}
            {!proof && !proofError && <p role="status" className="text-sm text-muted-foreground">Memuat bukti…</p>}
            {proofError && <p role="alert" className="text-sm text-destructive">{proofError}</p>}
          </div>
        )}
        {choices.length > 0 && (
          <div className="grid gap-2">
            <p className="text-sm font-semibold">Ubah status</p>
            {choices.map(choice => (
              <Button key={choice} variant={choice === 'cancelled' ? 'destructive' : 'default'} onClick={() => chooseAction(choice)}>
                {ACTIONS[choice](orderCurrency(order.total), order.status).label}
              </Button>
            ))}
          </div>
        )}
        <Button variant="secondary" onClick={retry}>Muat ulang</Button>
      </aside>

      <AlertDialog open={action !== null} onOpenChange={open => { if (!open && !busy) setAction(null) }}>
        <AlertDialogContent onOpenAutoFocus={focusField} className="gap-5">
          <div className="grid gap-2">
            <AlertDialogTitle>{copy?.label} · {order.number}</AlertDialogTitle>
            <AlertDialogDescription>{copy?.consequence}</AlertDialogDescription>
          </div>
          {action === 'shipped' && (
            <div className="grid gap-2">
              <Label htmlFor="order-tracking">Nomor resi</Label>
              <Input id="order-tracking" value={trackingNumber} onChange={event => setTrackingNumber(event.target.value)} maxLength={100} />
            </div>
          )}
          <div className="grid gap-2">
            <Label htmlFor="order-note">{action === 'cancelled' ? 'Alasan pembatalan' : 'Catatan (opsional)'}</Label>
            <Textarea id="order-note" rows={3} className="resize-none" value={note} onChange={event => setNote(event.target.value)} maxLength={500} />
          </div>
          <AlertDialogFooter className="mt-0">
            <AlertDialogCancel disabled={busy} className="h-9 px-4">Kembali</AlertDialogCancel>
            <Button className="h-9 px-4" variant={action === 'cancelled' ? 'destructive' : 'default'} disabled={busy} onClick={() => void save()}>{busy ? 'Menyimpan…' : copy?.label}</Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
export default PageContent
