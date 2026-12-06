import { ArrowRight, RefreshCw } from 'lucide-react'
import { Link } from 'react-router'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  ORDER_STATUSES,
  ORDER_STATUS_STYLES,
  orderCurrency,
  orderDate,
} from '@/utils/order'
import { usePageContext } from '../_context'
import OrderChart from './order-chart'

const queueLabels = {
  payment_verification: 'Periksa bukti pembayaran',
  in_production: 'Kerjakan pesanan',
  shipped: 'Pantau pengiriman',
  awaiting_payment: 'Menunggu pembayaran',
} as const

const PageContent = () => {
  const { data, loading, error, days, changeFilter, retry } = usePageContext()
  return (
    <div className="grid gap-5 pb-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-muted-foreground">
          Pantau penjualan dan pekerjaan studio.
        </p>
        <div className="flex gap-2">
          <Select
            value={String(days)}
            onValueChange={(value) => changeFilter('days', value)}
          >
            <SelectTrigger
              className="min-h-11 w-40 bg-card"
              aria-label="Periode ringkasan"
            >
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">7 hari terakhir</SelectItem>
              <SelectItem value="30">30 hari terakhir</SelectItem>
            </SelectContent>
          </Select>
          <Button
            className="min-h-11"
            variant="secondary"
            disabled={loading}
            onClick={retry}
            aria-label="Perbarui ringkasan"
          >
            <RefreshCw className="size-4" />
          </Button>
        </div>
      </div>
      {loading && (
        <div
          role="status"
          className="rounded-lg border bg-card p-6 text-muted-foreground"
        >
          Memuat ringkasan toko…
        </div>
      )}
      {!loading && error && (
        <div role="alert" className="rounded-lg border bg-card p-6">
          <p className="text-destructive">{error}</p>
          <Button className="mt-4" onClick={retry}>
            Coba lagi
          </Button>
        </div>
      )}
      {!loading && !error && data && (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            <Card className="gap-2 shadow-none">
              <CardHeader>
                <CardDescription>Pesanan masuk</CardDescription>
                <CardTitle className="text-3xl tabular-nums">
                  {data.summary.orders}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Dalam {days} hari terakhir, termasuk hari ini
              </CardContent>
            </Card>
            <Card className="gap-2 shadow-none">
              <CardHeader>
                <CardDescription>Pendapatan barang</CardDescription>
                <CardTitle className="break-words text-2xl tabular-nums">
                  {orderCurrency(data.summary.revenue)}
                </CardTitle>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                {data.summary.paidOrders} pembayaran dikonfirmasi pada periode
                ini
              </CardContent>
            </Card>
            <Card className="gap-2 shadow-none">
              <CardHeader>
                <CardDescription>Perlu verifikasi</CardDescription>
                <CardTitle className="text-3xl tabular-nums">
                  {data.queue.payment_verification}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Link
                  className="text-sm font-medium text-primary underline"
                  to="/pesanan?status=payment_verification"
                >
                  Periksa pembayaran <ArrowRight className="inline size-3" />
                </Link>
              </CardContent>
            </Card>
            <Card className="gap-2 shadow-none">
              <CardHeader>
                <CardDescription>Dalam pengerjaan</CardDescription>
                <CardTitle className="text-3xl tabular-nums">
                  {data.queue.in_production}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Link
                  className="text-sm font-medium underline"
                  to="/pesanan?status=in_production"
                >
                  Lihat pekerjaan <ArrowRight className="inline size-3" />
                </Link>
              </CardContent>
            </Card>
          </div>
          <div className="grid min-w-0 gap-5 xl:grid-cols-[minmax(0,2fr)_minmax(260px,1fr)]">
            <OrderChart />
            <Card className="gap-4 shadow-none">
              <CardHeader>
                <CardTitle>
                  <h2>Antrean pesanan</h2>
                </CardTitle>
                <CardDescription>
                  Semua pesanan aktif, di luar filter periode.
                </CardDescription>
              </CardHeader>
              <CardContent className="grid gap-1">
                {Object.entries(queueLabels).map(([status, label]) => (
                  <Link
                    key={status}
                    className="flex min-h-14 items-center justify-between gap-3 border-b py-3 text-sm last:border-0 hover:underline focus-visible:rounded"
                    to={`/pesanan?status=${status}`}
                  >
                    <span>{label}</span>
                    <span className="flex shrink-0 items-center gap-3">
                      <strong className="text-lg tabular-nums">
                        {data.queue[status as keyof typeof data.queue]}
                      </strong>
                      <ArrowRight className="size-4 text-muted-foreground" />
                    </span>
                  </Link>
                ))}
                <p className="mt-4 text-xs leading-relaxed text-muted-foreground">
                  Pesanan melewati batas bayar tidak masuk antrean menunggu
                  pembayaran.
                </p>
              </CardContent>
            </Card>
          </div>
          <Card className="min-w-0 gap-4 shadow-none">
            <CardHeader>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <CardTitle>
                  <h2>Pesanan terbaru</h2>
                </CardTitle>
                <Button asChild variant="secondary" className="min-h-11">
                  <Link to="/pesanan">
                    Semua pesanan <ArrowRight />
                  </Link>
                </Button>
              </div>
              <CardDescription>
                Lima pesanan terakhir dari seluruh periode.
              </CardDescription>
            </CardHeader>
            <CardContent>
              {data.recentOrders.length === 0 ? (
                <p className="py-6 text-sm text-muted-foreground">
                  Belum ada pesanan. Pesanan pertama akan muncul di sini.
                </p>
              ) : (
                <Table aria-label="Pesanan terbaru">
                  <TableHeader>
                    <TableRow>
                      <TableHead>Pesanan</TableHead>
                      <TableHead>Pembeli</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">
                        Total tagihan
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.recentOrders.map((order) => (
                      <TableRow key={order.number}>
                        <TableCell>
                          <Link
                            className="inline-block py-2 font-semibold underline"
                            to={`/pesanan/${order.number}`}
                          >
                            {order.number}
                          </Link>
                          <span className="block text-xs text-muted-foreground">
                            {orderDate(order.createdAt)}
                          </span>
                        </TableCell>
                        <TableCell>{order.customerName}</TableCell>
                        <TableCell>
                          <Badge className={ORDER_STATUS_STYLES[order.status]}>
                            {ORDER_STATUSES[order.status]}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right font-medium tabular-nums">
                          {orderCurrency(order.total)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
          <p className="text-xs text-muted-foreground">
            Diperbarui {orderDate(data.generatedAt)} WIB · Gunakan tombol
            perbarui untuk mengambil data terbaru.
          </p>
        </>
      )}
    </div>
  )
}
export default PageContent
